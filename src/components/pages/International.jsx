import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe, CheckCircle2, Shield, AlertTriangle, Info, ChevronDown
} from 'lucide-react';

const chase = {
  blue: '#0060f0', darkBlue: '#003087', white: '#ffffff', bg: '#f5f6f8',
  text: '#1a1a2e', textSecondary: '#5a6577', textMuted: '#8d97a5',
  border: '#e3e7ed', borderLight: '#eef1f5', green: '#008738',
  greenLight: '#eaf7ef', red: '#cf1322', redLight: '#fff1f0',
  orange: '#d4760a', orangeLight: '#fff8ed', purple: '#6b4fbb',
  purpleLight: '#f0eeff', lightBlue: '#e9f2ff',
};

function International({ user }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    recipientName: '', bankName: '', swiftCode: '', iban: '',
    amount: '', currency: 'USD', country: '', purpose: '',
  });

  const currencies = ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'JPY', 'CHF'];
  const update = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const canProceed = form.recipientName && form.swiftCode && form.amount && parseFloat(form.amount) > 0;

  const handleConfirm = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep(3); }, 2500);
  };

  const Field = ({ label, value, field, placeholder, type = 'text' }) => (
    <div style={{ marginBottom: '18px' }}>
      <label style={{ fontSize: '13px', fontWeight: '600', color: chase.text, display: 'block', marginBottom: '6px' }}>{label}</label>
      <input type={type} placeholder={placeholder} value={value}
        onChange={e => update(field, e.target.value)}
        style={{
          width: '100%', padding: '12px 14px', borderRadius: '8px', border: `1px solid ${chase.border}`,
          fontSize: '14px', color: chase.text, fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box',
        }}
        onFocus={e => e.currentTarget.style.borderColor = chase.blue}
        onBlur={e => e.currentTarget.style.borderColor = chase.border}
      />
    </div>
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      style={{ fontFamily: "'Inter', -apple-system, sans-serif", maxWidth: '640px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', color: chase.text, margin: 0 }}>International Wire Transfer</h1>
        <p style={{ fontSize: '13px', color: chase.textMuted, margin: '4px 0 0' }}>Send money to accounts worldwide</p>
      </div>

      {/* WARNING */}
      <div style={{
        background: chase.orangeLight, border: `1px solid #fde68a`, borderRadius: '10px',
        padding: '14px 18px', marginBottom: '20px', display: 'flex', gap: '12px', alignItems: 'flex-start',
      }}>
        <AlertTriangle size={18} color={chase.orange} style={{ flexShrink: 0, marginTop: '1px' }} />
        <div style={{ fontSize: '13px', color: '#92400e', lineHeight: 1.5 }}>
          International wire transfers may take 1–5 business days. Fees may apply based on destination. Ensure all details are accurate — transfers cannot be reversed.
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div key="form" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
            style={{ background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px', padding: '28px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', color: chase.text, margin: '0 0 20px' }}>Recipient details</h3>
            <Field label="Recipient full name" value={form.recipientName} field="recipientName" placeholder="John Smith" />
            <Field label="Bank name" value={form.bankName} field="bankName" placeholder="Barclays UK" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <Field label="SWIFT / BIC Code" value={form.swiftCode} field="swiftCode" placeholder="BARCGB22" />
              <Field label="IBAN / Account Number" value={form.iban} field="iban" placeholder="GB29NWBK60161331926819" />
            </div>
            <Field label="Country" value={form.country} field="country" placeholder="United Kingdom" />

            <h3 style={{ fontSize: '16px', fontWeight: '700', color: chase.text, margin: '24px 0 20px' }}>Amount</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '14px', marginBottom: '18px' }}>
              <div>
                <label style={{ fontSize: '13px', fontWeight: '600', color: chase.text, display: 'block', marginBottom: '6px' }}>Amount</label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px', color: chase.textMuted, fontWeight: '600' }}>$</span>
                  <input type="number" placeholder="0.00" value={form.amount}
                    onChange={e => update('amount', e.target.value)}
                    style={{
                      width: '100%', padding: '12px 14px 12px 30px', borderRadius: '8px',
                      border: `1px solid ${chase.border}`, fontSize: '16px', fontWeight: '600',
                      color: chase.text, fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box',
                    }}
                    onFocus={e => e.currentTarget.style.borderColor = chase.blue}
                    onBlur={e => e.currentTarget.style.borderColor = chase.border}
                  />
                </div>
              </div>
              <div>
                <label style={{ fontSize: '13px', fontWeight: '600', color: chase.text, display: 'block', marginBottom: '6px' }}>Currency</label>
                <select value={form.currency} onChange={e => update('currency', e.target.value)}
                  style={{
                    width: '100%', padding: '12px 14px', borderRadius: '8px', border: `1px solid ${chase.border}`,
                    fontSize: '14px', color: chase.text, fontFamily: 'inherit', outline: 'none', background: chase.white,
                  }}>
                  {currencies.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <Field label="Purpose of transfer" value={form.purpose} field="purpose" placeholder="Business payment, family support, etc." />

            <div style={{
              background: chase.bg, borderRadius: '8px', padding: '14px 16px', marginBottom: '22px',
              display: 'flex', justifyContent: 'space-between',
            }}>
              <span style={{ fontSize: '13px', color: chase.textSecondary }}>Wire transfer fee</span>
              <span style={{ fontSize: '13px', fontWeight: '700', color: chase.text }}>$25.00</span>
            </div>

            <button onClick={() => canProceed && setStep(2)} disabled={!canProceed}
              style={{
                width: '100%', padding: '14px', borderRadius: '8px', border: 'none',
                background: canProceed ? chase.blue : chase.border,
                color: canProceed ? '#fff' : chase.textMuted,
                fontSize: '15px', fontWeight: '700', cursor: canProceed ? 'pointer' : 'default',
                fontFamily: 'inherit',
              }}>
              Review wire transfer
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="confirm" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
            style={{ background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px', padding: '28px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '700', color: chase.text, margin: '0 0 20px' }}>Confirm wire transfer</h3>
            {[
              { label: 'Recipient', value: form.recipientName },
              { label: 'Bank', value: form.bankName || '—' },
              { label: 'SWIFT', value: form.swiftCode },
              { label: 'IBAN', value: form.iban || '—' },
              { label: 'Country', value: form.country || '—' },
              { label: 'Amount', value: `$${parseFloat(form.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })} ${form.currency}` },
              { label: 'Fee', value: '$25.00' },
              { label: 'Total', value: `$${(parseFloat(form.amount) + 25).toLocaleString('en-US', { minimumFractionDigits: 2 })}` },
            ].map(r => (
              <div key={r.label} style={{
                display: 'flex', justifyContent: 'space-between', padding: '12px 0',
                borderBottom: `1px solid ${chase.borderLight}`,
              }}>
                <span style={{ fontSize: '13px', color: chase.textSecondary }}>{r.label}</span>
                <span style={{ fontSize: '13px', fontWeight: '600', color: chase.text }}>{r.value}</span>
              </div>
            ))}

            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <button onClick={() => setStep(1)}
                style={{
                  flex: 1, padding: '14px', borderRadius: '8px', border: `1px solid ${chase.border}`,
                  background: chase.white, color: chase.textSecondary, fontSize: '14px', fontWeight: '600',
                  cursor: 'pointer', fontFamily: 'inherit',
                }}>
                Back
              </button>
              <button onClick={handleConfirm} disabled={loading}
                style={{
                  flex: 2, padding: '14px', borderRadius: '8px', border: 'none',
                  background: chase.blue, color: '#fff', fontSize: '14px', fontWeight: '700',
                  cursor: loading ? 'default' : 'pointer', fontFamily: 'inherit', opacity: loading ? 0.7 : 1,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                }}>
                {loading ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    style={{ width: '18px', height: '18px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%' }} />
                ) : <><Shield size={16} /> Send wire transfer</>}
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
            <h3 style={{ fontSize: '20px', fontWeight: '700', color: chase.text, margin: '0 0 8px' }}>Wire transfer submitted</h3>
            <p style={{ fontSize: '14px', color: chase.textMuted, margin: '0 0 6px' }}>
              ${parseFloat(form.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })} to {form.recipientName}
            </p>
            <p style={{ fontSize: '12px', color: chase.textMuted, margin: '0 0 6px' }}>Estimated arrival: 1–5 business days</p>
            <p style={{ fontSize: '12px', color: chase.textMuted, margin: '0 0 28px' }}>Reference #NW{Date.now().toString().slice(-8)}</p>
            <button onClick={() => { setStep(1); setForm({ recipientName: '', bankName: '', swiftCode: '', iban: '', amount: '', currency: 'USD', country: '', purpose: '' }); }}
              style={{
                padding: '12px 32px', borderRadius: '8px', border: 'none',
                background: chase.blue, color: '#fff', fontSize: '14px', fontWeight: '600',
                cursor: 'pointer', fontFamily: 'inherit',
              }}>
              New transfer
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default International;