import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Outlet, NavLink } from 'react-router-dom';
import { Scale, Home, FileText, Phone, LogOut, Menu, X, Users, BookOpen } from 'lucide-react';

const Layout = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [userRole, setUserRole] = useState('');

    useEffect(() => {
        const auth = localStorage.getItem('isAuthenticated');
        const userStr = localStorage.getItem('user');
        if (!auth) {
            navigate('/');
        } else if (userStr) {
            const user = JSON.parse(userStr);
            setUserRole(user.role);
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('user');
        navigate('/');
    };

    const menuItems = [
        { name: 'Home', path: '/home', icon: Home },
        { name: 'Case Status', path: '/case-status', icon: BookOpen },
        { name: 'List of Cases', path: '/cases', icon: FileText },
    ];

    // Only Admin and Advocate can see 'Clients'
    if (userRole === 'admin' || userRole === 'advocate') {
        menuItems.push({ name: 'Clients', path: '/clients', icon: Users });
    }

    // Only Admin can see 'Manage Users'
    if (userRole === 'admin') {
        menuItems.push({ name: 'Manage Users', path: '/users', icon: Users });
    }

    // Common menu items continues
    menuItems.push({ name: 'Contact Us', path: '/contact', icon: Phone });

    const navLinkStyle = ({ isActive }) => ({
        padding: '0.5rem 1rem',
        borderRadius: 'var(--radius-md)',
        color: isActive ? 'var(--primary)' : 'var(--text-light)',
        fontWeight: isActive ? 600 : 400,
        background: isActive ? '#f1f5f9' : 'transparent',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        textDecoration: 'none',
        border: 'none',
        cursor: 'pointer'
    });

    const mobileNavLinkStyle = ({ isActive }) => ({
        padding: '0.75rem',
        textAlign: 'left',
        borderRadius: 'var(--radius-md)',
        color: isActive ? 'var(--primary)' : 'var(--text-light)',
        background: isActive ? '#f1f5f9' : 'transparent',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        textDecoration: 'none',
        border: 'none',
        width: '100%'
    });

    return (
        <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
            {/* Navigation Bar */}
            <nav style={{
                background: 'var(--surface)',
                borderBottom: '1px solid #e2e8f0',
                position: 'sticky',
                top: 0,
                zIndex: 50,
                boxShadow: 'var(--shadow-sm)'
            }}>
                <div className="container" style={{ height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                        <div style={{ color: 'var(--primary)' }}><Scale size={28} /></div>
                        <span style={{ fontWeight: 700, fontSize: '1.25rem', fontFamily: 'Playfair Display', color: 'var(--primary)' }}>
                            L.A.A.
                        </span>
                        <span style={{ display: 'none', md: { display: 'block' }, color: 'var(--text-light)', borderLeft: '1px solid #e2e8f0', paddingLeft: '1rem', marginLeft: '0.5rem' }}>
                            Legal Advocates Associates
                        </span>
                    </div>

                    {/* Desktop Menu */}
                    <div style={{ display: 'none', gap: 'var(--spacing-sm)', '@media (min-width: 768px)': { display: 'flex' } }} className="desktop-menu">
                        {menuItems.map((item) => (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                style={navLinkStyle}
                            >
                                <item.icon size={18} />
                                {item.name}
                            </NavLink>
                        ))}
                        <button
                            onClick={handleLogout}
                            style={{ padding: '0.5rem', color: '#ef4444', marginLeft: '1rem', background: 'transparent', border: 'none', cursor: 'pointer' }}
                            title="Logout"
                        >
                            <LogOut size={20} />
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="mobile-toggle"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        style={{ padding: '0.5rem', color: 'var(--primary)', background: 'transparent', border: 'none', cursor: 'pointer' }}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>

            <style>{`
        @media (min-width: 768px) {
          .mobile-toggle { display: none !important; }
          .desktop-menu { display: flex !important; }
        }
        @media (max-width: 767px) {
          .desktop-menu { display: none !important; }
        }
      `}</style>

            {/* Mobile Menu Dropdown */}
            {isMobileMenuOpen && (
                <div style={{ background: 'var(--surface)', borderBottom: '1px solid #e2e8f0', padding: '1rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {menuItems.map((item) => (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                style={mobileNavLinkStyle}
                            >
                                <item.icon size={18} />
                                {item.name}
                            </NavLink>
                        ))}
                        <button
                            onClick={handleLogout}
                            style={{
                                padding: '0.75rem',
                                textAlign: 'left',
                                borderRadius: 'var(--radius-md)',
                                color: '#ef4444',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                borderTop: '1px solid #f1f5f9',
                                marginTop: '0.5rem',
                                background: 'transparent',
                                border: 'none',
                                width: '100%',
                                cursor: 'pointer'
                            }}
                        >
                            <LogOut size={18} />
                            Logout
                        </button>
                    </div>
                </div>
            )}

            {/* Main Content */}
            <main className="container" style={{ padding: 'var(--spacing-lg) var(--spacing-sm)' }}>
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
