import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, ChevronDown, Eye, Calendar, Landmark } from 'lucide-react';

const chase = {
  blue: '#0060f0', darkBlue: '#003087', white: '#ffffff', bg: '#f5f6f8',
  text: '#1a1a2e', textSecondary: '#5a6577', textMuted: '#8d97a5',
  border: '#e3e7ed', borderLight: '#eef1f5', green: '#008738',
  greenLight: '#eaf7ef', red: '#cf1322', redLight: '#fff1f0',
  orange: '#d4760a', orangeLight: '#fff8ed', purple: '#6b4fbb',
  purpleLight: '#f0eeff', lightBlue: '#e9f2ff',
};

const statementsData = [
  { id: 1, period: 'December 2024', date: 'Jan 1, 2025', balance: 280655.00, deposits: 7950.00, withdrawals: 2450.75 },
  { id: 2, period: 'November 2024', date: 'Dec 1, 2024', balance: 275155.75, deposits: 5200.00, withdrawals: 3180.25 },
  { id: 3, period: 'October 2024', date: 'Nov 1, 2024', balance: 273136.00, deposits: 5200.00, withdrawals: 2890.00 },
  { id: 4, period: 'September 2024', date: 'Oct 1, 2024', balance: 270826.00, deposits: 5200.00, withdrawals: 4100.50 },
  { id: 5, period: 'August 2024', date: 'Sep 1, 2024', balance: 269726.50, deposits: 5200.00, withdrawals: 2740.00 },
  { id: 6, period: 'July 2024', date: 'Aug 1, 2024', balance: 267266.50, deposits: 7700.00, withdrawals: 3520.80 },
];

function Statements({ user }) {
  const [selectedAccount, setSelectedAccount] = useState('checking');

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      style={{ fontFamily: "'Inter', -apple-system, sans-serif" }}>

      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', color: chase.text, margin: 0 }}>Statements & Documents</h1>
        <p style={{ fontSize: '13px', color: chase.textMuted, margin: '4px 0 0' }}>
          View, download, and manage your account statements
        </p>
      </div>

      {/* ACCOUNT SELECTOR */}
      <div style={{
        background: chase.white, border: `1px solid ${chase.border}`,
        borderRadius: '10px', padding: '16px 22px', marginBottom: '16px',
        display: 'flex', alignItems: 'center', gap: '12px',
      }}>
        <Landmark size={18} color={chase.darkBlue} />
        <select value={selectedAccount} onChange={e => setSelectedAccount(e.target.value)}
          style={{
            padding: '8px 14px', borderRadius: '8px', border: `1px solid ${chase.border}`,
            background: chase.white, fontSize: '14px', fontWeight: '600', color: chase.text,
            cursor: 'pointer', fontFamily: 'inherit', outline: 'none',
          }}>
          <option value="checking">NOVA CHECKING ···{(user?.accountNumber || '7890').slice(-4)}</option>
          <option value="savings">NOVA SAVINGS ···4521</option>
          <option value="credit">NOVA SAPPHIRE ···8832</option>
        </select>
      </div>

      {/* STATEMENTS TABLE */}
      <div style={{
        background: chase.white, border: `1px solid ${chase.border}`,
        borderRadius: '10px', overflow: 'hidden',
      }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr 120px',
          padding: '12px 22px', background: chase.bg, borderBottom: `1px solid ${chase.border}`,
        }}>
          {['Statement Period', 'Ending Balance', 'Deposits', 'Withdrawals', 'Actions'].map(h => (
            <div key={h} style={{
              fontSize: '11px', fontWeight: '700', color: chase.textMuted,
              textTransform: 'uppercase', letterSpacing: '0.5px',
              textAlign: h === 'Actions' ? 'center' : 'left',
            }}>{h}</div>
          ))}
        </div>

        {statementsData.map((s, i) => (
          <motion.div key={s.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: i * 0.04 }}
            style={{
              display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr 120px',
              padding: '16px 22px', borderBottom: `1px solid ${chase.borderLight}`,
              alignItems: 'center', cursor: 'pointer', transition: 'background 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#fafbfd'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '8px', background: chase.lightBlue,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <FileText size={16} color={chase.darkBlue} />
              </div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: '600', color: chase.text }}>{s.period}</div>
                <div style={{ fontSize: '11px', color: chase.textMuted }}>Available {s.date}</div>
              </div>
            </div>
            <div style={{ fontSize: '14px', fontWeight: '600', color: chase.text }}>
              ${s.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
            <div style={{ fontSize: '14px', color: chase.green }}>
              +${s.deposits.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
            <div style={{ fontSize: '14px', color: chase.text }}>
              -${s.withdrawals.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
              <button style={{
                padding: '6px 12px', borderRadius: '6px', border: `1px solid ${chase.border}`,
                background: chase.white, color: chase.blue, fontSize: '12px', fontWeight: '600',
                cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: '4px',
              }}>
                <Download size={12} /> PDF
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default Statements;