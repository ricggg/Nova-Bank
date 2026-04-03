import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Home, Car, GraduationCap, Briefcase, ChevronRight, Calculator,
  CheckCircle2, Clock, DollarSign, Percent, Calendar
} from 'lucide-react';

const chase = {
  blue: '#0060f0', darkBlue: '#003087', white: '#ffffff', bg: '#f5f6f8',
  text: '#1a1a2e', textSecondary: '#5a6577', textMuted: '#8d97a5',
  border: '#e3e7ed', borderLight: '#eef1f5', green: '#008738',
  greenLight: '#eaf7ef', red: '#cf1322', redLight: '#fff1f0',
  orange: '#d4760a', orangeLight: '#fff8ed', purple: '#6b4fbb',
  purpleLight: '#f0eeff', lightBlue: '#e9f2ff',
};

function Loans({ user }) {
  const [selectedLoan, setSelectedLoan] = useState(null);
  const [calcAmount, setCalcAmount] = useState('');
  const [calcTerm, setCalcTerm] = useState('30');
  const [calcRate, setCalcRate] = useState('6.5');

  const loanProducts = [
    { id: 'mortgage', icon: Home, name: 'Home Mortgage', desc: 'Purchase or refinance', rates: 'From 6.25% APR', color: chase.blue },
    { id: 'auto', icon: Car, name: 'Auto Loan', desc: 'New & used vehicles', rates: 'From 5.49% APR', color: chase.green },
    { id: 'personal', icon: Briefcase, name: 'Personal Loan', desc: 'Debt consolidation & more', rates: 'From 7.99% APR', color: chase.purple },
    { id: 'student', icon: GraduationCap, name: 'Student Loan', desc: 'Education financing', rates: 'From 4.99% APR', color: chase.orange },
  ];

  const monthlyPayment = () => {
    const P = parseFloat(calcAmount) || 0;
    const r = (parseFloat(calcRate) || 0) / 100 / 12;
    const n = (parseFloat(calcTerm) || 1) * 12;
    if (P <= 0 || r <= 0) return 0;
    return (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      style={{ fontFamily: "'Inter', -apple-system, sans-serif" }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', color: chase.text, margin: 0 }}>Loans</h1>
        <p style={{ fontSize: '13px', color: chase.textMuted, margin: '4px 0 0' }}>
          Explore loan options and calculate payments
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* LOAN PRODUCTS */}
        <div>
          <h3 style={{ fontSize: '16px', fontWeight: '700', color: chase.text, margin: '0 0 14px' }}>Loan products</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {loanProducts.map(loan => {
              const Icon = loan.icon;
              return (
                <motion.div key={loan.id} whileHover={{ x: 2 }}
                  onClick={() => setSelectedLoan(loan.id === selectedLoan ? null : loan.id)}
                  style={{
                    background: chase.white, border: `1px solid ${selectedLoan === loan.id ? chase.blue : chase.border}`,
                    borderRadius: '10px', padding: '18px 20px',
                    cursor: 'pointer', transition: 'all 0.15s',
                    display: 'flex', alignItems: 'center', gap: '14px',
                  }}>
                  <div style={{
                    width: '44px', height: '44px', borderRadius: '10px',
                    background: `${loan.color}10`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={22} color={loan.color} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: chase.text }}>{loan.name}</div>
                    <div style={{ fontSize: '12px', color: chase.textMuted }}>{loan.desc}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '12px', fontWeight: '700', color: loan.color }}>{loan.rates}</div>
                  </div>
                  <ChevronRight size={16} color={chase.textMuted} />
                </motion.div>
              );
            })}
          </div>

          {selectedLoan && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              style={{
                background: chase.lightBlue, border: `1px solid #bfdbfe`, borderRadius: '10px',
                padding: '18px 20px', marginTop: '12px',
              }}>
              <h4 style={{ fontSize: '14px', fontWeight: '700', color: chase.darkBlue, margin: '0 0 10px' }}>
                Ready to apply?
              </h4>
              <p style={{ fontSize: '13px', color: chase.darkBlue, margin: '0 0 14px', opacity: 0.8 }}>
                Get pre-qualified in minutes with no impact on your credit score.
              </p>
              <button style={{
                padding: '10px 20px', borderRadius: '8px', border: 'none',
                background: chase.blue, color: '#fff', fontSize: '13px', fontWeight: '600',
                cursor: 'pointer', fontFamily: 'inherit',
              }}>
                Check my rate
              </button>
            </motion.div>
          )}
        </div>

        {/* LOAN CALCULATOR */}
        <div style={{
          background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px', padding: '24px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <Calculator size={20} color={chase.blue} />
            <h3 style={{ fontSize: '16px', fontWeight: '700', color: chase.text, margin: 0 }}>Payment calculator</h3>
          </div>

          <div style={{ marginBottom: '18px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: chase.text, display: 'block', marginBottom: '6px' }}>
              Loan amount
            </label>
            <div style={{ position: 'relative' }}>
              <DollarSign size={16} color={chase.textMuted} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              <input type="number" placeholder="250,000" value={calcAmount} onChange={e => setCalcAmount(e.target.value)}
                style={{
                  width: '100%', padding: '12px 12px 12px 34px', borderRadius: '8px',
                  border: `1px solid ${chase.border}`, fontSize: '14px', color: chase.text,
                  fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box',
                }}
                onFocus={e => e.currentTarget.style.borderColor = chase.blue}
                onBlur={e => e.currentTarget.style.borderColor = chase.border}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '18px' }}>
            <div>
              <label style={{ fontSize: '13px', fontWeight: '600', color: chase.text, display: 'block', marginBottom: '6px' }}>
                Term (years)
              </label>
              <select value={calcTerm} onChange={e => setCalcTerm(e.target.value)}
                style={{
                  width: '100%', padding: '12px', borderRadius: '8px', border: `1px solid ${chase.border}`,
                  fontSize: '14px', color: chase.text, fontFamily: 'inherit', outline: 'none', background: chase.white,
                }}>
                {[5, 10, 15, 20, 25, 30].map(y => <option key={y} value={y}>{y} years</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: '13px', fontWeight: '600', color: chase.text, display: 'block', marginBottom: '6px' }}>
                Interest rate (%)
              </label>
              <input type="number" step="0.01" value={calcRate} onChange={e => setCalcRate(e.target.value)}
                style={{
                  width: '100%', padding: '12px', borderRadius: '8px', border: `1px solid ${chase.border}`,
                  fontSize: '14px', color: chase.text, fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box',
                }}
                onFocus={e => e.currentTarget.style.borderColor = chase.blue}
                onBlur={e => e.currentTarget.style.borderColor = chase.border}
              />
            </div>
          </div>

          <div style={{
            background: chase.bg, borderRadius: '10px', padding: '20px', textAlign: 'center',
            border: `1px solid ${chase.borderLight}`,
          }}>
            <div style={{ fontSize: '12px', color: chase.textMuted, marginBottom: '6px' }}>Estimated monthly payment</div>
            <div style={{ fontSize: '32px', fontWeight: '800', color: chase.blue, letterSpacing: '-1px' }}>
              ${monthlyPayment() > 0 ? monthlyPayment().toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00'}
            </div>
            <div style={{ fontSize: '11px', color: chase.textMuted, marginTop: '4px' }}>
              Principal & interest only. Taxes and insurance not included.
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default Loans;