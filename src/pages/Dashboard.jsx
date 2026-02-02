import React, { useEffect, useState } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import api from '../api/axios';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const Dashboard = () => {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await api.get('/dashboard.php');
                setStats(res.data);
            } catch (e) {
                console.error(e);
            }
        };
        fetchStats();
    }, []);

    if (!stats) return <div>Loading dashboard...</div>;

    const statusData = {
        labels: Object.keys(stats.tasks_by_status),
        datasets: [
            {
                data: Object.values(stats.tasks_by_status),
                backgroundColor: ['#3b82f6', '#eab308', '#a855f7', '#22c55e'],
                borderWidth: 0,
            },
        ],
    };

    const priorityData = {
        labels: Object.keys(stats.tasks_by_priority),
        datasets: [
            {
                label: 'Tasks',
                data: Object.values(stats.tasks_by_priority),
                backgroundColor: ['#22c55e', '#eab308', '#ef4444'],
            },
        ],
    };

    return (
        <div>
            <h1 style={{ marginBottom: '2rem' }}>Dashboard Overview</h1>

            <div className="stats-grid">
                <div className="card stat-card">
                    <div className="stat-value">{stats.total_tasks}</div>
                    <div className="stat-label">Total Tasks</div>
                </div>
                <div className="card stat-card">
                    <div className="stat-value">{stats.total_users}</div>
                    <div className="stat-label">Team Members</div>
                </div>
                <div className="card stat-card">
                    <div className="stat-value">{stats.tasks_by_status['done'] || 0}</div>
                    <div className="stat-label">Completed</div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                <div className="card">
                    <h3 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Task Status Distribution</h3>
                    <div style={{ maxHeight: '300px', display: 'flex', justifyContent: 'center' }}>
                        <Doughnut data={statusData} options={{ maintainAspectRatio: false }} />
                    </div>
                </div>
                <div className="card">
                    <h3 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Tasks by Priority</h3>
                    <div style={{ maxHeight: '300px' }}>
                        <Bar data={priorityData} options={{ maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
