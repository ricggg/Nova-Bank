import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, ArrowLeftRight, CreditCard, FileText,
  Send as SendIcon, Globe, CirclePlus, RefreshCw, Banknote,
  Landmark as LandmarkIcon, TrendingUp, Settings as SettingsIcon,
  HelpCircle, LogOut, Shield
} from 'lucide-react';

// Pages
import Dashboard from './components/pages/Dashboard';
import Transactions from './components/pages/Transactions';
import Cards from './components/pages/Cards';
import Statements from './components/pages/Statements';
import LocalTransfer from './components/pages/LocalTransfer';
import International from './components/pages/International';
import Deposit from './components/pages/Deposit';
import CurrencySwap from './components/pages/CurrencySwap';
import SendMoney from './components/pages/SendMoney';
import Loans from './components/pages/Loans';
import Investing from './components/pages/Investing';
import Settings from './components/pages/Settings';
import HelpCenter from './components/pages/HelpCenter';

// Auth
import Login from './components/Login';
import Register from './components/Register';

// Landing Page
import LandingPage from './components/LandingPage';

// ============================================================
// SIDEBAR COMPONENT
// ============================================================
function Sidebar({ user, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();

  const navSections = [
    {
      title: 'MAIN',
      items: [
        { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
        { label: 'Transactions', icon: ArrowLeftRight, path: '/transactions' },
        { label: 'Cards', icon: CreditCard, path: '/cards' },
        { label: 'Statements', icon: FileText, path: '/statements' },
      ],
    },
    {
      title: 'TRANSFERS',
      items: [
        { label: 'Local Transfer', icon: SendIcon, path: '/local-transfer' },
        { label: 'International', icon: Globe, path: '/international' },
        { label: 'Deposit', icon: CirclePlus, path: '/deposit' },
        { label: 'Currency Swap', icon: RefreshCw, path: '/currency-swap' },
        { label: 'Send Money', icon: Banknote, path: '/send-money' },
      ],
    },
    {
      title: 'SERVICES',
      items: [
        { label: 'Loans', icon: LandmarkIcon, path: '/loans' },
        { label: 'Investing', icon: TrendingUp, path: '/investing', badge: true },
        { label: 'Settings', icon: SettingsIcon, path: '/settings' },
        { label: 'Help Center', icon: HelpCircle, path: '/help-center' },
      ],
    },
  ];

  const isActive = (path) => {
    if (path === '/dashboard') return location.pathname === '/dashboard';
    return location.pathname === path;
  };

  return (
    <div style={{
      width: '248px',
      minWidth: '248px',
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #061224 0%, #0b1d3a 50%, #0f2444 100%)',
      display: 'flex',
      flexDirection: 'column',
      position: 'sticky',
      top: 0,
      height: '100vh',
      overflowY: 'auto',
      borderRight: '1px solid rgba(255,255,255,0.04)',
    }}>
      {/* LOGO */}
      <div style={{
        padding: '24px 20px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }}>
        <div style={{
          width: '40px', height: '40px', borderRadius: '12px',
          background: 'linear-gradient(135deg, #0060f0 0%, #003caa 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 16px rgba(0,96,240,0.35)',
        }}>
          <Shield size={20} color="#fff" strokeWidth={2.2} />
        </div>
        <div>
          <div style={{
            fontSize: '17px', fontWeight: '800', color: '#ffffff',
            letterSpacing: '0.3px', lineHeight: 1.2,
          }}>
            Nova Bank
          </div>
          <div style={{
            fontSize: '9px', color: 'rgba(255,255,255,0.3)',
            fontWeight: '700', letterSpacing: '1.5px', marginTop: '2px',
          }}>
            MEMBER FDIC
          </div>
        </div>
      </div>

      {/* DIVIDER */}
      <div style={{
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)',
        margin: '0 16px 8px',
      }} />

      {/* NAV SECTIONS */}
      <div style={{ flex: 1, padding: '8px 12px' }}>
        {navSections.map((section) => (
          <div key={section.title} style={{ marginBottom: '22px' }}>
            <div style={{
              fontSize: '10px', fontWeight: '700', color: 'rgba(255,255,255,0.2)',
              letterSpacing: '1.5px', padding: '0 12px', marginBottom: '8px',
            }}>
              {section.title}
            </div>

            {section.items.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);

              return (
                <motion.button
                  key={item.path}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate(item.path)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '11px',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    border: 'none',
                    background: active
                      ? 'linear-gradient(135deg, #0060f0 0%, #004dd4 100%)'
                      : 'transparent',
                    color: active ? '#ffffff' : 'rgba(255,255,255,0.5)',
                    fontSize: '13px',
                    fontWeight: active ? '600' : '500',
                    cursor: 'pointer',
                    fontFamily: "'Inter', -apple-system, sans-serif",
                    textAlign: 'left',
                    marginBottom: '2px',
                    transition: 'all 0.2s ease',
                    boxShadow: active ? '0 2px 12px rgba(0,96,240,0.35)' : 'none',
                    position: 'relative',
                    letterSpacing: '0.1px',
                  }}
                  onMouseEnter={(e) => {
                    if (!active) {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                      e.currentTarget.style.color = 'rgba(255,255,255,0.85)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!active) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = 'rgba(255,255,255,0.5)';
                    }
                  }}
                >
                  <Icon size={17} strokeWidth={active ? 2 : 1.6} />
                  <span style={{ flex: 1 }}>{item.label}</span>
                  {item.badge && (
                    <div style={{
                      width: '6px', height: '6px', borderRadius: '50%',
                      background: '#22c55e',
                      boxShadow: '0 0 8px rgba(34,197,94,0.6)',
                    }} />
                  )}
                  {active && (
                    <div style={{
                      width: '6px', height: '6px', borderRadius: '50%',
                      background: '#ffffff',
                      boxShadow: '0 0 8px rgba(255,255,255,0.5)',
                    }} />
                  )}
                </motion.button>
              );
            })}
          </div>
        ))}
      </div>

      {/* USER SECTION */}
      <div style={{
        padding: '16px',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        background: 'rgba(0,0,0,0.15)',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          padding: '8px',
        }}>
          <div style={{
            width: '38px', height: '38px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #0060f0, #003caa)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '13px', fontWeight: '800', color: '#fff',
            border: '2px solid rgba(255,255,255,0.1)',
            boxShadow: '0 2px 8px rgba(0,96,240,0.3)',
          }}>
            {(user?.name || 'UT').split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontSize: '13px', fontWeight: '600', color: '#ffffff',
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>
              {user?.name || 'User Test'}
            </div>
            <div style={{
              fontSize: '11px', color: 'rgba(255,255,255,0.3)',
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>
              {user?.email || 'test1@mail.com'}
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onLogout || (() => {})}
            title="Sign out"
            style={{
              width: '34px', height: '34px', borderRadius: '8px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.06)',
              display: 'flex', alignItems: 'center',
              justifyContent: 'center', cursor: 'pointer',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(207,19,34,0.15)';
              e.currentTarget.style.borderColor = 'rgba(207,19,34,0.3)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
            }}
          >
            <LogOut size={14} color="rgba(255,255,255,0.4)" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// APP LAYOUT WITH SIDEBAR (for authenticated users)
// ============================================================
function AppLayout({ user, onLogout }) {
  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      background: '#f5f6f8',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    }}>
      <Sidebar user={user} onLogout={onLogout} />
      <main style={{
        flex: 1,
        padding: '28px 32px',
        overflowY: 'auto',
        maxHeight: '100vh',
      }}>
        <Routes>
          <Route path="/dashboard" element={<Dashboard user={user} />} />
          <Route path="/transactions" element={<Transactions user={user} />} />
          <Route path="/cards" element={<Cards user={user} />} />
          <Route path="/statements" element={<Statements user={user} />} />
          <Route path="/local-transfer" element={<LocalTransfer user={user} />} />
          <Route path="/international" element={<International user={user} />} />
          <Route path="/deposit" element={<Deposit user={user} />} />
          <Route path="/currency-swap" element={<CurrencySwap user={user} />} />
          <Route path="/send-money" element={<SendMoney user={user} />} />
          <Route path="/loans" element={<Loans user={user} />} />
          <Route path="/investing" element={<Investing user={user} />} />
          <Route path="/settings" element={<Settings user={user} />} />
          <Route path="/help-center" element={<HelpCenter />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const user = {
    name: 'User Test',
    email: 'test1@mail.com',
    accountNumber: '0012347890',
    balance: 280655.00,
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <Router>
      <Routes>
        {isLoggedIn ? (
          <Route path="/*" element={<AppLayout user={user} onLogout={handleLogout} />} />
        ) : (
          <>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login onLogin={() => setIsLoggedIn(true)} />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        )}
      </Routes>
    </Router>
  );
}

export default App;