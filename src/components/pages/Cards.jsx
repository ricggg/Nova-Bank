import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CreditCard, Lock, Unlock, Eye, EyeOff, Copy, Check,
  Settings, Shield, AlertTriangle, Wifi, ChevronRight,
  Snowflake, DollarSign, MapPin, Globe, Smartphone
} from 'lucide-react';

const chase = {
  blue: '#0060f0', darkBlue: '#003087', white: '#ffffff', bg: '#f5f6f8',
  text: '#1a1a2e', textSecondary: '#5a6577', textMuted: '#8d97a5',
  border: '#e3e7ed', borderLight: '#eef1f5', green: '#008738',
  greenLight: '#eaf7ef', red: '#cf1322', redLight: '#fff1f0',
  orange: '#d4760a', orangeLight: '#fff8ed', purple: '#6b4fbb',
  purpleLight: '#f0eeff', lightBlue: '#e9f2ff',
};

function Cards({ user }) {
  const [showNumber, setShowNumber] = useState(false);
  const [frozen, setFrozen] = useState(false);
  const [copied, setCopied] = useState('');
  const [activeCard, setActiveCard] = useState(0);

  const cards = [
    {
      name: 'NOVA CHECKING DEBIT',
      number: '4823 5612 7890 ' + (user?.accountNumber || '7890').slice(-4),
      expiry: '08/28',
      type: 'Visa Debit',
      holder: (user?.name || 'User Test').toUpperCase(),
      gradient: `linear-gradient(135deg, ${chase.darkBlue} 0%, #0050b3 100%)`,
      dailyLimit: 10000,
      usedToday: 500,
    },
    {
      name: 'NOVA SAPPHIRE',
      number: '5234 8876 1234 8832',
      expiry: '12/27',
      type: 'Visa Credit',
      holder: (user?.name || 'User Test').toUpperCase(),
      gradient: 'linear-gradient(135deg, #1a1a2e 0%, #3d3d6b 100%)',
      creditLimit: 25000,
      usedCredit: 3247.89,
    },
  ];

  const card = cards[activeCard];

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text.replace(/\s/g, ''));
    setCopied(label);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      style={{ fontFamily: "'Inter', -apple-system, sans-serif" }}>

      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', color: chase.text, margin: 0 }}>Cards</h1>
        <p style={{ fontSize: '13px', color: chase.textMuted, margin: '4px 0 0' }}>
          Manage your debit and credit cards
        </p>
      </div>

      {/* CARD TABS */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        {cards.map((c, i) => (
          <button key={i} onClick={() => setActiveCard(i)}
            style={{
              padding: '10px 18px', borderRadius: '8px',
              border: `1px solid ${activeCard === i ? chase.blue : chase.border}`,
              background: activeCard === i ? chase.lightBlue : chase.white,
              color: activeCard === i ? chase.blue : chase.textSecondary,
              fontSize: '13px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit',
              transition: 'all 0.15s',
            }}>
            {c.name}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* CARD VISUAL */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          style={{
            background: chase.white, border: `1px solid ${chase.border}`,
            borderRadius: '10px', padding: '24px',
          }}>
          <div style={{
            background: card.gradient,
            borderRadius: '14px', padding: '26px', color: '#fff',
            position: 'relative', overflow: 'hidden',
            boxShadow: '0 8px 32px rgba(0,48,135,0.25)', minHeight: '200px',
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          }}>
            <div style={{
              position: 'absolute', top: '-30px', right: '-30px',
              width: '160px', height: '160px',
              background: 'rgba(255,255,255,0.04)', borderRadius: '50%',
            }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ fontSize: '14px', fontWeight: '700', letterSpacing: '1px' }}>NOVA BANK</div>
              <Wifi size={20} color="rgba(255,255,255,0.4)" style={{ transform: 'rotate(90deg)' }} />
            </div>

            <div style={{
              fontSize: '20px', letterSpacing: '3px',
              fontFamily: "'SF Mono', 'Courier New', monospace",
              color: showNumber ? '#fff' : 'rgba(255,255,255,0.8)',
            }}>
              {showNumber ? card.number : '•••• •••• •••• ' + card.number.slice(-4)}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div>
                <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.5)', letterSpacing: '1px' }}>CARD HOLDER</div>
                <div style={{ fontSize: '13px', fontWeight: '600', marginTop: '2px' }}>{card.holder}</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.5)', letterSpacing: '1px' }}>EXPIRES</div>
                <div style={{ fontSize: '13px', fontWeight: '600', marginTop: '2px' }}>{card.expiry}</div>
              </div>
              <div style={{ fontSize: '20px', fontWeight: '800', fontStyle: 'italic', opacity: 0.8 }}>VISA</div>
            </div>
          </div>

          {frozen && (
            <div style={{
              marginTop: '12px', padding: '10px 14px', borderRadius: '8px',
              background: chase.redLight, border: `1px solid #fecaca`,
              display: 'flex', alignItems: 'center', gap: '8px',
              fontSize: '13px', color: chase.red, fontWeight: '500',
            }}>
              <Snowflake size={15} /> This card is currently frozen
            </div>
          )}
        </motion.div>

        {/* CARD ACTIONS */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          style={{
            background: chase.white, border: `1px solid ${chase.border}`,
            borderRadius: '10px', padding: '24px',
          }}>
          <h3 style={{ fontSize: '16px', fontWeight: '700', color: chase.text, margin: '0 0 18px' }}>
            Card actions
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[
              {
                icon: showNumber ? EyeOff : Eye,
                label: showNumber ? 'Hide card number' : 'Show card number',
                onClick: () => setShowNumber(!showNumber),
              },
              {
                icon: Copy,
                label: copied === 'number' ? 'Copied!' : 'Copy card number',
                onClick: () => handleCopy(card.number, 'number'),
              },
              {
                icon: frozen ? Unlock : Snowflake,
                label: frozen ? 'Unfreeze card' : 'Freeze card',
                onClick: () => setFrozen(!frozen),
                danger: !frozen,
              },
              { icon: DollarSign, label: 'Set spending limits', onClick: () => {} },
              { icon: MapPin, label: 'Travel notification', onClick: () => {} },
              { icon: Globe, label: 'International transactions', onClick: () => {} },
              { icon: Smartphone, label: 'Digital wallet', onClick: () => {} },
              { icon: AlertTriangle, label: 'Report lost or stolen', onClick: () => {}, danger: true },
            ].map((action, i) => {
              const Icon = action.icon;
              return (
                <button key={i} onClick={action.onClick}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '12px', width: '100%',
                    padding: '12px 14px', borderRadius: '8px',
                    background: 'none', border: `1px solid ${chase.borderLight}`,
                    color: action.danger ? chase.red : chase.text,
                    fontSize: '13px', fontWeight: '500', cursor: 'pointer',
                    fontFamily: 'inherit', textAlign: 'left', transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = chase.bg; e.currentTarget.style.borderColor = chase.border; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.borderColor = chase.borderLight; }}
                >
                  <Icon size={16} color={action.danger ? chase.red : chase.textSecondary} />
                  {action.label}
                  <ChevronRight size={14} color={chase.textMuted} style={{ marginLeft: 'auto' }} />
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default Cards;