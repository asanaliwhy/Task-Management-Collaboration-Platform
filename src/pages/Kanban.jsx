import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { Plus, Trash2, Calendar, User } from 'lucide-react';
import api from '../api/axios';

const Kanban = () => {
    const [tasks, setTasks] = useState([]);
    const [columns, setColumns] = useState({
        'todo': { name: 'To Do', items: [] },
        'in-progress': { name: 'In Progress', items: [] },
        'review': { name: 'Review', items: [] },
        'done': { name: 'Done', items: [] }
    });
    const [newTaskTitle, setNewTaskTitle] = useState('');

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const res = await api.get('/tasks.php');
            const fetchedTasks = res.data;
            setTasks(fetchedTasks);

            const newColumns = {
                'todo': { name: 'To Do', items: [] },
                'in-progress': { name: 'In Progress', items: [] },
                'review': { name: 'Review', items: [] },
                'done': { name: 'Done', items: [] }
            };

            fetchedTasks.forEach(task => {
                if (newColumns[task.status]) {
                    newColumns[task.status].items.push(task);
                }
            });
            setColumns(newColumns);
        } catch (e) {
            console.error(e);
        }
    };

    const onDragEnd = async (result, columns, setColumns) => {
        if (!result.destination) return;
        const { source, destination } = result;

        if (source.droppableId !== destination.droppableId) {
            const sourceColumn = columns[source.droppableId];
            const destColumn = columns[destination.droppableId];
            const sourceItems = [...sourceColumn.items];
            const destItems = [...destColumn.items];
            const [removed] = sourceItems.splice(source.index, 1);

            // Update status locally
            removed.status = destination.droppableId;
            destItems.splice(destination.index, 0, removed);

            setColumns({
                ...columns,
                [source.droppableId]: { ...sourceColumn, items: sourceItems },
                [destination.droppableId]: { ...destColumn, items: destItems }
            });

            // Update backend
            await api.put(`/tasks.php?id=${removed.id}`, { status: destination.droppableId });
        } else {
            const column = columns[source.droppableId];
            const copiedItems = [...column.items];
            const [removed] = copiedItems.splice(source.index, 1);
            copiedItems.splice(destination.index, 0, removed);
            setColumns({
                ...columns,
                [source.droppableId]: { ...column, items: copiedItems }
            });
        }
    };

    const createTask = async (e) => {
        e.preventDefault();
        if (!newTaskTitle) return;
        try {
            await api.post('/tasks.php', { title: newTaskTitle, status: 'todo' });
            setNewTaskTitle('');
            fetchTasks();
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1>Kanban Board</h1>
                <form onSubmit={createTask} style={{ display: 'flex', gap: '0.5rem' }}>
                    <input
                        className="input"
                        placeholder="New Task Title..."
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        style={{ width: '250px' }}
                    />
                    <button type="submit" className="btn btn-primary"><Plus size={18} /> Add Task</button>
                </form>
            </div>

            <div className="kanban-board">
                <DragDropContext onDragEnd={result => onDragEnd(result, columns, setColumns)}>
                    {Object.entries(columns).map(([columnId, column], index) => {
                        return (
                            <div
                                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                                key={columnId}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '10px', padding: '0 5px' }}>
                                    <span style={{ fontWeight: 'bold', color: 'var(--text-secondary)' }}>{column.name}</span>
                                    <span style={{ background: 'var(--bg-card)', padding: '2px 8px', borderRadius: '10px', fontSize: '0.8rem' }}>{column.items.length}</span>
                                </div>
                                <div style={{ margin: 8 }}>
                                    <Droppable droppableId={columnId} key={columnId}>
                                        {(provided, snapshot) => (
                                            <div
                                                {...provided.droppableProps}
                                                ref={provided.innerRef}
                                                className="kanban-column"
                                                style={{
                                                    background: snapshot.isDraggingOver ? 'var(--bg-card)' : 'var(--bg-card)',
                                                    border: snapshot.isDraggingOver ? '1px solid var(--accent)' : '1px solid var(--border)',
                                                }}
                                            >
                                                {column.items.map((item, index) => {
                                                    return (
                                                        <Draggable key={item.id.toString()} draggableId={item.id.toString()} index={index}>
                                                            {(provided, snapshot) => (
                                                                <div
                                                                    ref={provided.innerRef}
                                                                    {...provided.draggableProps}
                                                                    {...provided.dragHandleProps}
                                                                    className="task-card"
                                                                    style={{
                                                                        ...provided.draggableProps.style,
                                                                        borderColor: snapshot.isDragging ? 'var(--accent)' : 'var(--border)'
                                                                    }}
                                                                >
                                                                    <div style={{ fontWeight: '500', marginBottom: '0.5rem' }}>{item.title}</div>
                                                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                                            <User size={14} /> {item.assignee_name || 'Unassigned'}
                                                                        </div>
                                                                        {item.due_date && (
                                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                                                <Calendar size={14} /> {item.due_date}
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </Draggable>
                                                    );
                                                })}
                                                {provided.placeholder}
                                            </div>
                                        )}
                                    </Droppable>
                                </div>
                            </div>
                        );
                    })}
                </DragDropContext>
            </div>
        </div>
    );
};

export default Kanban;
