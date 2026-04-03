import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeftRight, Receipt, Smartphone, Send, Eye, EyeOff,
  ChevronRight, Bell, Lock, Landmark, Shield, Settings,
  FileText, HelpCircle, ArrowUpRight, ArrowDownLeft, Clock,
  CheckCircle2, CreditCard, PiggyBank, Plus, TrendingUp
} from 'lucide-react';
import PageLoader from '../ui/PageLoader';
import { useNavigate } from 'react-router-dom';

const chase = {
  blue: '#0060f0', darkBlue: '#003087', white: '#ffffff', bg: '#f5f6f8',
  text: '#1a1a2e', textSecondary: '#5a6577', textMuted: '#8d97a5',
  border: '#e3e7ed', borderLight: '#eef1f5', green: '#008738',
  greenLight: '#eaf7ef', red: '#cf1322', redLight: '#fff1f0',
  orange: '#d4760a', orangeLight: '#fff8ed', purple: '#6b4fbb',
  purpleLight: '#f0eeff', lightBlue: '#e9f2ff',
};

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

function AccountCard({ icon: Icon, type, name, lastFour, balance, showBal, color, onClick, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClick}
      style={{
        background: chase.white, border: `1px solid ${chase.border}`,
        borderRadius: '10px', padding: '22px', cursor: 'pointer',
        transition: 'all 0.2s ease',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,48,135,0.08)';
        e.currentTarget.style.borderColor = chase.blue;
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.borderColor = chase.border;
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '44px', height: '44px', borderRadius: '10px',
            background: color, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon size={22} color={chase.darkBlue} strokeWidth={1.7} />
          </div>
          <div>
            <div style={{ fontSize: '11px', color: chase.textMuted, fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.6px' }}>{type}</div>
            <div style={{ fontSize: '15px', fontWeight: '700', color: chase.text, marginTop: '1px' }}>{name}</div>
          </div>
        </div>
        <div style={{
          fontSize: '12px', color: chase.textMuted, background: chase.bg,
          padding: '4px 10px', borderRadius: '6px',
          fontFamily: "'SF Mono', 'Courier New', monospace",
        }}>···{lastFour}</div>
      </div>
      <div>
        <div style={{ fontSize: '12px', color: chase.textMuted, marginBottom: '4px' }}>Available balance</div>
        <div style={{ fontSize: '30px', fontWeight: '700', color: chase.text, letterSpacing: '-1px' }}>
          {showBal ? `$${balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '••••••'}
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: chase.blue, fontWeight: '600', marginTop: '16px' }}>
        See activity & details <ChevronRight size={15} />
      </div>
    </motion.div>
  );
}

function TransactionRow({ tx, index }) {
  const isCredit = tx.amount > 0;
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.25 + index * 0.04, duration: 0.3 }}
      style={{
        display: 'flex', alignItems: 'center', padding: '14px 0',
        borderBottom: `1px solid ${chase.borderLight}`, cursor: 'pointer', transition: 'background 0.15s',
      }}
      onMouseEnter={e => e.currentTarget.style.background = '#fafbfd'}
      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
    >
      <div style={{
        width: '38px', height: '38px', borderRadius: '50%',
        background: isCredit ? chase.greenLight : chase.bg,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginRight: '14px', flexShrink: 0,
      }}>
        {isCredit ? <ArrowDownLeft size={16} color={chase.green} strokeWidth={2} /> : <ArrowUpRight size={16} color={chase.textSecondary} strokeWidth={2} />}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: '14px', fontWeight: '500', color: chase.text,
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          display: 'flex', alignItems: 'center', gap: '8px',
        }}>
          {tx.description}
          {tx.pending && (
            <span style={{ fontSize: '10px', fontWeight: '700', color: chase.orange, background: chase.orangeLight, padding: '2px 7px', borderRadius: '4px' }}>PENDING</span>
          )}
        </div>
        <div style={{ fontSize: '12px', color: chase.textMuted, marginTop: '3px' }}>{tx.date}{tx.category ? ` · ${tx.category}` : ''}</div>
      </div>
      <div style={{ fontSize: '14px', fontWeight: '600', color: isCredit ? chase.green : chase.text, textAlign: 'right', flexShrink: 0, marginLeft: '16px' }}>
        {isCredit ? '+' : '-'}${Math.abs(tx.amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </div>
    </motion.div>
  );
}

function Dashboard({ user }) {
  const [showBalance, setShowBalance] = useState(true);
  const [pageLoading, setPageLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => setPageLoading(false), 1000);
    return () => clearTimeout(t);
  }, []);

  if (pageLoading) return <PageLoader isLoading={true} />;

  const accounts = [
    { id: 'checking', icon: Landmark, type: 'Total Checking', name: 'NOVA CHECKING', lastFour: (user?.accountNumber || '7890').slice(-4), balance: user?.balance || 280655.00, color: chase.lightBlue },
    { id: 'savings', icon: PiggyBank, type: 'Nova Savings', name: 'NOVA SAVINGS', lastFour: '4521', balance: 45200.00, color: chase.greenLight },
    { id: 'credit', icon: CreditCard, type: 'Credit Card', name: 'NOVA SAPPHIRE', lastFour: '8832', balance: 3247.89, color: chase.purpleLight },
  ];

  const transactions = [
    { id: 1, description: 'Direct Deposit - Payroll', amount: 5200.00, date: 'Jan 3, 2025', category: 'Income', pending: false },
    { id: 2, description: 'Amazon.com', amount: -142.99, date: 'Jan 2, 2025', category: 'Shopping', pending: false },
    { id: 3, description: 'Whole Foods Market', amount: -87.34, date: 'Jan 1, 2025', category: 'Groceries', pending: false },
    { id: 4, description: 'Transfer to Savings', amount: -1000.00, date: 'Dec 31, 2024', category: 'Transfer', pending: false },
    { id: 5, description: 'Netflix Subscription', amount: -15.99, date: 'Dec 30, 2024', category: 'Entertainment', pending: false },
    { id: 6, description: 'Uber Trip', amount: -24.50, date: 'Dec 29, 2024', category: 'Transport', pending: true },
    { id: 7, description: 'Zelle from John D.', amount: 250.00, date: 'Dec 28, 2024', category: 'Transfer', pending: false },
  ];

  const quickActions = [
    { label: 'Pay & transfer', icon: Send, path: '/local-transfer' },
    { label: 'Deposit checks', icon: Smartphone, path: '/deposit' },
    { label: 'Wire transfer', icon: ArrowLeftRight, path: '/international' },
    { label: 'Pay bills', icon: Receipt, path: '/send-money' },
    { label: 'Account services', icon: Settings, path: '/settings' },
  ];

  const totalBalance = accounts.reduce((s, a) => s + a.balance, 0);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}
      style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '28px' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: '700', color: chase.text, margin: 0 }}>{getGreeting()}, {user?.name?.split(' ')[0] || 'User'}</h1>
          <p style={{ fontSize: '13px', color: chase.textMuted, margin: '6px 0 0', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Clock size={13} /> Last sign-in: Today at {new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={() => setShowBalance(!showBalance)}
            style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '9px 16px', borderRadius: '8px', background: chase.white, border: `1px solid ${chase.border}`, color: chase.textSecondary, fontSize: '13px', fontWeight: '500', cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = chase.blue; e.currentTarget.style.color = chase.blue; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = chase.border; e.currentTarget.style.color = chase.textSecondary; }}
          >
            {showBalance ? <EyeOff size={15} /> : <Eye size={15} />}
            {showBalance ? 'Hide balances' : 'Show balances'}
          </button>
          <button onClick={() => navigate('/settings')}
            style={{ width: '40px', height: '40px', borderRadius: '8px', background: chase.white, border: `1px solid ${chase.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', position: 'relative', transition: 'all 0.15s' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = chase.blue}
            onMouseLeave={e => e.currentTarget.style.borderColor = chase.border}
          >
            <Bell size={17} color={chase.textSecondary} />
            <div style={{ position: 'absolute', top: '8px', right: '8px', width: '7px', height: '7px', background: chase.red, borderRadius: '50%', border: '2px solid #fff' }} />
          </button>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
        style={{ background: `linear-gradient(135deg, ${chase.darkBlue} 0%, ${chase.blue} 100%)`, borderRadius: '12px', padding: '24px 28px', marginBottom: '22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 4px 24px rgba(0,48,135,0.15)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', fontWeight: '500', marginBottom: '6px', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Total Balance Across All Accounts</div>
          <div style={{ fontSize: '36px', fontWeight: '800', color: '#fff', letterSpacing: '-1px' }}>
            {showBalance ? `$${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '••••••••'}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px', position: 'relative', zIndex: 1 }}>
          <motion.button whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }} onClick={() => navigate('/local-transfer')}
            style={{ display: 'flex', alignItems: 'center', gap: '7px', padding: '11px 20px', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px', color: '#fff', fontSize: '13px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit', backdropFilter: 'blur(10px)' }}>
            <Send size={15} /> Transfer
          </motion.button>
          <motion.button whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }} onClick={() => navigate('/deposit')}
            style={{ display: 'flex', alignItems: 'center', gap: '7px', padding: '11px 20px', background: '#fff', border: 'none', borderRadius: '8px', color: chase.darkBlue, fontSize: '13px', fontWeight: '700', cursor: 'pointer', fontFamily: 'inherit' }}>
            <Plus size={15} strokeWidth={2.5} /> Deposit
          </motion.button>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '700', color: chase.text, margin: 0 }}>Your accounts</h2>
          <button style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: chase.blue, fontWeight: '600', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>Open an account <Plus size={14} /></button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }}>
          {accounts.map((a, i) => <AccountCard key={a.id} {...a} showBal={showBalance} delay={0.12 + i * 0.06} onClick={() => navigate('/transactions')} />)}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        style={{ background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px', padding: '22px 24px', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '16px', fontWeight: '700', color: chase.text, margin: '0 0 16px' }}>Pay & transfer</h2>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {quickActions.map((a, i) => {
            const Icon = a.icon;
            return (
              <motion.button key={a.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.04 }} whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }} onClick={() => navigate(a.path)}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '11px 20px', background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '8px', color: chase.blue, fontSize: '13px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s' }}
                onMouseEnter={e => { e.currentTarget.style.background = chase.lightBlue; e.currentTarget.style.borderColor = chase.blue; }}
                onMouseLeave={e => { e.currentTarget.style.background = chase.white; e.currentTarget.style.borderColor = chase.border; }}
              ><Icon size={16} strokeWidth={1.8} /> {a.label}</motion.button>
            );
          })}
        </div>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '20px', marginBottom: '24px' }}>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          style={{ background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px', overflow: 'hidden' }}>
          <div style={{ padding: '18px 24px', borderBottom: `1px solid ${chase.borderLight}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '16px', fontWeight: '700', color: chase.text, margin: 0 }}>Recent activity</h2>
              <p style={{ fontSize: '12px', color: chase.textMuted, margin: '2px 0 0' }}>NOVA CHECKING ···{(user?.accountNumber || '7890').slice(-4)}</p>
            </div>
            <button onClick={() => navigate('/transactions')} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: chase.blue, fontWeight: '600', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>See all <ChevronRight size={14} /></button>
          </div>
          <div style={{ padding: '0 24px' }}>{transactions.map((tx, i) => <TransactionRow key={tx.id} tx={tx} index={i} />)}</div>
          <div style={{ padding: '14px 24px', borderTop: `1px solid ${chase.borderLight}`, display: 'flex', justifyContent: 'center' }}>
            <button onClick={() => navigate('/transactions')} style={{ fontSize: '13px', color: chase.blue, fontWeight: '600', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: '4px' }}>View all transactions <ChevronRight size={14} /></button>
          </div>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
            style={{ background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px', overflow: 'hidden' }}>
            <div style={{ padding: '16px 20px', borderBottom: `1px solid ${chase.borderLight}` }}>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: chase.text, margin: 0 }}>Things to do</h3>
            </div>
            {[{ icon: CheckCircle2, title: 'Statement ready', desc: 'December 2024 statement available.', color: chase.blue }, { icon: Shield, title: 'Security checkup', desc: 'Review your security settings.', color: chase.orange }].map((a, i) => {
              const Icon = a.icon;
              return (
                <div key={i} style={{ padding: '14px 20px', borderBottom: `1px solid ${chase.borderLight}`, display: 'flex', gap: '12px', cursor: 'pointer', transition: 'background 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#fafbfd'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: `${a.color}10`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon size={16} color={a.color} /></div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '13px', fontWeight: '600', color: chase.text }}>{a.title}</div>
                    <div style={{ fontSize: '12px', color: chase.textMuted, marginTop: '2px' }}>{a.desc}</div>
                  </div>
                  <ChevronRight size={16} color={chase.textMuted} style={{ flexShrink: 0, marginTop: '4px' }} />
                </div>
              );
            })}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            style={{ background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px', padding: '20px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: '700', color: chase.text, margin: '0 0 16px' }}>Account summary</h3>
            <div style={{ padding: '12px 0', borderBottom: `1px solid ${chase.borderLight}`, marginBottom: '14px' }}>
              <div style={{ fontSize: '12px', color: chase.textMuted }}>Total balance</div>
              <div style={{ fontSize: '22px', fontWeight: '700', color: chase.text, marginTop: '2px' }}>{showBalance ? `$${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '••••••'}</div>
            </div>
            {accounts.map(a => (
              <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '3px', background: a.id === 'checking' ? chase.blue : a.id === 'savings' ? chase.green : chase.purple }} />
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: '500', color: chase.text }}>{a.type}</div>
                    <div style={{ fontSize: '11px', color: chase.textMuted }}>···{a.lastFour}</div>
                  </div>
                </div>
                <div style={{ fontSize: '13px', fontWeight: '600', color: chase.text }}>{showBalance ? `$${a.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '••••'}</div>
              </div>
            ))}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
            style={{ background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px', padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
              <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: chase.lightBlue, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Lock size={18} color={chase.darkBlue} /></div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: '700', color: chase.text }}>Security center</div>
                <div style={{ fontSize: '12px', color: chase.textMuted }}>Account protected</div>
              </div>
            </div>
            {['Two-factor auth', 'Login alerts', 'Account alerts'].map(s => (
              <div key={s} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', borderRadius: '6px', background: chase.bg, marginBottom: '6px' }}>
                <span style={{ fontSize: '12px', color: chase.textSecondary }}>{s}</span>
                <span style={{ fontSize: '11px', fontWeight: '600', color: chase.green, display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle2 size={12} /> On</span>
              </div>
            ))}
            <button onClick={() => navigate('/settings')}
              style={{ width: '100%', marginTop: '10px', padding: '10px', background: 'none', border: `1px solid ${chase.border}`, borderRadius: '8px', color: chase.blue, fontSize: '13px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.background = chase.lightBlue; e.currentTarget.style.borderColor = chase.blue; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.borderColor = chase.border; }}
            >Manage security</button>
          </motion.div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        style={{ background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px', padding: '22px 24px', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '16px', fontWeight: '700', color: chase.text, margin: '0 0 16px' }}>Help & resources</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
          {[
            { icon: HelpCircle, label: 'Help center', desc: 'FAQs & support', path: '/help-center' },
            { icon: FileText, label: 'Statements', desc: 'View & download', path: '/statements' },
            { icon: Shield, label: 'Dispute', desc: 'Report issues', path: '/help-center' },
            { icon: Bell, label: 'Alerts', desc: 'Manage alerts', path: '/settings' },
          ].map(item => {
            const Icon = item.icon;
            return (
              <div key={item.label} onClick={() => navigate(item.path)}
                style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 16px', borderRadius: '8px', border: `1px solid ${chase.borderLight}`, cursor: 'pointer', transition: 'all 0.15s' }}
                onMouseEnter={e => { e.currentTarget.style.background = chase.bg; e.currentTarget.style.borderColor = chase.blue; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = chase.borderLight; }}
              >
                <Icon size={20} color={chase.blue} strokeWidth={1.6} />
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: chase.text }}>{item.label}</div>
                  <div style={{ fontSize: '11px', color: chase.textMuted }}>{item.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      <div style={{ padding: '20px 0', borderTop: `1px solid ${chase.borderLight}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '20px' }}>
          {['Privacy', 'Security', 'Terms of use', 'Accessibility'].map(l => (
            <a key={l} href="#" style={{ fontSize: '12px', color: chase.blue, textDecoration: 'none', fontWeight: '500' }}
              onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'} onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}>{l}</a>
          ))}
        </div>
        <div style={{ fontSize: '11px', color: chase.textMuted }}>© 2025 Nova Bank, N.A. Member FDIC</div>
      </div>
    </motion.div>
  );
}

export default Dashboard;