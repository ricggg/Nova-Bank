import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeftRight, CheckCircle2, AlertCircle, ChevronDown, ArrowRight, Landmark, Shield
} from 'lucide-react';

const chase = {
  blue: '#0060f0', darkBlue: '#003087', white: '#ffffff', bg: '#f5f6f8',
  text: '#1a1a2e', textSecondary: '#5a6577', textMuted: '#8d97a5',
  border: '#e3e7ed', borderLight: '#eef1f5', green: '#008738',
  greenLight: '#eaf7ef', red: '#cf1322', redLight: '#fff1f0',
  orange: '#d4760a', orangeLight: '#fff8ed', purple: '#6b4fbb',
  purpleLight: '#f0eeff', lightBlue: '#e9f2ff',
};
function LocalTransfer({ user }) {
  const [fromAccount, setFromAccount] = useState('checking');
  const [toAccount, setToAccount] = useState('');
  const [amount, setAmount] = useState('');
  const [memo, setMemo] = useState('');
  const [step, setStep] = useState(1); // 1=form, 2=confirm, 3=success
  const [loading, setLoading] = useState(false);

  const accounts = [
    { id: 'checking', name: 'Nova Checking', number: `···${(user?.accountNumber || '7890').slice(-4)}`, balance: user?.balance || 280655 },
    { id: 'savings', name: 'Nova Savings', number: '···4521', balance: 45200 },
  ];

  const handleSubmit = () => {
    if (!toAccount || !amount || parseFloat(amount) <= 0) return;
    setStep(2);
  };

  const handleConfirm = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(3);
    }, 2000);
  };

  const handleReset = () => {
    setStep(1);
    setAmount('');
    setToAccount('');
    setMemo('');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      style={{ fontFamily: "'Inter', -apple-system, sans-serif", maxWidth: '640px' }}>

      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', color: chase.text, margin: 0 }}>
          Transfer Between Accounts
        </h1>
        <p style={{ fontSize: '13px', color: chase.textMuted, margin: '4px 0 0' }}>
          Move money between your Nova Bank accounts
        </p>
      </div>

      {/* STEPS INDICATOR */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px',
      }}>
        {['Details', 'Confirm', 'Complete'].map((s, i) => (
          <React.Fragment key={s}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              opacity: step > i ? 1 : 0.4,
            }}>
              <div style={{
                width: '24px', height: '24px', borderRadius: '50%',
                background: step > i ? chase.blue : chase.bg,
                border: `2px solid ${step > i ? chase.blue : chase.border}`,
                color: step > i ? '#fff' : chase.textMuted,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '11px', fontWeight: '700',
              }}>
                {step > i + 1 ? <CheckCircle2 size={14} /> : i + 1}
              </div>
              <span style={{ fontSize: '12px', fontWeight: '600', color: step > i ? chase.text : chase.textMuted }}>
                {s}
              </span>
            </div>
            {i < 2 && <div style={{ flex: 1, height: '2px', background: step > i + 1 ? chase.blue : chase.borderLight, borderRadius: '1px' }} />}
          </React.Fragment>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div key="form" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
            style={{
              background: chase.white, border: `1px solid ${chase.border}`,
              borderRadius: '10px', padding: '28px',
            }}>
            <div style={{ marginBottom: '22px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: chase.text, display: 'block', marginBottom: '6px' }}>
                From account
              </label>
              <select value={fromAccount} onChange={e => setFromAccount(e.target.value)}
                style={{
                  width: '100%', padding: '12px 14px', borderRadius: '8px',
                  border: `1px solid ${chase.border}`, background: chase.white,
                  fontSize: '14px', color: chase.text, fontFamily: 'inherit', outline: 'none',
                }}>
                {accounts.map(a => (
                  <option key={a.id} value={a.id}>{a.name} {a.number} — ${a.balance.toLocaleString()}</option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', margin: '12px 0' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '50%', background: chase.lightBlue,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <ArrowLeftRight size={16} color={chase.blue} />
              </div>
            </div>

            <div style={{ marginBottom: '22px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: chase.text, display: 'block', marginBottom: '6px' }}>
                To account
              </label>
              <select value={toAccount} onChange={e => setToAccount(e.target.value)}
                style={{
                  width: '100%', padding: '12px 14px', borderRadius: '8px',
                  border: `1px solid ${chase.border}`, background: chase.white,
                  fontSize: '14px', color: chase.text, fontFamily: 'inherit', outline: 'none',
                }}>
                <option value="">Select account...</option>
                {accounts.filter(a => a.id !== fromAccount).map(a => (
                  <option key={a.id} value={a.id}>{a.name} {a.number}</option>
                ))}
                <option value="external">Someone else's account</option>
              </select>
            </div>

            <div style={{ marginBottom: '22px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: chase.text, display: 'block', marginBottom: '6px' }}>
                Amount
              </label>
              <div style={{ position: 'relative' }}>
                <span style={{
                  position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)',
                  fontSize: '18px', color: chase.textMuted, fontWeight: '600',
                }}>$</span>
                <input type="number" placeholder="0.00" value={amount}
                  onChange={e => setAmount(e.target.value)}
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

            <div style={{ marginBottom: '28px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: chase.text, display: 'block', marginBottom: '6px' }}>
                Memo (optional)
              </label>
              <input type="text" placeholder="What's this for?" value={memo}
                onChange={e => setMemo(e.target.value)}
                style={{
                  width: '100%', padding: '12px 14px', borderRadius: '8px',
                  border: `1px solid ${chase.border}`, fontSize: '14px',
                  color: chase.text, fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box',
                }}
                onFocus={e => e.currentTarget.style.borderColor = chase.blue}
                onBlur={e => e.currentTarget.style.borderColor = chase.border}
              />
            </div>

            <button onClick={handleSubmit}
              disabled={!toAccount || !amount || parseFloat(amount) <= 0}
              style={{
                width: '100%', padding: '14px', borderRadius: '8px', border: 'none',
                background: (!toAccount || !amount) ? chase.border : chase.blue,
                color: (!toAccount || !amount) ? chase.textMuted : '#fff',
                fontSize: '15px', fontWeight: '700', cursor: (!toAccount || !amount) ? 'default' : 'pointer',
                fontFamily: 'inherit', transition: 'all 0.15s',
              }}>
              Review transfer
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="confirm" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
            style={{
              background: chase.white, border: `1px solid ${chase.border}`,
              borderRadius: '10px', padding: '28px',
            }}>
            <h3 style={{ fontSize: '18px', fontWeight: '700', color: chase.text, margin: '0 0 20px' }}>
              Review your transfer
            </h3>

            {[
              { label: 'From', value: accounts.find(a => a.id === fromAccount)?.name },
              { label: 'To', value: toAccount === 'external' ? 'External Account' : accounts.find(a => a.id === toAccount)?.name },
              { label: 'Amount', value: `$${parseFloat(amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}` },
              { label: 'Memo', value: memo || '—' },
              { label: 'When', value: 'Today' },
            ].map(r => (
              <div key={r.label} style={{
                display: 'flex', justifyContent: 'space-between', padding: '14px 0',
                borderBottom: `1px solid ${chase.borderLight}`,
              }}>
                <span style={{ fontSize: '14px', color: chase.textSecondary }}>{r.label}</span>
                <span style={{ fontSize: '14px', fontWeight: '600', color: chase.text }}>{r.value}</span>
              </div>
            ))}

            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <button onClick={() => setStep(1)}
                style={{
                  flex: 1, padding: '14px', borderRadius: '8px',
                  border: `1px solid ${chase.border}`, background: chase.white,
                  color: chase.textSecondary, fontSize: '14px', fontWeight: '600',
                  cursor: 'pointer', fontFamily: 'inherit',
                }}>
                Back
              </button>
              <button onClick={handleConfirm} disabled={loading}
                style={{
                  flex: 2, padding: '14px', borderRadius: '8px', border: 'none',
                  background: chase.blue, color: '#fff',
                  fontSize: '14px', fontWeight: '700', cursor: loading ? 'default' : 'pointer',
                  fontFamily: 'inherit', opacity: loading ? 0.7 : 1,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                }}>
                {loading ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    style={{ width: '18px', height: '18px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%' }} />
                ) : <>
                  <Shield size={16} /> Confirm transfer
                </>}
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            style={{
              background: chase.white, border: `1px solid ${chase.border}`,
              borderRadius: '10px', padding: '40px', textAlign: 'center',
            }}>
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }}>
              <div style={{
                width: '64px', height: '64px', borderRadius: '50%', background: chase.greenLight,
                display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px',
              }}>
                <CheckCircle2 size={32} color={chase.green} />
              </div>
            </motion.div>
            <h3 style={{ fontSize: '20px', fontWeight: '700', color: chase.text, margin: '0 0 8px' }}>
              Transfer successful
            </h3>
            <p style={{ fontSize: '14px', color: chase.textMuted, margin: '0 0 6px' }}>
              ${parseFloat(amount).toLocaleString('en-US', { minimumFractionDigits: 2 })} has been transferred.
            </p>
            <p style={{ fontSize: '12px', color: chase.textMuted, margin: '0 0 28px' }}>
              Reference #NB{Date.now().toString().slice(-8)}
            </p>
            <button onClick={handleReset}
              style={{
                padding: '12px 32px', borderRadius: '8px', border: 'none',
                background: chase.blue, color: '#fff', fontSize: '14px', fontWeight: '600',
                cursor: 'pointer', fontFamily: 'inherit',
              }}>
              Make another transfer
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default LocalTransfer;