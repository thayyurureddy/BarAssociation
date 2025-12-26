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
        <div className="layout-root">
            {/* Navigation Bar */}
            <nav className="navbar">
                <div className="container nav-container">
                    <div className="brand">
                        <div className="brand-icon"><Scale size={28} /></div>
                        <span className="brand-text">
                            L.A.A.
                        </span>
                        <span className="brand-subtitle">
                            Legal Advocates Associates
                        </span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="desktop-menu">
                        {menuItems.map((item) => (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                            >
                                <item.icon size={18} />
                                {item.name}
                            </NavLink>
                        ))}
                        <button
                            onClick={handleLogout}
                            className="logout-btn"
                            title="Logout"
                        >
                            <LogOut size={20} />
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="mobile-toggle"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Dropdown */}
            {isMobileMenuOpen && (
                <div className="mobile-menu-dropdown">
                    <div className="mobile-menu-list">
                        {menuItems.map((item) => (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                            >
                                <item.icon size={18} />
                                {item.name}
                            </NavLink>
                        ))}
                        <button
                            onClick={handleLogout}
                            className="mobile-logout-btn"
                        >
                            <LogOut size={18} />
                            Logout
                        </button>
                    </div>
                </div>
            )}

            {/* Main Content */}
            <main className="container main-content">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
