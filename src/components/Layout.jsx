import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Kanban, LogOut, User } from 'lucide-react';

const Layout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="layout">
            <div className="sidebar">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                        {user?.username?.[0]?.toUpperCase() || 'U'}
                    </div>
                    <div>
                        <div style={{ fontWeight: 'bold' }}>{user?.username}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Online</div>
                    </div>
                </div>

                <NavLink
                    to="/"
                    className={({ isActive }) => `btn ${isActive ? 'btn-primary' : ''}`}
                    style={({ isActive }) => (!isActive ? { background: 'transparent', color: 'var(--text-secondary)' } : {})}
                >
                    <LayoutDashboard size={20} /> Dashboard
                </NavLink>
                <NavLink
                    to="/kanban"
                    className={({ isActive }) => `btn ${isActive ? 'btn-primary' : ''}`}
                    style={({ isActive }) => (!isActive ? { background: 'transparent', color: 'var(--text-secondary)' } : {})}
                >
                    <Kanban size={20} /> Tasks Board
                </NavLink>

                <div style={{ marginTop: 'auto' }}>
                    <button onClick={handleLogout} className="btn" style={{ background: 'transparent', color: 'var(--danger)', width: '100%' }}>
                        <LogOut size={20} /> Logout
                    </button>
                </div>
            </div>
            <div className="main-content">
                <Outlet />
            </div>
        </div>
    );
};

export default Layout;
