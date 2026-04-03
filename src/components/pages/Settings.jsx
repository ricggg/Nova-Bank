import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User, Mail, Phone, MapPin, Lock, Bell, Shield, Eye, EyeOff,
  CheckCircle2, ChevronRight, Smartphone, Key, Save, Palette
} from 'lucide-react';

const chase = {
  blue: '#0060f0', darkBlue: '#003087', white: '#ffffff', bg: '#f5f6f8',
  text: '#1a1a2e', textSecondary: '#5a6577', textMuted: '#8d97a5',
  border: '#e3e7ed', borderLight: '#eef1f5', green: '#008738',
  greenLight: '#eaf7ef', red: '#cf1322', redLight: '#fff1f0',
  orange: '#d4760a', orangeLight: '#fff8ed', purple: '#6b4fbb',
  purpleLight: '#f0eeff', lightBlue: '#e9f2ff',
};
function Settings({ user }) {
  const [activeSection, setActiveSection] = useState('profile');
  const [saved, setSaved] = useState(false);
  const [profile, setProfile] = useState({
    name: user?.name || 'User Test',
    email: user?.email || 'test1@mail.com',
    phone: '(555) 123-4567',
    address: '123 Main Street, New York, NY 10001',
  });
  const [alerts, setAlerts] = useState({
    loginAlerts: true, transactionAlerts: true, balanceAlerts: false,
    promotionalEmails: false, weeklyDigest: true,
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const sections = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Shield },
  ];

  const Toggle = ({ checked, onChange }) => (
    <div onClick={onChange} style={{
      width: '44px', height: '24px', borderRadius: '12px',
      background: checked ? chase.blue : chase.border,
      padding: '2px', cursor: 'pointer', transition: 'background 0.2s',
      display: 'flex', alignItems: 'center',
    }}>
      <motion.div animate={{ x: checked ? 20 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        style={{
          width: '20px', height: '20px', borderRadius: '50%',
          background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
        }}
      />
    </div>
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      style={{ fontFamily: "'Inter', -apple-system, sans-serif" }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', color: chase.text, margin: 0 }}>Settings</h1>
        <p style={{ fontSize: '13px', color: chase.textMuted, margin: '4px 0 0' }}>Manage your account preferences</p>
      </div>

      {saved && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          style={{
            background: chase.greenLight, border: `1px solid #bbf7d0`, borderRadius: '8px',
            padding: '12px 18px', marginBottom: '16px',
            display: 'flex', alignItems: 'center', gap: '8px',
            fontSize: '13px', fontWeight: '600', color: chase.green,
          }}>
          <CheckCircle2 size={16} /> Settings saved successfully
        </motion.div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: '20px' }}>
        {/* SIDEBAR NAV */}
        <div style={{
          background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px',
          padding: '10px', alignSelf: 'start',
        }}>
          {sections.map(s => {
            const Icon = s.icon;
            return (
              <button key={s.id} onClick={() => setActiveSection(s.id)}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
                  padding: '12px 14px', borderRadius: '8px', border: 'none',
                  background: activeSection === s.id ? chase.lightBlue : 'none',
                  color: activeSection === s.id ? chase.blue : chase.textSecondary,
                  fontSize: '13px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit',
                  textAlign: 'left', marginBottom: '2px', transition: 'all 0.15s',
                }}>
                <Icon size={16} /> {s.label}
              </button>
            );
          })}
        </div>

        {/* CONTENT */}
        <div style={{
          background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px', padding: '28px',
        }}>
          {activeSection === 'profile' && (
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: chase.text, margin: '0 0 22px' }}>Personal information</h3>
              {[
                { label: 'Full name', value: profile.name, field: 'name', icon: User },
                { label: 'Email address', value: profile.email, field: 'email', icon: Mail },
                { label: 'Phone number', value: profile.phone, field: 'phone', icon: Phone },
                { label: 'Mailing address', value: profile.address, field: 'address', icon: MapPin },
              ].map(f => {
                const Icon = f.icon;
                return (
                  <div key={f.field} style={{ marginBottom: '18px' }}>
                    <label style={{
                      fontSize: '13px', fontWeight: '600', color: chase.text,
                      display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px',
                    }}>
                      <Icon size={14} color={chase.textMuted} /> {f.label}
                    </label>
                    <input value={f.value}
                      onChange={e => setProfile(p => ({ ...p, [f.field]: e.target.value }))}
                      style={{
                        width: '100%', padding: '12px 14px', borderRadius: '8px',
                        border: `1px solid ${chase.border}`, fontSize: '14px', color: chase.text,
                        fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box',
                      }}
                      onFocus={e => e.currentTarget.style.borderColor = chase.blue}
                      onBlur={e => e.currentTarget.style.borderColor = chase.border}
                    />
                  </div>
                );
              })}
              <button onClick={handleSave}
                style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  padding: '12px 24px', borderRadius: '8px', border: 'none',
                  background: chase.blue, color: '#fff', fontSize: '14px', fontWeight: '600',
                  cursor: 'pointer', fontFamily: 'inherit',
                }}>
                <Save size={15} /> Save changes
              </button>
            </div>
          )}

          {activeSection === 'security' && (
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: chase.text, margin: '0 0 22px' }}>Security settings</h3>
              {[
                { icon: Key, label: 'Change password', desc: 'Update your account password' },
                { icon: Smartphone, label: 'Two-factor authentication', desc: 'Add extra security to your account' },
                { icon: Eye, label: 'Login activity', desc: 'See recent sign-in history' },
                { icon: Shield, label: 'Trusted devices', desc: 'Manage recognized devices' },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: '14px', padding: '16px 0',
                    borderBottom: `1px solid ${chase.borderLight}`, cursor: 'pointer',
                  }}>
                    <div style={{
                      width: '40px', height: '40px', borderRadius: '10px', background: chase.lightBlue,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Icon size={18} color={chase.blue} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '14px', fontWeight: '600', color: chase.text }}>{item.label}</div>
                      <div style={{ fontSize: '12px', color: chase.textMuted }}>{item.desc}</div>
                    </div>
                    <ChevronRight size={16} color={chase.textMuted} />
                  </div>
                );
              })}
            </div>
          )}

          {activeSection === 'notifications' && (
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: chase.text, margin: '0 0 22px' }}>Notification preferences</h3>
              {[
                { key: 'loginAlerts', label: 'Login alerts', desc: 'Get notified of new sign-ins' },
                { key: 'transactionAlerts', label: 'Transaction alerts', desc: 'Alerts for account activity' },
                { key: 'balanceAlerts', label: 'Low balance alerts', desc: 'Notify when balance is low' },
                { key: 'weeklyDigest', label: 'Weekly digest', desc: 'Weekly account summary email' },
                { key: 'promotionalEmails', label: 'Promotional emails', desc: 'Offers and product updates' },
              ].map(item => (
                <div key={item.key} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '16px 0', borderBottom: `1px solid ${chase.borderLight}`,
                }}>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: chase.text }}>{item.label}</div>
                    <div style={{ fontSize: '12px', color: chase.textMuted }}>{item.desc}</div>
                  </div>
                  <Toggle checked={alerts[item.key]}
                    onChange={() => setAlerts(p => ({ ...p, [item.key]: !p[item.key] }))} />
                </div>
              ))}
              <button onClick={handleSave} style={{
                display: 'flex', alignItems: 'center', gap: '6px', marginTop: '20px',
                padding: '12px 24px', borderRadius: '8px', border: 'none',
                background: chase.blue, color: '#fff', fontSize: '14px', fontWeight: '600',
                cursor: 'pointer', fontFamily: 'inherit',
              }}>
                <Save size={15} /> Save preferences
              </button>
            </div>
          )}

          {activeSection === 'privacy' && (
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: chase.text, margin: '0 0 22px' }}>Privacy & data</h3>
              {[
                { label: 'Data sharing preferences', desc: 'Control how your data is used' },
                { label: 'Download my data', desc: 'Request a copy of your account data' },
                { label: 'Cookie preferences', desc: 'Manage tracking and analytics' },
                { label: 'Close account', desc: 'Permanently close your Nova Bank account' },
              ].map((item, i) => (
                <div key={i} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '16px 0', borderBottom: `1px solid ${chase.borderLight}`, cursor: 'pointer',
                }}>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: i === 3 ? chase.red : chase.text }}>{item.label}</div>
                    <div style={{ fontSize: '12px', color: chase.textMuted }}>{item.desc}</div>
                  </div>
                  <ChevronRight size={16} color={chase.textMuted} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default Settings;