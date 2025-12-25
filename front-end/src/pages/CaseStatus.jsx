import { BookOpen } from 'lucide-react';

const CaseStatus = () => {
    return (
        <div style={{ padding: 'var(--spacing-xl)', display: 'flex', justifyContent: 'center' }}>
            <div className="glass-panel" style={{
                padding: 'var(--spacing-xl)',
                textAlign: 'center',
                background: 'white',
                maxWidth: '600px',
                width: '100%'
            }}>
                <div style={{ marginBottom: 'var(--spacing-lg)', color: 'var(--primary)' }}>
                    <BookOpen size={48} />
                </div>
                <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--spacing-sm)' }}>eCourts Case Status</h2>
                <p style={{ color: 'var(--text-light)', marginBottom: 'var(--spacing-lg)' }}>
                    Access official case status records securely on the government portal.
                </p>
                <a
                    href="https://services.ecourts.gov.in/ecourtindia_v6/?p=casestatus/index&app_token=a9982f5877c329046952396abb95af055f256e68d361b3af383fc27503ba153a"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-accent"
                    style={{ textDecoration: 'none', display: 'inline-flex' }}
                >
                    Open eCourts Portal <BookOpen size={16} style={{ marginLeft: '0.5rem' }} />
                </a>
            </div>
        </div>
    );
};

export default CaseStatus;
