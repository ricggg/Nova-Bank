import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftRight, RefreshCw, CheckCircle2, Info, Clock } from 'lucide-react';

const chase = {
  blue: '#0060f0', darkBlue: '#003087', white: '#ffffff', bg: '#f5f6f8',
  text: '#1a1a2e', textSecondary: '#5a6577', textMuted: '#8d97a5',
  border: '#e3e7ed', borderLight: '#eef1f5', green: '#008738',
  greenLight: '#eaf7ef', red: '#cf1322', redLight: '#fff1f0',
  orange: '#d4760a', orangeLight: '#fff8ed', purple: '#6b4fbb',
  purpleLight: '#f0eeff', lightBlue: '#e9f2ff',
};

const rates = {
  USD: 1, EUR: 0.92, GBP: 0.79, CAD: 1.36, AUD: 1.53, JPY: 149.50, CHF: 0.88, MXN: 17.15,
};

function CurrencySwap({ user }) {
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [amount, setAmount] = useState('');
  const [converted, setConverted] = useState(0);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (amount && parseFloat(amount) > 0) {
      const inUSD = parseFloat(amount) / rates[fromCurrency];
      setConverted(inUSD * rates[toCurrency]);
    } else {
      setConverted(0);
    }
  }, [amount, fromCurrency, toCurrency]);

  const swap = () => { setFromCurrency(toCurrency); setToCurrency(fromCurrency); };

  const handleExchange = () => {
    if (!amount || parseFloat(amount) <= 0) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setSuccess(true); }, 2000);
  };

  const currentRate = (rates[toCurrency] / rates[fromCurrency]).toFixed(4);

  if (success) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        style={{ fontFamily: "'Inter', -apple-system, sans-serif", maxWidth: '540px' }}>
        <div style={{
          background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px',
          padding: '40px', textAlign: 'center',
        }}>
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }}>
            <div style={{
              width: '64px', height: '64px', borderRadius: '50%', background: chase.greenLight,
              display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px',
            }}>
              <CheckCircle2 size={32} color={chase.green} />
            </div>
          </motion.div>
          <h3 style={{ fontSize: '20px', fontWeight: '700', color: chase.text, margin: '0 0 8px' }}>Exchange complete</h3>
          <p style={{ fontSize: '16px', color: chase.textSecondary, margin: '0 0 4px' }}>
            {parseFloat(amount).toFixed(2)} {fromCurrency} → {converted.toFixed(2)} {toCurrency}
          </p>
          <p style={{ fontSize: '12px', color: chase.textMuted, margin: '0 0 28px' }}>Rate: 1 {fromCurrency} = {currentRate} {toCurrency}</p>
          <button onClick={() => { setSuccess(false); setAmount(''); }}
            style={{
              padding: '12px 32px', borderRadius: '8px', border: 'none', background: chase.blue,
              color: '#fff', fontSize: '14px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit',
            }}>
            New exchange
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      style={{ fontFamily: "'Inter', -apple-system, sans-serif", maxWidth: '540px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', color: chase.text, margin: 0 }}>Currency Exchange</h1>
        <p style={{ fontSize: '13px', color: chase.textMuted, margin: '4px 0 0' }}>Convert between currencies at competitive rates</p>
      </div>

      {/* RATE BANNER */}
      <div style={{
        background: chase.lightBlue, border: `1px solid #bfdbfe`, borderRadius: '10px',
        padding: '14px 18px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px',
      }}>
        <Info size={16} color={chase.blue} />
        <span style={{ fontSize: '13px', color: chase.darkBlue }}>
          Current rate: <strong>1 {fromCurrency} = {currentRate} {toCurrency}</strong>
        </span>
        <span style={{ fontSize: '11px', color: chase.textMuted, marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Clock size={11} /> Updates in real-time
        </span>
      </div>

      <div style={{ background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px', padding: '28px' }}>
        {/* FROM */}
        <div style={{ marginBottom: '12px' }}>
          <label style={{ fontSize: '13px', fontWeight: '600', color: chase.text, display: 'block', marginBottom: '6px' }}>You send</label>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input type="number" placeholder="0.00" value={amount} onChange={e => setAmount(e.target.value)}
              style={{
                flex: 1, padding: '14px', borderRadius: '8px', border: `1px solid ${chase.border}`,
                fontSize: '18px', fontWeight: '600', color: chase.text, fontFamily: 'inherit', outline: 'none',
              }}
              onFocus={e => e.currentTarget.style.borderColor = chase.blue}
              onBlur={e => e.currentTarget.style.borderColor = chase.border}
            />
            <select value={fromCurrency} onChange={e => setFromCurrency(e.target.value)}
              style={{
                width: '100px', padding: '14px', borderRadius: '8px', border: `1px solid ${chase.border}`,
                fontSize: '14px', fontWeight: '700', color: chase.text, fontFamily: 'inherit', outline: 'none', background: chase.white,
              }}>
              {Object.keys(rates).map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        {/* SWAP BUTTON */}
        <div style={{ display: 'flex', justifyContent: 'center', margin: '8px 0' }}>
          <motion.button whileHover={{ rotate: 180 }} transition={{ duration: 0.3 }} onClick={swap}
            style={{
              width: '40px', height: '40px', borderRadius: '50%', background: chase.lightBlue,
              border: `1px solid #bfdbfe`, display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
            }}>
            <ArrowLeftRight size={18} color={chase.blue} />
          </motion.button>
        </div>

        {/* TO */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{ fontSize: '13px', fontWeight: '600', color: chase.text, display: 'block', marginBottom: '6px' }}>They receive</label>
          <div style={{ display: 'flex', gap: '10px' }}>
            <div style={{
              flex: 1, padding: '14px', borderRadius: '8px', background: chase.bg,
              border: `1px solid ${chase.borderLight}`, fontSize: '18px', fontWeight: '600', color: chase.text,
            }}>
              {converted > 0 ? converted.toFixed(2) : '0.00'}
            </div>
            <select value={toCurrency} onChange={e => setToCurrency(e.target.value)}
              style={{
                width: '100px', padding: '14px', borderRadius: '8px', border: `1px solid ${chase.border}`,
                fontSize: '14px', fontWeight: '700', color: chase.text, fontFamily: 'inherit', outline: 'none', background: chase.white,
              }}>
              {Object.keys(rates).map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <button onClick={handleExchange} disabled={!amount || parseFloat(amount) <= 0 || loading}
          style={{
            width: '100%', padding: '14px', borderRadius: '8px', border: 'none',
            background: (!amount || parseFloat(amount) <= 0) ? chase.border : chase.blue,
            color: (!amount || parseFloat(amount) <= 0) ? chase.textMuted : '#fff',
            fontSize: '15px', fontWeight: '700',
            cursor: (!amount || parseFloat(amount) <= 0) ? 'default' : 'pointer',
            fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
          }}>
          {loading ? (
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              style={{ width: '18px', height: '18px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%' }} />
          ) : 'Exchange now'}
        </button>
      </div>
    </motion.div>
  );
}

export default CurrencySwap;