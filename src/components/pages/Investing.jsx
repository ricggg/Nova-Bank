import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp, TrendingDown, ChevronRight, ArrowUpRight, Info, PieChart,
  BarChart3, DollarSign, Plus
} from 'lucide-react';

const chase = {
  blue: '#0060f0', darkBlue: '#003087', white: '#ffffff', bg: '#f5f6f8',
  text: '#1a1a2e', textSecondary: '#5a6577', textMuted: '#8d97a5',
  border: '#e3e7ed', borderLight: '#eef1f5', green: '#008738',
  greenLight: '#eaf7ef', red: '#cf1322', redLight: '#fff1f0',
  orange: '#d4760a', orangeLight: '#fff8ed', purple: '#6b4fbb',
  purpleLight: '#f0eeff', lightBlue: '#e9f2ff',
};

const portfolio = [
  { symbol: 'VTI', name: 'Vanguard Total Stock Market ETF', shares: 45, price: 256.80, change: 1.23, value: 11556.00 },
  { symbol: 'VXUS', name: 'Vanguard International Stock ETF', shares: 80, price: 58.42, change: -0.54, value: 4673.60 },
  { symbol: 'BND', name: 'Vanguard Total Bond Market ETF', shares: 120, price: 72.15, change: 0.12, value: 8658.00 },
  { symbol: 'VNQ', name: 'Vanguard Real Estate ETF', shares: 30, price: 82.90, change: -1.05, value: 2487.00 },
  { symbol: 'VOO', name: 'Vanguard S&P 500 ETF', shares: 25, price: 485.20, change: 0.89, value: 12130.00 },
  { symbol: 'SCHD', name: 'Schwab US Dividend Equity ETF', shares: 60, price: 78.35, change: 0.34, value: 4701.00 },
];

const watchlist = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 189.46, change: 1.25 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 415.32, change: 0.92 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 875.40, change: 2.59 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 174.90, change: 0.55 },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 182.75, change: 0.88 },
];

