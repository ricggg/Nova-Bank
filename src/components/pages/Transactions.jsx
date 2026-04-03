import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search, Download, ChevronLeft, ChevronRight,
  ArrowUpRight, ArrowDownLeft, X
} from 'lucide-react';

const chase = {
  blue: '#0060f0', darkBlue: '#003087', white: '#ffffff', bg: '#f5f6f8',
  text: '#1a1a2e', textSecondary: '#5a6577', textMuted: '#8d97a5',
  border: '#e3e7ed', borderLight: '#eef1f5', green: '#008738',
  greenLight: '#eaf7ef', red: '#cf1322', redLight: '#fff1f0',
  orange: '#d4760a', orangeLight: '#fff8ed', purple: '#6b4fbb',
  purpleLight: '#f0eeff', lightBlue: '#e9f2ff',
};
const allTransactions = [
  { id: 1, description: 'Direct Deposit - Payroll', amount: 5200.00, date: '2025-01-03', category: 'Income', status: 'completed', account: 'Checking' },
  { id: 2, description: 'Amazon.com', amount: -142.99, date: '2025-01-02', category: 'Shopping', status: 'completed', account: 'Checking' },
  { id: 3, description: 'Whole Foods Market', amount: -87.34, date: '2025-01-01', category: 'Groceries', status: 'completed', account: 'Checking' },
  { id: 4, description: 'Transfer to Savings', amount: -1000.00, date: '2024-12-31', category: 'Transfer', status: 'completed', account: 'Checking' },
  { id: 5, description: 'Netflix Subscription', amount: -15.99, date: '2024-12-30', category: 'Entertainment', status: 'completed', account: 'Credit Card' },
  { id: 6, description: 'Uber Trip', amount: -24.50, date: '2024-12-29', category: 'Transport', status: 'pending', account: 'Checking' },
  { id: 7, description: 'Zelle from John D.', amount: 250.00, date: '2024-12-28', category: 'Transfer', status: 'completed', account: 'Checking' },
  { id: 8, description: 'Electric Bill - ConEd', amount: -145.00, date: '2024-12-27', category: 'Utilities', status: 'completed', account: 'Checking' },
  { id: 9, description: 'Starbucks', amount: -6.45, date: '2024-12-27', category: 'Food & Drink', status: 'completed', account: 'Credit Card' },
  { id: 10, description: 'Refund - Best Buy', amount: 89.99, date: '2024-12-26', category: 'Refund', status: 'completed', account: 'Credit Card' },
  { id: 11, description: 'Gym Membership', amount: -49.99, date: '2024-12-25', category: 'Health', status: 'completed', account: 'Checking' },
  { id: 12, description: 'Apple Store', amount: -299.00, date: '2024-12-24', category: 'Shopping', status: 'completed', account: 'Credit Card' },
  { id: 13, description: 'Salary Bonus', amount: 2500.00, date: '2024-12-23', category: 'Income', status: 'completed', account: 'Checking' },
  { id: 14, description: 'Gas Station - Shell', amount: -55.42, date: '2024-12-22', category: 'Transport', status: 'completed', account: 'Checking' },
  { id: 15, description: 'Target', amount: -67.88, date: '2024-12-21', category: 'Shopping', status: 'completed', account: 'Credit Card' },
];

