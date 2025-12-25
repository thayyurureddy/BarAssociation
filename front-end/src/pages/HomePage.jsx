import { useState, useEffect } from 'react';
import { Scale, BookOpen, Users } from 'lucide-react';

const HomePage = () => {
    const [userRole, setUserRole] = useState('');

    useEffect(() => {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            const user = JSON.parse(userStr);
            setUserRole(user.role);
        }
    }, []);

    return (
        <div className="home-dashboard">
            <div style={{
                padding: 'var(--spacing-xl)',
                background: 'linear-gradient(to right, rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.7)), url(https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80)',
                backgroundSize: 'cover',
                borderRadius: 'var(--radius-lg)',
                color: 'white',
                marginBottom: 'var(--spacing-xl)'
            }}>
                <h2 style={{ color: 'var(--accent)', marginBottom: 'var(--spacing-sm)', fontFamily: 'Playfair Display' }}>Legal Advocates Associates</h2>
                <p style={{ maxWidth: '600px', fontSize: '1.1rem', opacity: 0.9 }}>
                    Dedicated to providing exceptional legal representation and upholding the highest standards of justice.
                </p>
                <div style={{ marginTop: '1rem', background: 'rgba(255,255,255,0.1)', display: 'inline-block', padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)' }}>
                    Logged in as: <strong style={{ textTransform: 'capitalize', color: 'var(--accent)' }}>{userRole}</strong>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--spacing-lg)' }}>
                {[
                    { label: 'Active Cases', number: '24', icon: Scale },
                    { label: 'Pending Hearings', number: '7', icon: BookOpen },
                    { label: 'Associates', number: '12', icon: Users }
                ].map((stat, i) => (
                    <div key={i} className="glass-panel" style={{ padding: 'var(--spacing-lg)', display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', background: 'white' }}>
                        <div style={{ padding: '1rem', background: 'var(--primary)', borderRadius: '50%', color: 'var(--accent)' }}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <p style={{ color: 'var(--text-light)', fontSize: '0.875rem' }}>{stat.label}</p>
                            <p style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary)' }}>{stat.number}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HomePage;
