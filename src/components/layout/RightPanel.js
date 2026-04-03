import React from 'react';
import {
  TrendingUp, Clock, DollarSign, RefreshCw,
  Shield, MessageCircle, Phone, CheckCircle,
  Zap, ArrowUpRight, ArrowDownLeft
} from 'lucide-react';

function RightPanel({ user, onNavigate }) {
  const transactions = [
    { type: 'Debit', desc: 'Wire Transfer', amount: 1000, isDebit: true, date: 'Jul 4' },
    { type: 'Credit', desc: 'Deposit Received', amount: 300700, isDebit: false, date: 'Jul 3' },
    { type: 'Debit', desc: 'Wire Transfer', amount: 1000, isDebit: true, date: 'Jul 3' },
    { type: 'Credit', desc: 'Zelle Received', amount: 500, isDebit: false, date: 'Jul 2' },
  ];

  return (
    <div className="right-panel">

      {/* Account Overview */}
      <div style={{
        background: 'linear-gradient(135deg, #001f5e, #003087)',
        borderRadius: '12px',
        padding: '18px',
        color: 'white'
      }}>
        <div style={{ fontSize: '11px', opacity: 0.7, marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '1px' }}>
          Total Balance
        </div>
        <div style={{ fontSize: '26px', fontWeight: '800', marginBottom: '2px' }}>
          ${(user?.balance || 280655).toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </div>
        <div style={{ fontSize: '11px', opacity: 0.6 }}>
          Primary Checking Account
        </div>
        <div style={{
          display: 'flex', gap: '8px', marginTop: '14px'
        }}>
          <button
            onClick={() => onNavigate('/local-transfer')}
            style={{
              flex: 1, padding: '8px',
              background: 'rgba(255,255,255,0.15)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '8px', color: 'white',
              fontSize: '12px', fontWeight: '600',
              cursor: 'pointer', fontFamily: 'Inter, sans-serif'
            }}
          >
            Send
          </button>
          <button
            onClick={() => onNavigate('/deposit')}
            style={{
              flex: 1, padding: '8px',
              background: 'rgba(255,255,255,0.9)',
              border: 'none',
              borderRadius: '8px', color: '#003087',
              fontSize: '12px', fontWeight: '700',
              cursor: 'pointer', fontFamily: 'Inter, sans-serif'
            }}
          >
            Add Money
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginBottom: '14px'
        }}>
          <div style={{ fontSize: '14px', fontWeight: '700', color: '#1a202c' }}>
            Recent Activity
          </div>
          <button
            onClick={() => onNavigate('/transactions')}
            style={{
              fontSize: '12px', color: '#0066cc', fontWeight: '600',
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: 'Inter, sans-serif'
            }}
          >
            View All
          </button>
        </div>

        {transactions.map((t, i) => (
          <div
            key={i}
            style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              padding: '10px 0',
              borderBottom: i < transactions.length - 1 ? '1px solid #f1f5f9' : 'none'
            }}
          >
            <div style={{
              width: '34px', height: '34px', minWidth: '34px',
              borderRadius: '50%',
              background: t.isDebit ? '#fef2f2' : '#f0fdf4',
              border: `1px solid ${t.isDebit ? '#fecaca' : '#bbf7d0'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              {t.isDebit
                ? <ArrowUpRight size={15} color="#dc2626" />
                : <ArrowDownLeft size={15} color="#00a651" />
              }
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '13px', fontWeight: '600', color: '#1a202c' }}>
                {t.desc}
              </div>
              <div style={{ fontSize: '11px', color: '#94a3b8' }}>{t.date}</div>
            </div>
            <div style={{
              fontSize: '13px', fontWeight: '700',
              color: t.isDebit ? '#dc2626' : '#00a651'
            }}>
              {t.isDebit ? '-' : '+'}${t.amount.toLocaleString()}
            </div>
          </div>
        ))}
      </div>

      {/* Account Stats */}
      <div style={{
        background: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        padding: '16px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.06)'
      }}>
        <div style={{ fontSize: '13px', fontWeight: '700', color: '#1a202c', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <TrendingUp size={14} color="#003087" /> Account Statistics
        </div>

        {[
          { icon: Clock, label: 'TRANSACTION LIMIT', amount: '$500,000.00', sub: 'Daily limit', dot: '#0066cc', iconBg: '#eff6ff', iconColor: '#0066cc' },
          { icon: RefreshCw, label: 'PENDING', amount: '$2,000.00', sub: 'Awaiting processing', dot: '#f59e0b', iconBg: '#fffbeb', iconColor: '#f59e0b' },
          { icon: DollarSign, label: 'TOTAL VOLUME', amount: `$${(user?.totalVolume || 300700).toLocaleString()}.00`, sub: 'All-time', dot: '#00a651', iconBg: '#f0fdf4', iconColor: '#00a651' },
        ].map((item, i, arr) => {
          const Icon = item.icon;
          return (
            <div key={item.label} style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              padding: '10px 0',
              borderBottom: i < arr.length - 1 ? '1px solid #f1f5f9' : 'none'
            }}>
              <div style={{
                width: '36px', height: '36px', minWidth: '36px',
                background: item.iconBg, borderRadius: '8px',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <Icon size={16} color={item.iconColor} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '10px', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  {item.label}
                </div>
                <div style={{ fontSize: '15px', fontWeight: '700', color: '#1a202c' }}>{item.amount}</div>
                <div style={{ fontSize: '11px', color: '#94a3b8' }}>{item.sub}</div>
              </div>
              <div style={{
                width: '7px', height: '7px', borderRadius: '50%',
                background: item.dot
              }} />
            </div>
          );
        })}

        <div style={{
          display: 'flex', alignItems: 'center', gap: '5px',
          marginTop: '10px', fontSize: '11px', color: '#0066cc', justifyContent: 'center'
        }}>
          <RefreshCw size={11} />
          Updated in real-time
        </div>
      </div>

      {/* Support */}
      <div style={{
        background: '#eff6ff',
        border: '1px solid #bfdbfe',
        borderRadius: '12px',
        padding: '16px',
        textAlign: 'center'
      }}>
        <div style={{
          width: '44px', height: '44px',
          background: '#003087', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 10px', position: 'relative'
        }}>
          <Shield size={20} color="white" />
          <div style={{
            width: '10px', height: '10px',
            background: '#00a651', borderRadius: '50%',
            position: 'absolute', top: '2px', right: '2px',
            border: '2px solid #eff6ff'
          }} />
        </div>
        <div style={{ fontSize: '14px', fontWeight: '700', color: '#1a202c', marginBottom: '3px' }}>
          Need Help?
        </div>
        <div style={{ fontSize: '12px', color: '#4a5568', marginBottom: '3px' }}>
          24/7 customer support
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', fontSize: '11px', color: '#00a651', marginBottom: '12px' }}>
          <div style={{ width: '6px', height: '6px', background: '#00a651', borderRadius: '50%' }} />
          Online Now
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginBottom: '10px' }}>
          {[
            { icon: Zap, label: 'Live Chat', sub: '< 2 min wait' },
            { icon: CheckCircle, label: 'Secure', sub: 'Encrypted' },
          ].map(opt => {
            const Icon = opt.icon;
            return (
              <div key={opt.label} style={{
                background: '#fff', border: '1px solid #bfdbfe',
                borderRadius: '8px', padding: '8px',
                textAlign: 'left'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', fontWeight: '600', color: '#1a202c' }}>
                  <Icon size={11} color="#0066cc" /> {opt.label}
                </div>
                <div style={{ fontSize: '10px', color: '#94a3b8', marginTop: '1px' }}>{opt.sub}</div>
              </div>
            );
          })}
        </div>
        <button style={{
          width: '100%', padding: '9px',
          background: '#003087', border: 'none',
          borderRadius: '8px', color: 'white',
          fontSize: '13px', fontWeight: '600',
          cursor: 'pointer', fontFamily: 'Inter, sans-serif',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
        }}>
          <MessageCircle size={14} /> Start Live Chat
        </button>
        <div style={{
          fontSize: '11px', color: '#64748b', marginTop: '8px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px'
        }}>
          <Phone size={10} /> 1-800-935-9935
        </div>
      </div>
    </div>
  );
}

export default RightPanel;