import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Edit2, Save, X } from 'lucide-react';

const UserManagement = () => {
    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api-serices.onrender.com';
    const navigate = useNavigate();
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);

    const [formData, setFormData] = useState({
        username: '',
        password: '',
        role: 'client'
    });

    useEffect(() => {
        fetchUsers();
    }, [navigate]);

    const fetchUsers = async () => {
        const userStr = localStorage.getItem('user');
        if (!userStr) {
            navigate('/');
            return;
        }
        const user = JSON.parse(userStr);
        if (user.role !== 'admin') {
            navigate('/home');
            return;
        }

        try {
            const res = await fetch(`${API_BASE_URL}/api/users`);
            if (res.ok) {
                const data = await res.json();
                setUsers(data.users);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        const url = editingUser
            ? `${API_BASE_URL}/api/users/${editingUser.id}`
            : `${API_BASE_URL}/api/users`;

        const method = editingUser ? 'PUT' : 'POST';

        // For Edit: If password is empty, don't send it (to keep existing)
        const bodyData = { ...formData };
        if (editingUser && !bodyData.password) {
            delete bodyData.password;
        }

        try {
            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(bodyData)
            });

            const data = await res.json();

            if (res.ok) {
                setIsModalOpen(false);
                setEditingUser(null);
                setFormData({ username: '', password: '', role: 'client' });
                fetchUsers();
            } else {
                setError(data.error || 'Operation failed');
            }
        } catch (err) {
            setError('Failed to connect to server');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;

        try {
            await fetch(`${API_BASE_URL}/api/users/${id}`, { method: 'DELETE' });
            fetchUsers();
        } catch (err) {
            console.error(err);
        }
    };

    const openEdit = (user) => {
        setEditingUser(user);
        setFormData({ username: user.username, password: '', role: user.role });
        setIsModalOpen(true);
    };

    const openCreate = () => {
        setEditingUser(null);
        setFormData({ username: '', password: '', role: 'client' });
        setIsModalOpen(true);
    };

    if (isLoading) return <div style={{ padding: '2rem' }}>Loading...</div>;

    return (
        <div style={{ padding: 'var(--spacing-xl)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-lg)' }}>
                <h2>User Management</h2>
                <button
                    onClick={openCreate}
                    className="btn btn-accent"
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                    <Plus size={18} /> Create User
                </button>
            </div>

            <div className="glass-panel" style={{ background: 'white', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                        <tr>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Username</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Role</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Last Login</th>
                            <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                <td style={{ padding: '1rem', fontWeight: 500 }}>{user.username}</td>
                                <td style={{ padding: '1rem', textTransform: 'capitalize' }}>
                                    <span style={{
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '999px',
                                        fontSize: '0.75rem',
                                        fontWeight: 600,
                                        background: user.role === 'admin' ? '#fef9c3' : user.role === 'advocate' ? '#dcfce7' : '#e0f2fe',
                                        color: user.role === 'admin' ? '#854d0e' : user.role === 'advocate' ? '#166534' : '#0369a1'
                                    }}>
                                        {user.role}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem', color: '#64748b' }}>
                                    {user.last_login_at ? new Date(user.last_login_at).toLocaleString() : 'Never'}
                                </td>
                                <td style={{ padding: '1rem', textAlign: 'right' }}>
                                    <button
                                        onClick={() => openEdit(user)}
                                        style={{ marginRight: '0.5rem', padding: '0.5rem', color: '#64748b', background: 'none', border: 'none', cursor: 'pointer' }}
                                        title="Edit"
                                    >
                                        <Edit2 size={18} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(user.id)}
                                        style={{ padding: '0.5rem', color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}
                                        title="Delete"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div style={{
                    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100
                }}>
                    <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', width: '100%', maxWidth: '400px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                            <h3>{editingUser ? 'Edit User' : 'Create New User'}</h3>
                            <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={24} /></button>
                        </div>

                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Username</label>
                                <input
                                    type="text"
                                    value={formData.username}
                                    onChange={e => setFormData({ ...formData, username: e.target.value })}
                                    style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0' }}
                                    required
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Role</label>
                                <select
                                    value={formData.role}
                                    onChange={e => setFormData({ ...formData, role: e.target.value })}
                                    style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0' }}
                                >
                                    <option value="admin">Admin</option>
                                    <option value="advocate">Advocate</option>
                                    <option value="client">Client</option>
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                    {editingUser ? 'New Password (leave blank to keep)' : 'Password'}
                                </label>
                                <input
                                    type="password"
                                    value={formData.password}
                                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                                    style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0' }}
                                    required={!editingUser}
                                />
                            </div>

                            {error && <p style={{ color: '#ef4444', fontSize: '0.9rem' }}>{error}</p>}

                            <button type="submit" className="btn btn-accent" style={{ marginTop: '1rem', justifyContent: 'center' }}>
                                <Save size={18} style={{ marginRight: '0.5rem' }} /> Save User
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserManagement;
