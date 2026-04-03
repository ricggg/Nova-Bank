import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Smartphone, Camera, CheckCircle2, Copy, Landmark, Info, DollarSign
} from 'lucide-react';

const chase = {
  blue: '#0060f0', darkBlue: '#003087', white: '#ffffff', bg: '#f5f6f8',
  text: '#1a1a2e', textSecondary: '#5a6577', textMuted: '#8d97a5',
  border: '#e3e7ed', borderLight: '#eef1f5', green: '#008738',
  greenLight: '#eaf7ef', red: '#cf1322', redLight: '#fff1f0',
  orange: '#d4760a', orangeLight: '#fff8ed', purple: '#6b4fbb',
  purpleLight: '#f0eeff', lightBlue: '#e9f2ff', ultraLight: '#f5f9ff',
};

function Deposit({ user }) {
  const [tab, setTab] = useState('check');
  const [amount, setAmount] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState('');

  const accountInfo = {
    name: user?.name || 'User Test',
    accountNumber: user?.accountNumber || '0012347890',
    routingNumber: '021000021',
    bankName: 'Nova Bank, N.A.',
  };

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(''), 2000);
  };

  const handleDeposit = () => {
    if (!amount || parseFloat(amount) <= 0) return;
    setSubmitted(true);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      style={{ fontFamily: "'Inter', -apple-system, sans-serif", maxWidth: '640px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', color: chase.text, margin: 0 }}>Deposit</h1>
        <p style={{ fontSize: '13px', color: chase.textMuted, margin: '4px 0 0' }}>Add money to your account</p>
      </div>

      {/* TABS */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        {[
          { id: 'check', label: 'Mobile Check Deposit', icon: Camera },
          { id: 'direct', label: 'Direct Deposit Info', icon: Landmark },
        ].map(t => {
          const Icon = t.icon;
          return (
            <button key={t.id} onClick={() => { setTab(t.id); setSubmitted(false); setAmount(''); }}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '10px 18px', borderRadius: '8px',
                border: `1px solid ${tab === t.id ? chase.blue : chase.border}`,
                background: tab === t.id ? chase.lightBlue : chase.white,
                color: tab === t.id ? chase.blue : chase.textSecondary,
                fontSize: '13px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit',
              }}>
              <Icon size={16} /> {t.label}
            </button>
          );
        })}
      </div>

      {tab === 'check' && !submitted && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          style={{ background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px', padding: '28px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '700', color: chase.text, margin: '0 0 20px' }}>Deposit a check</h3>

          <div style={{ marginBottom: '22px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: chase.text, display: 'block', marginBottom: '6px' }}>
              Deposit to
            </label>
            <select style={{
              width: '100%', padding: '12px 14px', borderRadius: '8px', border: `1px solid ${chase.border}`,
              fontSize: '14px', color: chase.text, fontFamily: 'inherit', outline: 'none', background: chase.white,
            }}>
              <option>Nova Checking ···{(user?.accountNumber || '7890').slice(-4)}</option>
              <option>Nova Savings ···4521</option>
            </select>
          </div>

          <div style={{ marginBottom: '22px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: chase.text, display: 'block', marginBottom: '6px' }}>
              Check amount
            </label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '18px', color: chase.textMuted }}>$</span>
              <input type="number" placeholder="0.00" value={amount} onChange={e => setAmount(e.target.value)}
                style={{
                  width: '100%', padding: '14px 14px 14px 32px', borderRadius: '8px',
                  border: `1px solid ${chase.border}`, fontSize: '18px', fontWeight: '600',
                  color: chase.text, fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box',
                }}
                onFocus={e => e.currentTarget.style.borderColor = chase.blue}
                onBlur={e => e.currentTarget.style.borderColor = chase.border}
              />
            </div>
          </div>

          {/* PHOTO PLACEHOLDERS */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '24px' }}>
            {['Front of check', 'Back of check'].map(label => (
              <div key={label} style={{
                border: `2px dashed ${chase.border}`, borderRadius: '10px',
                padding: '30px 20px', textAlign: 'center', cursor: 'pointer',
                transition: 'all 0.15s',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = chase.blue; e.currentTarget.style.background = chase.ultraLight; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = chase.border; e.currentTarget.style.background = 'transparent'; }}
              >
                <Camera size={28} color={chase.textMuted} style={{ marginBottom: '8px' }} />
                <div style={{ fontSize: '13px', fontWeight: '600', color: chase.text }}>{label}</div>
                <div style={{ fontSize: '11px', color: chase.textMuted, marginTop: '4px' }}>Tap to take photo</div>
              </div>
            ))}
          </div>

          <button onClick={handleDeposit} disabled={!amount || parseFloat(amount) <= 0}
            style={{
              width: '100%', padding: '14px', borderRadius: '8px', border: 'none',
              background: (!amount || parseFloat(amount) <= 0) ? chase.border : chase.blue,
              color: (!amount || parseFloat(amount) <= 0) ? chase.textMuted : '#fff',
              fontSize: '15px', fontWeight: '700', cursor: (!amount || parseFloat(amount) <= 0) ? 'default' : 'pointer',
              fontFamily: 'inherit',
            }}>
            Submit deposit
          </button>
        </motion.div>
      )}

      {tab === 'check' && submitted && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          style={{ background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px', padding: '40px', textAlign: 'center' }}>
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }}>
            <div style={{
              width: '64px', height: '64px', borderRadius: '50%', background: chase.greenLight,
              display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px',
            }}>
              <CheckCircle2 size={32} color={chase.green} />
            </div>
          </motion.div>
          <h3 style={{ fontSize: '20px', fontWeight: '700', color: chase.text, margin: '0 0 8px' }}>Deposit submitted</h3>
          <p style={{ fontSize: '14px', color: chase.textMuted, margin: '0 0 28px' }}>
            ${parseFloat(amount).toLocaleString('en-US', { minimumFractionDigits: 2 })} — funds available within 1 business day
          </p>
          <button onClick={() => { setSubmitted(false); setAmount(''); }}
            style={{
              padding: '12px 32px', borderRadius: '8px', border: 'none', background: chase.blue,
              color: '#fff', fontSize: '14px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit',
            }}>
            Deposit another check
          </button>
        </motion.div>
      )}

      {tab === 'direct' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          style={{ background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px', padding: '28px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '700', color: chase.text, margin: '0 0 6px' }}>Direct deposit information</h3>
          <p style={{ fontSize: '13px', color: chase.textMuted, margin: '0 0 22px' }}>
            Share these details with your employer to set up direct deposit.
          </p>

          {[
            { label: 'Bank Name', value: accountInfo.bankName },
            { label: 'Routing Number', value: accountInfo.routingNumber },
            { label: 'Account Number', value: accountInfo.accountNumber },
            { label: 'Account Type', value: 'Checking' },
            { label: 'Account Holder', value: accountInfo.name },
          ].map(item => (
            <div key={item.label} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '14px 0', borderBottom: `1px solid ${chase.borderLight}`,
            }}>
              <div>
                <div style={{ fontSize: '12px', color: chase.textMuted }}>{item.label}</div>
                <div style={{ fontSize: '15px', fontWeight: '600', color: chase.text, marginTop: '2px',
                  fontFamily: item.label.includes('Number') ? "'SF Mono', monospace" : 'inherit',
                }}>{item.value}</div>
              </div>
              {item.label.includes('Number') && (
                <button onClick={() => handleCopy(item.value, item.label)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '4px',
                    padding: '6px 12px', borderRadius: '6px', border: `1px solid ${chase.border}`,
                    background: chase.white, color: copied === item.label ? chase.green : chase.blue,
                    fontSize: '12px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit',
                  }}>
                  {copied === item.label ? <><CheckCircle2 size={12} /> Copied</> : <><Copy size={12} /> Copy</>}
                </button>
              )}
            </div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}

export default Deposit;