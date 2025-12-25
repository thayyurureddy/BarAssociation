import { Phone } from 'lucide-react';

const ContactUs = () => {
    return (
        <div className="glass-panel" style={{
            margin: 'var(--spacing-xl) auto',
            maxWidth: '600px',
            padding: 'var(--spacing-xl)',
            textAlign: 'center',
            background: 'white'
        }}>
            <h2 style={{ marginBottom: 'var(--spacing-lg)', color: 'var(--primary)' }}>Contact Information</h2>
            <div style={{ fontSize: '1.1rem', color: 'var(--text-main)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <p style={{ fontWeight: '700', fontSize: '1.25rem' }}>CHEEKURI SUBRAMANYAM</p>
                <p style={{ color: 'var(--text-light)' }}>AP/710/2006</p>
                <hr style={{ margin: '1rem 0', borderColor: '#e2e8f0' }} />
                <p>LAKSHMAIAH KANDRIGA VILLAGE,</p>
                <p>KUKKALAPALLI POST,</p>
                <p>YADHAMARI MANDAL,</p>
                <p>CHITTOOR</p>
                <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--accent)' }}>
                    <Phone size={20} />
                    <span style={{ fontWeight: 600 }}>9849606766</span>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;
