import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, User, DollarSign, CheckCircle2, Shield, Plus, Search, ChevronRight } from 'lucide-react';

const chase = {
  blue: '#0060f0', darkBlue: '#003087', white: '#ffffff', bg: '#f5f6f8',
  text: '#1a1a2e', textSecondary: '#5a6577', textMuted: '#8d97a5',
  border: '#e3e7ed', borderLight: '#eef1f5', green: '#008738',
  greenLight: '#eaf7ef', red: '#cf1322', redLight: '#fff1f0',
  orange: '#d4760a', orangeLight: '#fff8ed', purple: '#6b4fbb',
  purpleLight: '#f0eeff', lightBlue: '#e9f2ff',
};
const contacts = [
  { id: 1, name: 'John Davis', email: 'john.d@email.com', initials: 'JD', color: '#0060f0' },
  { id: 2, name: 'Sarah Wilson', email: 'sarah.w@email.com', initials: 'SW', color: '#008738' },
  { id: 3, name: 'Mike Chen', email: 'mike.c@email.com', initials: 'MC', color: '#d4760a' },
  { id: 4, name: 'Emily Brown', email: 'emily.b@email.com', initials: 'EB', color: '#6b4fbb' },
  { id: 5, name: 'Alex Johnson', email: 'alex.j@email.com', initials: 'AJ', color: '#cf1322' },
];

function SendMoney({ user }) {
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState(null);
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleSend = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep(3); }, 2000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      style={{ fontFamily: "'Inter', -apple-system, sans-serif", maxWidth: '540px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', color: chase.text, margin: 0 }}>Send Money</h1>
        <p style={{ fontSize: '13px', color: chase.textMuted, margin: '4px 0 0' }}>Send money to friends and family instantly</p>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div key="select" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
            style={{ background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px', padding: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', color: chase.text, margin: '0 0 16px' }}>Choose recipient</h3>

            <div style={{
              display: 'flex', alignItems: 'center', gap: '8px', background: chase.bg,
              borderRadius: '8px', padding: '0 14px', border: `1px solid ${chase.borderLight}`, marginBottom: '16px',
            }}>
              <Search size={16} color={chase.textMuted} />
              <input placeholder="Search by name or email" value={search} onChange={e => setSearch(e.target.value)}
                style={{
                  border: 'none', background: 'none', padding: '12px 0', fontSize: '13px',
                  color: chase.text, outline: 'none', width: '100%', fontFamily: 'inherit',
                }} />
            </div>

            {filtered.map(c => (
              <div key={c.id} onClick={() => { setSelected(c); setStep(2); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '14px', padding: '12px',
                  borderRadius: '8px', cursor: 'pointer', marginBottom: '4px', transition: 'background 0.15s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = chase.bg}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{
                  width: '42px', height: '42px', borderRadius: '50%', background: c.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', fontSize: '14px', fontWeight: '700',
                }}>{c.initials}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: chase.text }}>{c.name}</div>
                  <div style={{ fontSize: '12px', color: chase.textMuted }}>{c.email}</div>
                </div>
                <ChevronRight size={16} color={chase.textMuted} />
              </div>
            ))}

            <button style={{
              width: '100%', padding: '12px', borderRadius: '8px', border: `2px dashed ${chase.border}`,
              background: 'none', color: chase.blue, fontSize: '13px', fontWeight: '600',
              cursor: 'pointer', fontFamily: 'inherit', marginTop: '8px',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
            }}>
              <Plus size={16} /> Send to new person
            </button>
          </motion.div>
        )}

        {step === 2 && selected && (
          <motion.div key="amount" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
            style={{ background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px', padding: '28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '24px' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '50%', background: selected.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontSize: '16px', fontWeight: '700',
              }}>{selected.initials}</div>
              <div>
                <div style={{ fontSize: '16px', fontWeight: '700', color: chase.text }}>Sending to {selected.name}</div>
                <div style={{ fontSize: '13px', color: chase.textMuted }}>{selected.email}</div>
              </div>
            </div>

            <div style={{ marginBottom: '22px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: chase.text, display: 'block', marginBottom: '6px' }}>Amount</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '24px', color: chase.textMuted }}>$</span>
                <input type="number" placeholder="0.00" value={amount} onChange={e => setAmount(e.target.value)}
                  style={{
                    width: '100%', padding: '16px 14px 16px 36px', borderRadius: '8px',
                    border: `1px solid ${chase.border}`, fontSize: '24px', fontWeight: '700',
                    color: chase.text, fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box',
                    textAlign: 'center',
                  }}
                  onFocus={e => e.currentTarget.style.borderColor = chase.blue}
                  onBlur={e => e.currentTarget.style.borderColor = chase.border}
                />
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: chase.text, display: 'block', marginBottom: '6px' }}>Note (optional)</label>
              <input type="text" placeholder="What's it for?" value={note} onChange={e => setNote(e.target.value)}
                style={{
                  width: '100%', padding: '12px 14px', borderRadius: '8px', border: `1px solid ${chase.border}`,
                  fontSize: '14px', color: chase.text, fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box',
                }}
                onFocus={e => e.currentTarget.style.borderColor = chase.blue}
                onBlur={e => e.currentTarget.style.borderColor = chase.border}
              />
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={() => setStep(1)}
                style={{
                  flex: 1, padding: '14px', borderRadius: '8px', border: `1px solid ${chase.border}`,
                  background: chase.white, color: chase.textSecondary, fontSize: '14px', fontWeight: '600',
                  cursor: 'pointer', fontFamily: 'inherit',
                }}>Back</button>
              <button onClick={handleSend} disabled={!amount || parseFloat(amount) <= 0 || loading}
                style={{
                  flex: 2, padding: '14px', borderRadius: '8px', border: 'none',
                  background: (!amount || parseFloat(amount) <= 0) ? chase.border : chase.blue,
                  color: (!amount || parseFloat(amount) <= 0) ? chase.textMuted : '#fff',
                  fontSize: '14px', fontWeight: '700',
                  cursor: (!amount || parseFloat(amount) <= 0) ? 'default' : 'pointer',
                  fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                }}>
                {loading ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    style={{ width: '18px', height: '18px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%' }} />
                ) : <><Send size={15} /> Send money</>}
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            style={{ background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px', padding: '40px', textAlign: 'center' }}>
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }}>
              <div style={{
                width: '64px', height: '64px', borderRadius: '50%', background: chase.greenLight,
                display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px',
              }}>
                <CheckCircle2 size={32} color={chase.green} />
              </div>
            </motion.div>
            <h3 style={{ fontSize: '20px', fontWeight: '700', color: chase.text, margin: '0 0 8px' }}>Money sent!</h3>
            <p style={{ fontSize: '14px', color: chase.textMuted, margin: '0 0 28px' }}>
              ${parseFloat(amount).toFixed(2)} sent to {selected?.name}
            </p>
            <button onClick={() => { setStep(1); setAmount(''); setNote(''); setSelected(null); }}
              style={{
                padding: '12px 32px', borderRadius: '8px', border: 'none', background: chase.blue,
                color: '#fff', fontSize: '14px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit',
              }}>
              Send more money
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default SendMoney;