import { useState } from 'react';
import { Outlet, useLocation, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  BarChart3,
  Film,
  CalendarDays,
  Theater,
  Users,
  Settings,
  HelpCircle,
  Search,
  Bell,
  Menu,
  X,
  LogOut,
} from 'lucide-react';
import './AdminLayout.css';
import logo from '../../../assets/5335070769094007126.jpg';
import { useAuthStore } from '../../../store/store';

const navSections = [
  {
    label: 'Main',
    items: [
      { name: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
      { name: 'Analytics', icon: BarChart3, path: '/admin/analytics' },
    ],
  },
  {
    label: 'Management',
    items: [
      { name: 'Movies', icon: Film, path: '/admin/movies' },
      { name: 'Screenings', icon: CalendarDays, path: '/admin/screenings' },
      { name: 'Cinemas', icon: Theater, path: '/admin/cinemas' },
      { name: 'Users', icon: Users, path: '/admin/users' },
    ],
  },
  {
    label: 'System',
    items: [
      { name: 'Settings', icon: Settings, path: '/admin/settings' },
      { name: 'Help & Support', icon: HelpCircle, path: '/admin/help' },
    ],
  },
];

export const AdminLayout = () => {

  const logout = useAuthStore((state) => state.logout)
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === '/admin') return location.pathname === '/admin';
    return location.pathname.startsWith(path);
  };

  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    logout()
    navigate("/login");
  }

  return (
    <div className="admin-layout">
      {/* ── Sidebar Overlay (mobile) ── */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay visible"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar ── */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        {/* Brand */}
        <div className="sidebar-brand cursor-pointer" onClick={() => navigate("/admin")}>
          <img
            src={logo}
            alt="CinePulse"
            className="sidebar-brand-logo"
          />
          <span className="sidebar-brand-name">CinePulse</span>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          {navSections.map((section) => (
            <div key={section.label}>
              <div className="sidebar-section-label">{section.label}</div>
              {section.items.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`sidebar-nav-item ${isActive(item.path) ? 'active' : ''}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <item.icon className="nav-icon" />
                  <span>{item.name}</span>
                </Link>
              ))}
            </div>
          ))}
        </nav>

        {/* Footer — User */}
        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="sidebar-user-avatar">AD</div>
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">Admin User</div>
              <div className="sidebar-user-role">Administrator</div>
            </div>
            <LogOut
              size={16}
              onClick={handleLogout}
              style={{ color: 'var(--cp-text-dim)', cursor: 'pointer', flexShrink: 0 }}
            />
          </div>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <main className="admin-main">
        {/* Top Bar */}
        <header className="admin-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
            <button
              className="mobile-menu-btn"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
            <div className="topbar-search">
              <Search className="topbar-search-icon" />
              <input
                type="text"
                placeholder="Search movies, users, screenings..."
                className="topbar-search-input"
              />
              <span className="topbar-search-shortcut">⌘K</span>
            </div>
          </div>

          <div className="topbar-actions">
            <button className="topbar-icon-btn" aria-label="Notifications">
              <Bell size={18} />
              <span className="notification-dot" />
            </button>
            <div className="topbar-avatar">AD</div>
          </div>
        </header>

        {/* Page Content */}
        <div className="admin-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
