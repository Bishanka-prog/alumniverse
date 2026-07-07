import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ConfirmDialog from './ConfirmDialog';
import ThemeToggle from './ThemeToggle';

const navItems = [
  { to: '/directory', label: 'Directory', icon: '👥' },
  { to: '/chat', label: 'Messages', icon: '💬' },
  { to: '/opportunities', label: 'Opportunities', icon: '💼' },
  { to: null, label: 'My Profile', icon: '👤', profile: true },
];

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const initials = user.fullName
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const navLinkClass = ({ isActive }) =>
    `sidebar-link${isActive ? ' active' : ''}`;

  return (
    <aside className="sidebar">
      <Link to="/" className="sidebar-brand">
        <div className="sidebar-logo-wrap">
          <span className="sidebar-logo">A</span>
        </div>
        <div className="sidebar-brand-text">
          <strong>Alumniverse</strong>
          <span>Alumni Connect</span>
        </div>
      </Link>

      <div className="sidebar-user-card">
        <div className={`sidebar-avatar avatar-${user.role}`}>
          {initials || '?'}
        </div>
        <div className="sidebar-user-info">
          <strong>{user.fullName}</strong>
          <span className={`badge badge-${user.role} badge-sm`}>{user.role}</span>
          <span className="sidebar-college">{user.college?.name}</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <span className="sidebar-nav-label">Menu</span>
        {navItems.map((item) =>
          item.profile ? (
            <NavLink
              key={item.label}
              to={`/profile/${user._id}`}
              className={navLinkClass}
            >
              <span className="sidebar-link-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ) : (
            <NavLink key={item.to} to={item.to} className={navLinkClass}>
              <span className="sidebar-link-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          )
        )}
      </nav>

      <div className="sidebar-footer">
        <ThemeToggle className="sidebar-theme-toggle" />
        <button
          type="button"
          onClick={() => setShowLogoutConfirm(true)}
          className="sidebar-logout-btn"
        >
          <span>🚪</span>
          Logout
        </button>
      </div>

      <ConfirmDialog
        open={showLogoutConfirm}
        title="Logout?"
        message="Are you sure you want to logout from Alumniverse?"
        confirmText="Yes, Logout"
        cancelText="Cancel"
        onConfirm={handleLogout}
        onCancel={() => setShowLogoutConfirm(false)}
      />
    </aside>
  );
};

export default Sidebar;
