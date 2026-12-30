
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { logout } from '../redux/authSlice';

import './Sidebar.css';

function Sidebar() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const user = useSelector((state) => state.auth.user);

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    const menuItems = [
        { label: 'Dashboard', icon: '⌂', href: '/dashboard', type: 'route' },
        { label: 'Mes tâches', icon: '☑', href: '#tasks', type: 'section' },
        { label: 'Catégories', icon: '▦', href: '#categories', type: 'section' },
        { label: 'Tags', icon: '◆', href: '#tags', type: 'section' },
    ];

    return (
        <aside className="sidebar">

            {/* Logo */}
            <div className="sidebar-logo">
                <div className="logo-icon">✓</div>
                <h2>TaskManager</h2>
                <p>Organisez · Planifiez · Accomplissez</p>
            </div>

            {/* Navigation */}
            <nav className="sidebar-nav">
                {menuItems.map((item) => (
                    item.type === 'route' ? (
                        <NavLink
                            key={item.label}
                            to={item.href}
                            className={({ isActive }) =>
                                isActive ? 'sidebar-link active' : 'sidebar-link'
                            }
                        >
                            <span className="sidebar-icon">{item.icon}</span>
                            {item.label}
                        </NavLink>
                    ) : (
                        <a
                            key={item.label}
                            href={item.href}
                            className="sidebar-link"
                        >
                            <span className="sidebar-icon">{item.icon}</span>
                            {item.label}
                        </a>
                    )
                ))}
            </nav>

            {/* Partie inférieure */}
            <div className="sidebar-bottom">

                <div className="sidebar-user">
                    <div className="user-avatar">
                        {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </div>

                    <div>
                        <strong>{user?.name || 'Utilisateur'}</strong>
                        <p>{user?.role || 'Membre'}</p>
                    </div>
                </div>

                <button
                    className="sidebar-logout"
                    onClick={handleLogout}
                >
                    <span className="sidebar-icon">↪</span>
                    Déconnexion
                </button>

            </div>

        </aside>
    );
}

export default Sidebar;
