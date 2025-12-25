import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Clients = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            const user = JSON.parse(userStr);
            if (user.role !== 'admin' && user.role !== 'advocate') {
                navigate('/home');
            }
        } else {
            navigate('/');
        }
    }, [navigate]);

    return (
        <div style={{ padding: 'var(--spacing-xl)' }}>
            <h2 style={{ marginBottom: 'var(--spacing-lg)' }}>Client Directory</h2>
            <div className="glass-panel" style={{ background: 'white', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                        <tr>
                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: 'var(--text-light)' }}>Name</th>
                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: 'var(--text-light)' }}>Case Details</th>
                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: 'var(--text-light)' }}>Contact</th>
                            <th style={{ padding: '1rem', textAlign: 'left', fontSize: '0.875rem', color: 'var(--text-light)' }}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {[
                            { name: 'Rajesh Kumar', case: 'Civil Suit #402/2024', contact: '+91 98765 43210', status: 'Active' },
                            { name: 'Priya Sharma', case: 'Family Dispute #89/2024', contact: '+91 87654 32109', status: 'Pending' },
                            { name: 'Amit Patel', case: 'Property Matter #112/2023', contact: '+91 76543 21098', status: 'Closed' },
                        ].map((client, i) => (
                            <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                <td style={{ padding: '1rem', fontWeight: 500 }}>{client.name}</td>
                                <td style={{ padding: '1rem', color: 'var(--text-light)' }}>{client.case}</td>
                                <td style={{ padding: '1rem', color: 'var(--text-light)' }}>{client.contact}</td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '999px',
                                        fontSize: '0.75rem',
                                        fontWeight: 600,
                                        background: client.status === 'Active' ? '#dcfce7' : client.status === 'Pending' ? '#fef9c3' : '#f1f5f9',
                                        color: client.status === 'Active' ? '#166534' : client.status === 'Pending' ? '#854d0e' : '#64748b'
                                    }}>
                                        {client.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Clients;
