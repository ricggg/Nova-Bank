import React, { useState } from 'react';
import { Settings, Bell, ChevronDown, Menu, Search, Shield } from 'lucide-react';

function Header({ title, subtitle, user, onMenuClick, onNavigate }) {
  const [showNotifs, setShowNotifs] = useState(false);

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : 'U';

  const notifications = [
    { id: 1, text: 'Transfer of $1,000 completed', time: '2 min ago', type: 'success' },
    { id: 2, text: 'New login from Chrome browser', time: '1 hr ago', type: 'warning' },
    { id: 3, text: 'Your statement is ready', time: '3 hr ago', type: 'info' },
  ];

  const typeColors = { success: '#00a651', warning: '#f59e0b', info: '#0066cc' };

  return (
    <div className="header">
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button onClick={onMenuClick} className="mobile-menu-btn">
          <Menu size={22} />
        </button>
        <div className="header-left">
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>

      <div className="header-right">
        {/* Search */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          padding: '7px 14px',
          background: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '8px',
          cursor: 'text'
        }}>
          <Search size={14} color="#94a3b8" />
          <span style={{ fontSize: '13px', color: '#94a3b8' }}>Search...</span>
        </div>

        <button className="header-icon-btn" onClick={() => onNavigate('/settings')}>
          <Settings size={16} />
        </button>

        {/* Notifications */}
        <div style={{ position: 'relative' }}>
          <button className="header-icon-btn" onClick={() => setShowNotifs(!showNotifs)}>
            <Bell size={16} />
            <span className="notif-badge">3</span>
          </button>

          {showNotifs && (
            <div style={{
              position: 'absolute', top: '44px', right: 0,
              width: '300px',
              background: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
              zIndex: 200, overflow: 'hidden'
            }}>
              <div style={{
                padding: '14px 16px',
                borderBottom: '1px solid #e2e8f0',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center'
              }}>
                <div style={{ fontSize: '14px', fontWeight: '700', color: '#1a202c' }}>Notifications</div>
                <span style={{ fontSize: '11px', color: '#0066cc', cursor: 'pointer', fontWeight: '600' }}>
                  Mark all read
                </span>
              </div>
              {notifications.map(n => (
                <div
                  key={n.id}
                  style={{
                    padding: '12px 16px',
                    borderBottom: '1px solid #f1f5f9',
                    display: 'flex', gap: '10px', alignItems: 'flex-start',
                    cursor: 'pointer', transition: 'background 0.15s'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#f8fafc'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{
                    width: '8px', height: '8px', minWidth: '8px',
                    borderRadius: '50%',
                    background: typeColors[n.type],
                    marginTop: '4px'
                  }} />
                  <div>
                    <div style={{ fontSize: '13px', color: '#1a202c', fontWeight: '500' }}>{n.text}</div>
                    <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '2px' }}>{n.time}</div>
                  </div>
                </div>
              ))}
              <div style={{
                padding: '10px 16px', textAlign: 'center',
                fontSize: '13px', color: '#0066cc',
                fontWeight: '600', cursor: 'pointer'
              }}>
                View all notifications
              </div>
            </div>
          )}
        </div>

        {/* User */}
        <div className="header-user" onClick={() => onNavigate('/settings')}>
          <div className="header-avatar">{initials}</div>
          <div>
            <div className="header-user-name">{user?.name || 'User'}</div>
            <div className="header-user-email">{user?.email || 'user@mail.com'}</div>
          </div>
          <ChevronDown size={14} color="#94a3b8" />
        </div>
      </div>
    </div>
  );
}

export default Header;