function Investing({ user }) {
  const [tab, setTab] = useState('portfolio');

  const totalValue = portfolio.reduce((s, p) => s + p.value, 0);
  const totalChange = portfolio.reduce((s, p) => s + (p.change / 100) * p.value, 0);
  const totalChangePct = (totalChange / totalValue) * 100;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      style={{ fontFamily: "'Inter', -apple-system, sans-serif" }}>

      {/* HEADER */}
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', color: chase.text, margin: 0 }}>
          Investing
        </h1>
        <p style={{ fontSize: '13px', color: chase.textMuted, margin: '4px 0 0' }}>
          Manage your investment portfolio
        </p>
      </div>

      {/* PORTFOLIO OVERVIEW CARDS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px', marginBottom: '22px' }}>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: `linear-gradient(135deg, ${chase.darkBlue}, ${chase.blue})`,
            borderRadius: '10px', padding: '22px', color: '#fff',
            boxShadow: '0 4px 20px rgba(0,48,135,0.2)',
          }}
        >
          <div style={{
            fontSize: '12px', opacity: 0.6, marginBottom: '6px',
            display: 'flex', alignItems: 'center', gap: '6px',
          }}>
            <PieChart size={13} /> Total portfolio value
          </div>
          <div style={{ fontSize: '30px', fontWeight: '800', letterSpacing: '-1px' }}>
            ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <div style={{
            fontSize: '13px', marginTop: '10px', display: 'flex', alignItems: 'center', gap: '5px',
            color: totalChange >= 0 ? '#86efac' : '#fca5a5',
          }}>
            {totalChange >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {totalChange >= 0 ? '+' : ''}{totalChangePct.toFixed(2)}% ({totalChange >= 0 ? '+' : ''}${Math.abs(totalChange).toFixed(2)}) today
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          style={{
            background: chase.white, border: `1px solid ${chase.border}`,
            borderRadius: '10px', padding: '22px',
          }}
        >
          <div style={{
            fontSize: '12px', color: chase.textMuted, marginBottom: '6px',
            display: 'flex', alignItems: 'center', gap: '6px',
          }}>
            {totalChange >= 0 ? <TrendingUp size={13} color={chase.green} /> : <TrendingDown size={13} color={chase.red} />}
            Today's gain/loss
          </div>
          <div style={{
            fontSize: '26px', fontWeight: '700',
            color: totalChange >= 0 ? chase.green : chase.red,
          }}>
            {totalChange >= 0 ? '+' : ''}${Math.abs(totalChange).toFixed(2)}
          </div>
          <div style={{ fontSize: '12px', color: chase.textMuted, marginTop: '6px' }}>
            {portfolio.filter(p => p.change >= 0).length} of {portfolio.length} holdings up
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{
            background: chase.white, border: `1px solid ${chase.border}`,
            borderRadius: '10px', padding: '22px',
          }}
        >
          <div style={{
            fontSize: '12px', color: chase.textMuted, marginBottom: '6px',
            display: 'flex', alignItems: 'center', gap: '6px',
          }}>
            <DollarSign size={13} color={chase.blue} /> Available to invest
          </div>
          <div style={{ fontSize: '26px', fontWeight: '700', color: chase.text }}>
            $12,450.00
          </div>
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            style={{
              marginTop: '8px', display: 'flex', alignItems: 'center', gap: '5px',
              padding: '6px 14px', borderRadius: '6px',
              background: chase.lightBlue, border: `1px solid #bfdbfe`,
              color: chase.blue, fontSize: '12px', fontWeight: '600',
              cursor: 'pointer', fontFamily: 'inherit',
            }}
          >
            <Plus size={13} /> Add funds
          </motion.button>
        </motion.div>
      </div>

      {/* TABS */}
      <div style={{
        display: 'flex', gap: '2px', marginBottom: '16px',
        background: chase.bg, padding: '3px', borderRadius: '8px', width: 'fit-content',
        border: `1px solid ${chase.borderLight}`,
      }}>
        {['portfolio', 'watchlist', 'activity'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{
              padding: '8px 20px', borderRadius: '6px', border: 'none',
              background: tab === t ? chase.white : 'none',
              color: tab === t ? chase.text : chase.textMuted,
              fontSize: '13px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit',
              boxShadow: tab === t ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
              textTransform: 'capitalize',
              transition: 'all 0.15s',
            }}>
            {t}
          </button>
        ))}
      </div>

      {/* PORTFOLIO TAB */}
      {tab === 'portfolio' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            background: chase.white, border: `1px solid ${chase.border}`,
            borderRadius: '10px', overflow: 'hidden',
          }}
        >
          {/* Table Header */}
          <div style={{
            display: 'grid', gridTemplateColumns: '2fr 0.8fr 1fr 1fr 1fr 100px',
            padding: '12px 22px', background: chase.bg,
            borderBottom: `1px solid ${chase.border}`,
          }}>
            {['Holding', 'Shares', 'Price', 'Change', 'Value', ''].map(h => (
              <div key={h} style={{
                fontSize: '11px', fontWeight: '700', color: chase.textMuted,
                textTransform: 'uppercase', letterSpacing: '0.5px',
                textAlign: h === '' || h === 'Value' || h === 'Change' || h === 'Price' || h === 'Shares' ? 'right' : 'left',
              }}>{h}</div>
            ))}
          </div>

          {/* Table Rows */}
          {portfolio.map((p, i) => {
            const changeColor = p.change >= 0 ? chase.green : chase.red;
            return (
              <motion.div
                key={p.symbol}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                style={{
                  display: 'grid', gridTemplateColumns: '2fr 0.8fr 1fr 1fr 1fr 100px',
                  padding: '16px 22px',
                  borderBottom: `1px solid ${chase.borderLight}`,
                  alignItems: 'center', cursor: 'pointer',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#fafbfd'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      width: '36px', height: '36px', borderRadius: '8px',
                      background: chase.lightBlue,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '11px', fontWeight: '800', color: chase.darkBlue,
                    }}>
                      {p.symbol.slice(0, 2)}
                    </div>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: '700', color: chase.text }}>{p.symbol}</div>
                      <div style={{ fontSize: '11px', color: chase.textMuted }}>{p.name}</div>
                    </div>
                  </div>
                </div>
                <div style={{ fontSize: '14px', color: chase.text, textAlign: 'right', fontWeight: '500' }}>
                  {p.shares}
                </div>
                <div style={{ fontSize: '14px', fontWeight: '600', color: chase.text, textAlign: 'right' }}>
                  ${p.price.toFixed(2)}
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', gap: '3px',
                    padding: '3px 8px', borderRadius: '5px',
                    background: p.change >= 0 ? chase.greenLight : chase.redLight,
                    fontSize: '12px', fontWeight: '700', color: changeColor,
                  }}>
                    {p.change >= 0 ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                    {p.change >= 0 ? '+' : ''}{p.change.toFixed(2)}%
                  </span>
                </div>
                <div style={{ fontSize: '14px', fontWeight: '700', color: chase.text, textAlign: 'right' }}>
                  ${p.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>
                <div style={{ textAlign: 'right' }}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      padding: '6px 14px', borderRadius: '6px',
                      border: `1px solid ${chase.border}`,
                      background: chase.white, color: chase.blue,
                      fontSize: '11px', fontWeight: '600',
                      cursor: 'pointer', fontFamily: 'inherit',
                    }}
                  >
                    Trade
                  </motion.button>
                </div>
              </motion.div>
            );
          })}

          {/* Total Row */}
          <div style={{
            display: 'grid', gridTemplateColumns: '2fr 0.8fr 1fr 1fr 1fr 100px',
            padding: '16px 22px', background: chase.bg,
            borderTop: `2px solid ${chase.border}`,
          }}>
            <div style={{ fontSize: '14px', fontWeight: '700', color: chase.text }}>Total</div>
            <div />
            <div />
            <div style={{
              fontSize: '13px', fontWeight: '700', textAlign: 'right',
              color: totalChange >= 0 ? chase.green : chase.red,
            }}>
              {totalChange >= 0 ? '+' : ''}{totalChangePct.toFixed(2)}%
            </div>
            <div style={{ fontSize: '14px', fontWeight: '800', color: chase.text, textAlign: 'right' }}>
              ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
            <div />
          </div>
        </motion.div>
      )}

      {/* WATCHLIST TAB */}
      {tab === 'watchlist' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            background: chase.white, border: `1px solid ${chase.border}`,
            borderRadius: '10px', overflow: 'hidden',
          }}
        >
          <div style={{
            display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 100px',
            padding: '12px 22px', background: chase.bg,
            borderBottom: `1px solid ${chase.border}`,
          }}>
            {['Symbol', 'Price', 'Change', ''].map(h => (
              <div key={h} style={{
                fontSize: '11px', fontWeight: '700', color: chase.textMuted,
                textTransform: 'uppercase', letterSpacing: '0.5px',
                textAlign: h !== 'Symbol' ? 'right' : 'left',
              }}>{h}</div>
            ))}
          </div>

          {watchlist.map((w, i) => (
            <motion.div
              key={w.symbol}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.04 }}
              style={{
                display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 100px',
                padding: '14px 22px', borderBottom: `1px solid ${chase.borderLight}`,
                alignItems: 'center', cursor: 'pointer', transition: 'background 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#fafbfd'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div>
                <div style={{ fontSize: '14px', fontWeight: '700', color: chase.text }}>{w.symbol}</div>
                <div style={{ fontSize: '12px', color: chase.textMuted }}>{w.name}</div>
              </div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: chase.text, textAlign: 'right' }}>
                ${w.price.toFixed(2)}
              </div>
              <div style={{
                fontSize: '13px', fontWeight: '600', textAlign: 'right',
                color: w.change >= 0 ? chase.green : chase.red,
              }}>
                {w.change >= 0 ? '+' : ''}{w.change.toFixed(2)}%
              </div>
              <div style={{ textAlign: 'right' }}>
                <button style={{
                  padding: '6px 14px', borderRadius: '6px',
                  border: `1px solid ${chase.border}`,
                  background: chase.white, color: chase.blue,
                  fontSize: '11px', fontWeight: '600',
                  cursor: 'pointer', fontFamily: 'inherit',
                }}>Buy</button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* ACTIVITY TAB */}
      {tab === 'activity' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            background: chase.white, border: `1px solid ${chase.border}`,
            borderRadius: '10px', overflow: 'hidden',
          }}
        >
          {[
            { action: 'Bought', symbol: 'VTI', shares: 10, price: 254.20, date: 'Dec 20, 2024', total: 2542.00 },
            { action: 'Dividend', symbol: 'SCHD', shares: null, price: null, date: 'Dec 15, 2024', total: 45.60 },
            { action: 'Sold', symbol: 'VNQ', shares: 5, price: 84.10, date: 'Dec 10, 2024', total: 420.50 },
            { action: 'Bought', symbol: 'VOO', shares: 5, price: 480.50, date: 'Dec 5, 2024', total: 2402.50 },
            { action: 'Dividend', symbol: 'VTI', shares: null, price: null, date: 'Dec 1, 2024', total: 32.15 },
          ].map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.04 }}
              style={{
                display: 'flex', alignItems: 'center', gap: '14px',
                padding: '16px 22px', borderBottom: `1px solid ${chase.borderLight}`,
              }}
            >
              <div style={{
                width: '38px', height: '38px', borderRadius: '50%',
                background: a.action === 'Bought' ? chase.greenLight : a.action === 'Sold' ? chase.redLight : chase.lightBlue,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {a.action === 'Bought' && <ArrowUpRight size={16} color={chase.green} />}
                {a.action === 'Sold' && <TrendingDown size={16} color={chase.red} />}
                {a.action === 'Dividend' && <DollarSign size={16} color={chase.blue} />}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '14px', fontWeight: '600', color: chase.text }}>
                  {a.action} {a.symbol}
                  {a.shares && <span style={{ color: chase.textMuted, fontWeight: '400' }}> · {a.shares} shares</span>}
                </div>
                <div style={{ fontSize: '12px', color: chase.textMuted, marginTop: '2px' }}>{a.date}</div>
              </div>
              <div style={{
                fontSize: '14px', fontWeight: '700',
                color: a.action === 'Sold' || a.action === 'Dividend' ? chase.green : chase.text,
              }}>
                {a.action === 'Sold' || a.action === 'Dividend' ? '+' : '-'}${a.total.toFixed(2)}
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* DISCLAIMER */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        style={{
          marginTop: '20px', padding: '14px 18px',
          background: chase.bg, borderRadius: '8px',
          border: `1px solid ${chase.borderLight}`,
          display: 'flex', alignItems: 'flex-start', gap: '10px',
        }}
      >
        <Info size={15} color={chase.textMuted} style={{ flexShrink: 0, marginTop: '1px' }} />
        <div style={{ fontSize: '11px', color: chase.textMuted, lineHeight: 1.5 }}>
          Investing involves risk including possible loss of principal. Past performance does not guarantee future results.
          Nova Bank Investing is a division of Nova Bank, N.A. Member FDIC. Securities products are not bank deposits,
          not FDIC insured, and may lose value.
        </div>
      </motion.div>
    </motion.div>
  );
}

export default Investing;