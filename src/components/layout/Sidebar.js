import React from 'react';
import {
  Shield, LayoutDashboard, ArrowLeftRight, CreditCard,
  Send, Globe, PlusCircle, RefreshCw, Landmark,
  Settings, LogOut, X, Wallet, FileText, HelpCircle,
  PieChart
} from 'lucide-react';

const navGroups = [
  {
    section: 'MAIN',
    items: [
      { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
      { label: 'Transactions', icon: ArrowLeftRight, path: '/transactions' },
      { label: 'Cards', icon: CreditCard, path: '/cards' },
      { label: 'Statements', icon: FileText, path: '/transactions' },
    ]
  },
  {
    section: 'TRANSFERS',
    items: [
      { label: 'Local Transfer', icon: Send, path: '/local-transfer' },
      { label: 'International', icon: Globe, path: '/international' },
      { label: 'Deposit', icon: PlusCircle, path: '/deposit' },
      { label: 'Currency Swap', icon: RefreshCw, path: '/currency-swap' },
      { label: 'Send Money', icon: Wallet, path: '/send-money' },
    ]
  },
  {
    section: 'SERVICES',
    items: [
      { label: 'Loans', icon: Landmark, path: '/loans' },
      { label: 'Investing', icon: PieChart, path: '/dashboard' },
      { label: 'Settings', icon: Settings, path: '/settings' },
      { label: 'Help Center', icon: HelpCircle, path: '/settings' },
    ]
  }
];

function Sidebar({ user, onLogout, activePath, onNavigate, mobileOpen, onMobileClose }) {
  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : 'U';

  return (
    <>
      {mobileOpen && (
        <div
          onClick={onMobileClose}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 99
          }}
        />
      )}

      <div className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
        {/* Logo */}
        <div className="sidebar-logo">
          <div className="sidebar-logo-inner">
            <div className="sidebar-logo-icon">
              <Shield size={20} color="white" />
            </div>
            <div>
              <div className="sidebar-logo-text">Nova Bank</div>
              <div className="sidebar-logo-sub">Member FDIC</div>
            </div>
          </div>
          {mobileOpen && (
            <button
              onClick={onMobileClose}
              style={{
                position: 'absolute', top: '16px', right: '16px',
                background: 'none', border: 'none',
                color: 'rgba(255,255,255,0.6)', cursor: 'pointer'
              }}
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* Nav */}
        <nav className="sidebar-nav">
          {navGroups.map((group) => (
            <div key={group.section}>
              <div className="nav-section-label">{group.section}</div>
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activePath === item.path;
                return (
                  <button
                    key={item.label}
                    className={`nav-item ${isActive ? 'active' : ''}`}
                    onClick={() => onNavigate(item.path)}
                  >
                    <Icon size={16} style={{ flexShrink: 0 }} />
                    {item.label}
                    <div className="nav-dot" />
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* User */}
        <div className="sidebar-user">
          <div className="sidebar-user-avatar">
            {initials}
            <div className="sidebar-user-online" />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="sidebar-user-name">{user?.name || 'User'}</div>
            <div className="sidebar-user-email">{user?.email || 'user@mail.com'}</div>
          </div>
          <button className="sidebar-logout-btn" onClick={onLogout} title="Sign Out">
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </>
  );
}

export default Sidebar;