function Transactions({ user }) {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterAccount, setFilterAccount] = useState('all');
  const [page, setPage] = useState(1);
  const perPage = 8;

  let filtered = allTransactions.filter(tx => {
    if (search && !tx.description.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterType === 'deposits' && tx.amount < 0) return false;
    if (filterType === 'withdrawals' && tx.amount > 0) return false;
    if (filterType === 'pending' && tx.status !== 'pending') return false;
    if (filterAccount !== 'all' && tx.account !== filterAccount) return false;
    return true;
  });

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);
  const totalDeposits = allTransactions.filter(t => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const totalWithdrawals = allTransactions.filter(t => t.amount < 0).reduce((s, t) => s + Math.abs(t.amount), 0);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      style={{ fontFamily: "'Inter', -apple-system, sans-serif" }}>

      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', color: chase.text, margin: 0 }}>Transaction History</h1>
        <p style={{ fontSize: '13px', color: chase.textMuted, margin: '4px 0 0' }}>
          View and manage all your account transactions
        </p>
      </div>

      {/* SUMMARY CARDS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px', marginBottom: '22px' }}>
        {[
          { label: 'Total Deposits', value: totalDeposits, color: chase.green, bg: chase.greenLight },
          { label: 'Total Withdrawals', value: totalWithdrawals, color: chase.red, bg: chase.redLight },
          { label: 'Net Change', value: totalDeposits - totalWithdrawals, color: chase.blue, bg: chase.lightBlue },
        ].map((c, i) => (
          <motion.div key={c.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            style={{
              background: chase.white, border: `1px solid ${chase.border}`,
              borderRadius: '10px', padding: '18px 22px',
            }}>
            <div style={{ fontSize: '12px', color: chase.textMuted, marginBottom: '6px' }}>{c.label}</div>
            <div style={{ fontSize: '24px', fontWeight: '700', color: c.color }}>
              ${c.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
          </motion.div>
        ))}
      </div>

      {/* FILTERS */}
      <div style={{
        background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px',
        padding: '16px 22px', marginBottom: '16px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            background: chase.bg, borderRadius: '8px', padding: '0 14px',
            border: `1px solid ${chase.borderLight}`, flex: 1, maxWidth: '320px',
          }}>
            <Search size={16} color={chase.textMuted} />
            <input
              placeholder="Search transactions..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              style={{
                border: 'none', background: 'none', padding: '10px 0',
                fontSize: '13px', color: chase.text, outline: 'none', width: '100%',
                fontFamily: 'inherit',
              }}
            />
            {search && (
              <X size={14} color={chase.textMuted} style={{ cursor: 'pointer' }}
                onClick={() => { setSearch(''); setPage(1); }} />
            )}
          </div>

          <select value={filterType} onChange={e => { setFilterType(e.target.value); setPage(1); }}
            style={{
              padding: '10px 14px', borderRadius: '8px', border: `1px solid ${chase.border}`,
              background: chase.white, fontSize: '13px', color: chase.text, cursor: 'pointer',
              fontFamily: 'inherit', outline: 'none',
            }}>
            <option value="all">All types</option>
            <option value="deposits">Deposits only</option>
            <option value="withdrawals">Withdrawals only</option>
            <option value="pending">Pending</option>
          </select>

          <select value={filterAccount} onChange={e => { setFilterAccount(e.target.value); setPage(1); }}
            style={{
              padding: '10px 14px', borderRadius: '8px', border: `1px solid ${chase.border}`,
              background: chase.white, fontSize: '13px', color: chase.text, cursor: 'pointer',
              fontFamily: 'inherit', outline: 'none',
            }}>
            <option value="all">All accounts</option>
            <option value="Checking">Checking</option>
            <option value="Credit Card">Credit Card</option>
          </select>
        </div>

        <button style={{
          display: 'flex', alignItems: 'center', gap: '6px', padding: '10px 16px',
          background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '8px',
          color: chase.blue, fontSize: '13px', fontWeight: '600', cursor: 'pointer',
          fontFamily: 'inherit',
        }}>
          <Download size={15} /> Export
        </button>
      </div>

      {/* TABLE */}
      <div style={{
        background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px', overflow: 'hidden',
      }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 100px',
          padding: '12px 22px', background: chase.bg, borderBottom: `1px solid ${chase.border}`,
        }}>
          {['Description', 'Date', 'Category', 'Account', 'Amount'].map(h => (
            <div key={h} style={{
              fontSize: '11px', fontWeight: '700', color: chase.textMuted,
              textTransform: 'uppercase', letterSpacing: '0.5px',
              textAlign: h === 'Amount' ? 'right' : 'left',
            }}>{h}</div>
          ))}
        </div>

        {paginated.length === 0 ? (
          <div style={{ padding: '40px', textAlign: 'center', color: chase.textMuted }}>
            No transactions found
          </div>
        ) : (
          paginated.map((tx, i) => (
            <motion.div key={tx.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: i * 0.03 }}
              style={{
                display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 100px',
                padding: '14px 22px', borderBottom: `1px solid ${chase.borderLight}`,
                alignItems: 'center', cursor: 'pointer', transition: 'background 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#fafbfd'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '34px', height: '34px', borderRadius: '50%',
                  background: tx.amount > 0 ? chase.greenLight : chase.bg,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {tx.amount > 0
                    ? <ArrowDownLeft size={14} color={chase.green} />
                    : <ArrowUpRight size={14} color={chase.textSecondary} />}
                </div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '500', color: chase.text, display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {tx.description}
                    {tx.status === 'pending' && (
                      <span style={{
                        fontSize: '9px', fontWeight: '700', color: chase.orange,
                        background: chase.orangeLight, padding: '2px 6px', borderRadius: '4px',
                      }}>PENDING</span>
                    )}
                  </div>
                </div>
              </div>
              <div style={{ fontSize: '13px', color: chase.textSecondary }}>
                {new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </div>
              <div style={{ fontSize: '13px', color: chase.textSecondary }}>{tx.category}</div>
              <div style={{ fontSize: '13px', color: chase.textSecondary }}>{tx.account}</div>
              <div style={{
                fontSize: '13px', fontWeight: '600', textAlign: 'right',
                color: tx.amount > 0 ? chase.green : chase.text,
              }}>
                {tx.amount > 0 ? '+' : '-'}${Math.abs(tx.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </div>
            </motion.div>
          ))
        )}

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div style={{
            padding: '14px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            borderTop: `1px solid ${chase.borderLight}`,
          }}>
            <span style={{ fontSize: '12px', color: chase.textMuted }}>
              Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)} of {filtered.length}
            </span>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button disabled={page === 1} onClick={() => setPage(page - 1)}
                style={{
                  width: '32px', height: '32px', borderRadius: '6px', border: `1px solid ${chase.border}`,
                  background: chase.white, cursor: page === 1 ? 'default' : 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  opacity: page === 1 ? 0.4 : 1,
                }}>
                <ChevronLeft size={14} color={chase.textSecondary} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button key={i} onClick={() => setPage(i + 1)}
                  style={{
                    width: '32px', height: '32px', borderRadius: '6px',
                    border: `1px solid ${page === i + 1 ? chase.blue : chase.border}`,
                    background: page === i + 1 ? chase.blue : chase.white,
                    color: page === i + 1 ? '#fff' : chase.textSecondary,
                    fontSize: '12px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit',
                  }}>
                  {i + 1}
                </button>
              ))}
              <button disabled={page === totalPages} onClick={() => setPage(page + 1)}
                style={{
                  width: '32px', height: '32px', borderRadius: '6px', border: `1px solid ${chase.border}`,
                  background: chase.white, cursor: page === totalPages ? 'default' : 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  opacity: page === totalPages ? 0.4 : 1,
                }}>
                <ChevronRight size={14} color={chase.textSecondary} />
              </button>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default Transactions;