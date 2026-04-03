import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, HelpCircle, MessageCircle, Phone, Mail, ChevronDown, ChevronRight,
  CreditCard, ArrowLeftRight, Shield, Landmark, FileText, Clock, ExternalLink
} from 'lucide-react';

const chase = {
  blue: '#0060f0', darkBlue: '#003087', white: '#ffffff', bg: '#f5f6f8',
  text: '#1a1a2e', textSecondary: '#5a6577', textMuted: '#8d97a5',
  border: '#e3e7ed', borderLight: '#eef1f5', green: '#008738',
  greenLight: '#eaf7ef', red: '#cf1322', redLight: '#fff1f0',
  orange: '#d4760a', orangeLight: '#fff8ed', purple: '#6b4fbb',
  purpleLight: '#f0eeff', lightBlue: '#e9f2ff',
};

const faqs = [
  { q: 'How do I reset my password?', a: 'Go to Settings > Security > Change password. You can also click "Forgot password" on the login page to receive a reset link via email.' },
  { q: 'How long do transfers take?', a: 'Internal transfers between Nova Bank accounts are instant. External transfers take 1–3 business days. International wires take 1–5 business days.' },
  { q: 'How do I freeze my card?', a: 'Go to Cards, select the card you want to freeze, then click "Freeze card." You can unfreeze it at any time.' },
  { q: 'What are the wire transfer fees?', a: 'Domestic wire transfers are $15 for sending. International wire transfers are $25 for sending. Incoming wires are free.' },
  { q: 'How do I dispute a transaction?', a: 'Contact our support team or visit the transaction in your activity and select "Dispute this charge." We typically resolve disputes within 10 business days.' },
  { q: 'Is my account insured?', a: 'Yes. Nova Bank deposits are insured by the FDIC up to $250,000 per depositor, per account category.' },
];

function HelpCenter() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(null);

  const filteredFaqs = faqs.filter(f =>
    f.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      style={{ fontFamily: "'Inter', -apple-system, sans-serif" }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', color: chase.text, margin: 0 }}>Help Center</h1>
        <p style={{ fontSize: '13px', color: chase.textMuted, margin: '4px 0 0' }}>Find answers and get support</p>
      </div>

      {/* SEARCH */}
      <div style={{
        background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px',
        padding: '24px', marginBottom: '22px',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '10px', background: chase.bg,
          borderRadius: '10px', padding: '0 18px', border: `1px solid ${chase.borderLight}`,
        }}>
          <Search size={18} color={chase.textMuted} />
          <input placeholder="Search for help..." value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{
              border: 'none', background: 'none', padding: '14px 0', fontSize: '15px',
              color: chase.text, outline: 'none', width: '100%', fontFamily: 'inherit',
            }}
          />
        </div>
      </div>

      {/* QUICK HELP TOPICS */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '22px',
      }}>
        {[
          { icon: CreditCard, label: 'Cards', desc: 'Card issues' },
          { icon: ArrowLeftRight, label: 'Transfers', desc: 'Payment help' },
          { icon: Shield, label: 'Security', desc: 'Account safety' },
          { icon: Landmark, label: 'Accounts', desc: 'General banking' },
        ].map(t => {
          const Icon = t.icon;
          return (
            <div key={t.label}
              style={{
                background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px',
                padding: '18px', cursor: 'pointer', textAlign: 'center', transition: 'all 0.15s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = chase.blue; e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = chase.border; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{
                width: '44px', height: '44px', borderRadius: '10px', background: chase.lightBlue,
                display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px',
              }}>
                <Icon size={22} color={chase.blue} />
              </div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: chase.text }}>{t.label}</div>
              <div style={{ fontSize: '11px', color: chase.textMuted, marginTop: '2px' }}>{t.desc}</div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '20px' }}>
        {/* FAQs */}
        <div style={{
          background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px', overflow: 'hidden',
        }}>
          <div style={{ padding: '18px 22px', borderBottom: `1px solid ${chase.borderLight}` }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', color: chase.text, margin: 0 }}>
              Frequently asked questions
            </h3>
          </div>

          {filteredFaqs.map((faq, i) => (
            <div key={i}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                style={{
                  width: '100%', padding: '16px 22px',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  background: 'none', border: 'none', borderBottom: `1px solid ${chase.borderLight}`,
                  cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left',
                }}>
                <span style={{ fontSize: '14px', fontWeight: '500', color: chase.text, flex: 1, paddingRight: '12px' }}>
                  {faq.q}
                </span>
                <motion.div animate={{ rotate: openFaq === i ? 180 : 0 }} transition={{ duration: 0.2 }}>
                  <ChevronDown size={16} color={chase.textMuted} />
                </motion.div>
              </button>
              <AnimatePresence>
                {openFaq === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}
                    style={{ overflow: 'hidden' }}>
                    <div style={{
                      padding: '14px 22px 18px', fontSize: '13px', color: chase.textSecondary,
                      lineHeight: 1.6, background: chase.bg, borderBottom: `1px solid ${chase.borderLight}`,
                    }}>
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* CONTACT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{
            background: chase.white, border: `1px solid ${chase.border}`, borderRadius: '10px', padding: '22px',
          }}>
            <h3 style={{ fontSize: '15px', fontWeight: '700', color: chase.text, margin: '0 0 16px' }}>Contact us</h3>
            {[
              { icon: Phone, label: '1-800-935-9935', desc: '24/7 phone support' },
              { icon: MessageCircle, label: 'Live Chat', desc: 'Chat with an agent' },
              { icon: Mail, label: 'support@novabank.com', desc: 'Email support' },
            ].map((c, i) => {
              const Icon = c.icon;
              return (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0',
                  borderBottom: i < 2 ? `1px solid ${chase.borderLight}` : 'none',
                  cursor: 'pointer',
                }}>
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '8px', background: chase.lightBlue,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={16} color={chase.blue} />
                  </div>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: '600', color: chase.blue }}>{c.label}</div>
                    <div style={{ fontSize: '11px', color: chase.textMuted }}>{c.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{
            background: chase.lightBlue, border: `1px solid #bfdbfe`, borderRadius: '10px', padding: '18px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Clock size={16} color={chase.darkBlue} />
              <span style={{ fontSize: '13px', fontWeight: '700', color: chase.darkBlue }}>Business hours</span>
            </div>
            <div style={{ fontSize: '12px', color: chase.darkBlue, opacity: 0.8, lineHeight: 1.6 }}>
              Mon – Fri: 8AM – 10PM ET<br />
              Sat – Sun: 9AM – 6PM ET<br />
              Phone support available 24/7
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default HelpCenter;