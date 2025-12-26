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
        <div className="page-container">
            <div className="page-header">
                <h2>User Management</h2>
                <button
                    onClick={openCreate}
                    className="btn btn-accent create-btn"
                >
                    <Plus size={18} /> Create User
                </button>
            </div>

            <div className="glass-panel table-container">
                <table className="data-table">
                    <thead className="table-head">
                        <tr>
                            <th className="table-th">Username</th>
                            <th className="table-th">Role</th>
                            <th className="table-th">Last Login</th>
                            <th className="table-th-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id} className="table-row">
                                <td className="table-td table-username">{user.username}</td>
                                <td className="table-td text-capitalize">
                                    <span className={`badge badge-${user.role}`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td className="table-td-muted">
                                    {user.last_login_at ? new Date(user.last_login_at).toLocaleString() : 'Never'}
                                </td>
                                <td className="action-cell">
                                    <button
                                        onClick={() => openEdit(user)}
                                        className="icon-btn icon-btn-edit"
                                        title="Edit"
                                    >
                                        <Edit2 size={18} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(user.id)}
                                        className="icon-btn icon-btn-delete"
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
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h3>{editingUser ? 'Edit User' : 'Create New User'}</h3>
                            <button onClick={() => setIsModalOpen(false)} className="close-btn"><X size={24} /></button>
                        </div>

                        <form onSubmit={handleSubmit} className="modal-form">
                            <div>
                                <label className="form-label">Username</label>
                                <input
                                    type="text"
                                    value={formData.username}
                                    onChange={e => setFormData({ ...formData, username: e.target.value })}
                                    className="form-input"
                                    required
                                />
                            </div>
                            <div>
                                <label className="form-label">Role</label>
                                <select
                                    value={formData.role}
                                    onChange={e => setFormData({ ...formData, role: e.target.value })}
                                    className="form-input"
                                >
                                    <option value="admin">Admin</option>
                                    <option value="advocate">Advocate</option>
                                    <option value="client">Client</option>
                                </select>
                            </div>
                            <div>
                                <label className="form-label">
                                    {editingUser ? 'New Password (leave blank to keep)' : 'Password'}
                                </label>
                                <input
                                    type="password"
                                    value={formData.password}
                                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                                    className="form-input"
                                    required={!editingUser}
                                />
                            </div>

                            {error && <p className="error-msg">{error}</p>}

                            <button type="submit" className="btn btn-accent save-btn">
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
