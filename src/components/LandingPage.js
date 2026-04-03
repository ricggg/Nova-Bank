import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Shield, ArrowRight, ChevronRight, Star, Check, Play,
  Smartphone, CreditCard, TrendingUp, Lock, Globe, Zap,
  Users, Award, Building2, ArrowUpRight, Menu, X,
  Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin,
  ChevronDown, Clock, DollarSign, PiggyBank, BarChart3,
  Fingerprint, Wifi, Eye, Heart, CheckCircle2, Landmark,
  Send, Receipt, ArrowLeftRight, HelpCircle, FileText,
  MousePointer, Sparkles, Target, Layers
} from 'lucide-react';

const colors = {
  blue: '#0060f0',
  darkBlue: '#003087',
  deepNavy: '#061224',
  navy: '#0a1628',
  white: '#ffffff',
  bg: '#f5f6f8',
  text: '#1a1a2e',
  textSecondary: '#5a6577',
  textMuted: '#8d97a5',
  border: '#e3e7ed',
  borderLight: '#eef1f5',
  green: '#008738',
  greenLight: '#eaf7ef',
  red: '#cf1322',
  lightBlue: '#e9f2ff',
  ultraLight: '#f8faff',
};

// ============ NAVBAR ============
function Navbar() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Personal', href: '#features' },
    { label: 'Business', href: '#business' },
    { label: 'Wealth', href: '#wealth' },
    { label: 'About', href: '#about' },
  ];

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: scrolled ? '12px 0' : '18px 0',
        background: scrolled ? 'rgba(6,18,36,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
        transition: 'all 0.35s ease',
      }}
    >
      <div style={{
        maxWidth: '1200px', margin: '0 auto', padding: '0 32px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div style={{
            width: '40px', height: '40px', borderRadius: '12px',
            background: 'linear-gradient(135deg, #0060f0, #003caa)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 16px rgba(0,96,240,0.35)',
          }}>
            <Shield size={20} color="#fff" strokeWidth={2.2} />
          </div>
          <span style={{ fontSize: '20px', fontWeight: '800', color: '#fff', letterSpacing: '0.3px' }}>
            Nova Bank
          </span>
        </div>

        {/* Nav Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          {navLinks.map(link => (
            <a key={link.label} href={link.href}
              style={{
                fontSize: '14px', fontWeight: '500', color: 'rgba(255,255,255,0.7)',
                textDecoration: 'none', transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#fff'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/login')}
            style={{
              padding: '9px 20px', borderRadius: '8px',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.12)',
              color: '#fff', fontSize: '13px', fontWeight: '600',
              cursor: 'pointer', fontFamily: 'inherit',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; }}
          >
            Sign In
          </motion.button>
          <motion.button
            whileHover={{ y: -1, boxShadow: '0 4px 16px rgba(0,96,240,0.4)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/register')}
            style={{
              padding: '9px 20px', borderRadius: '8px',
              background: colors.blue, border: 'none',
              color: '#fff', fontSize: '13px', fontWeight: '700',
              cursor: 'pointer', fontFamily: 'inherit',
              boxShadow: '0 2px 8px rgba(0,96,240,0.3)',
            }}
          >
            Open Account
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
}

// ============ HERO SECTION ============
function HeroSection() {
  const navigate = useNavigate();

  return (
    <section style={{
      minHeight: '100vh',
      background: `linear-gradient(165deg, ${colors.deepNavy} 0%, #0b1d3a 30%, ${colors.darkBlue} 70%, #0050b3 100%)`,
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
    }}>
      {/* Background elements */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `
          radial-gradient(ellipse at 20% 50%, rgba(0,96,240,0.12) 0%, transparent 50%),
          radial-gradient(ellipse at 80% 30%, rgba(0,96,240,0.08) 0%, transparent 50%),
          radial-gradient(ellipse at 60% 80%, rgba(0,60,170,0.1) 0%, transparent 40%)
        `,
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.02,
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        pointerEvents: 'none',
      }} />

      <div style={{
        maxWidth: '1200px', margin: '0 auto', padding: '120px 32px 80px',
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: '60px', alignItems: 'center', position: 'relative', zIndex: 1,
        width: '100%',
      }}>
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '6px 16px 6px 6px', borderRadius: '100px',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.08)',
              marginBottom: '24px',
            }}
          >
            <span style={{
              padding: '4px 10px', borderRadius: '100px',
              background: colors.blue, fontSize: '11px',
              fontWeight: '700', color: '#fff',
            }}>
              NEW
            </span>
            <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>
              Now offering 4.5% APY on savings
            </span>
            <ChevronRight size={14} color="rgba(255,255,255,0.5)" />
          </motion.div>

          <h1 style={{
            fontSize: '56px', fontWeight: '800', color: '#fff',
            lineHeight: 1.1, margin: '0 0 20px', letterSpacing: '-1.5px',
          }}>
            Banking that
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #60a5fa, #3b82f6, #a78bfa)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>
              works for you
            </span>
          </h1>

          <p style={{
            fontSize: '18px', color: 'rgba(255,255,255,0.55)',
            lineHeight: 1.7, margin: '0 0 36px', maxWidth: '480px',
          }}>
            Experience the future of banking with Nova Bank. Smart accounts,
            instant transfers, and powerful tools to grow your wealth.
          </p>

          <div style={{ display: 'flex', gap: '14px', marginBottom: '48px' }}>
            <motion.button
              whileHover={{ y: -2, boxShadow: '0 8px 32px rgba(0,96,240,0.45)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/register')}
              style={{
                padding: '16px 32px', borderRadius: '10px',
                background: colors.blue, border: 'none',
                color: '#fff', fontSize: '16px', fontWeight: '700',
                cursor: 'pointer', fontFamily: 'inherit',
                display: 'flex', alignItems: 'center', gap: '8px',
                boxShadow: '0 4px 20px rgba(0,96,240,0.35)',
                transition: 'all 0.2s',
              }}
            >
              Open Free Account <ArrowRight size={18} />
            </motion.button>
            <motion.button
              whileHover={{ y: -2, background: 'rgba(255,255,255,0.12)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: '16px 28px', borderRadius: '10px',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
                color: '#fff', fontSize: '16px', fontWeight: '600',
                cursor: 'pointer', fontFamily: 'inherit',
                display: 'flex', alignItems: 'center', gap: '8px',
                transition: 'all 0.2s',
              }}
            >
              <Play size={18} fill="currentColor" /> Watch Demo
            </motion.button>
          </div>

          {/* Trust indicators */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
            {[
              { value: '2M+', label: 'Active Users' },
              { value: '$48B', label: 'Assets Managed' },
              { value: '4.9', label: 'App Rating', icon: Star },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div style={{
                  fontSize: '24px', fontWeight: '800', color: '#fff',
                  display: 'flex', alignItems: 'center', gap: '4px',
                }}>
                  {stat.value}
                  {stat.icon && <Star size={16} color="#fbbf24" fill="#fbbf24" />}
                </div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right - Hero Image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: 'relative' }}
        >
          {/* Main phone mockup */}
          <div style={{
            position: 'relative',
            width: '100%', maxWidth: '420px',
            margin: '0 auto',
          }}>
            {/* Phone frame */}
            <div style={{
              borderRadius: '28px',
              overflow: 'hidden',
              boxShadow: '0 32px 80px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.06)',
              border: '6px solid rgba(255,255,255,0.08)',
              background: '#111',
            }}>
              <img
                src="https://images.unsplash.com/photo-1563986768609-322da13575f2?w=600&h=900&fit=crop&crop=center"
                alt="Mobile Banking"
                style={{ width: '100%', height: '520px', objectFit: 'cover', display: 'block' }}
              />
              {/* Overlay with app UI simulation */}
              <div style={{
                position: 'absolute', inset: '6px',
                borderRadius: '22px',
                background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.6) 100%)',
                display: 'flex', flexDirection: 'column',
                justifyContent: 'flex-end', padding: '30px 24px',
              }}>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', marginBottom: '4px' }}>
                  Available Balance
                </div>
                <div style={{ fontSize: '32px', fontWeight: '800', color: '#fff', marginBottom: '16px' }}>
                  $280,655.00
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <div style={{
                    flex: 1, padding: '10px', borderRadius: '10px',
                    background: 'rgba(255,255,255,0.15)',
                    backdropFilter: 'blur(10px)',
                    textAlign: 'center',
                  }}>
                    <Send size={18} color="#fff" style={{ marginBottom: '4px' }} />
                    <div style={{ fontSize: '11px', color: '#fff', fontWeight: '600' }}>Send</div>
                  </div>
                  <div style={{
                    flex: 1, padding: '10px', borderRadius: '10px',
                    background: 'rgba(255,255,255,0.15)',
                    backdropFilter: 'blur(10px)',
                    textAlign: 'center',
                  }}>
                    <CreditCard size={18} color="#fff" style={{ marginBottom: '4px' }} />
                    <div style={{ fontSize: '11px', color: '#fff', fontWeight: '600' }}>Cards</div>
                  </div>
                  <div style={{
                    flex: 1, padding: '10px', borderRadius: '10px',
                    background: 'rgba(255,255,255,0.15)',
                    backdropFilter: 'blur(10px)',
                    textAlign: 'center',
                  }}>
                    <TrendingUp size={18} color="#fff" style={{ marginBottom: '4px' }} />
                    <div style={{ fontSize: '11px', color: '#fff', fontWeight: '600' }}>Invest</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, x: -40, y: 20 }}
              animate={{ opacity: 1, x: -60, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              animate2={{ y: [0, -8, 0] }}
              style={{
                position: 'absolute', left: '-30px', top: '120px',
                background: 'rgba(255,255,255,0.95)',
                backdropFilter: 'blur(20px)',
                borderRadius: '14px', padding: '16px 20px',
                boxShadow: '0 12px 40px rgba(0,0,0,0.2)',
                display: 'flex', alignItems: 'center', gap: '12px',
                border: '1px solid rgba(255,255,255,0.5)',
              }}
            >
              <div style={{
                width: '40px', height: '40px', borderRadius: '10px',
                background: colors.greenLight,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <CheckCircle2 size={20} color={colors.green} />
              </div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: '700', color: colors.text }}>
                  Transfer Successful
                </div>
                <div style={{ fontSize: '11px', color: colors.textMuted }}>
                  $2,500.00 sent instantly
                </div>
              </div>
            </motion.div>

            {/* Floating stats */}
            <motion.div
              initial={{ opacity: 0, x: 40, y: -20 }}
              animate={{ opacity: 1, x: 40, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              style={{
                position: 'absolute', right: '-20px', top: '60px',
                background: 'rgba(255,255,255,0.95)',
                backdropFilter: 'blur(20px)',
                borderRadius: '14px', padding: '16px 20px',
                boxShadow: '0 12px 40px rgba(0,0,0,0.2)',
                border: '1px solid rgba(255,255,255,0.5)',
              }}
            >
              <div style={{ fontSize: '11px', color: colors.textMuted, marginBottom: '4px' }}>
                Savings APY
              </div>
              <div style={{ fontSize: '24px', fontWeight: '800', color: colors.green }}>
                4.50%
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.5 }, y: { repeat: Infinity, duration: 2 } }}
        style={{
          position: 'absolute', bottom: '32px',
          left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
        }}
      >
        <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', letterSpacing: '1px' }}>
          SCROLL TO EXPLORE
        </span>
        <ChevronDown size={18} color="rgba(255,255,255,0.3)" />
      </motion.div>
    </section>
  );
}

// ============ FEATURES SECTION ============
function FeaturesSection() {
  const features = [
    {
      icon: Smartphone,
      title: 'Mobile Banking',
      description: 'Bank from anywhere with our award-winning mobile app. Deposit checks, transfer funds, and manage your accounts on the go.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
    },
    {
      icon: Shield,
      title: 'Bank-Grade Security',
      description: '256-bit encryption, biometric authentication, and 24/7 fraud monitoring protect every transaction you make.',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop',
    },
    {
      icon: Zap,
      title: 'Instant Transfers',
      description: 'Send money to anyone, anywhere in seconds. No waiting days for transfers to process — it\'s instant with Nova Bank.',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop',
    },
    {
      icon: TrendingUp,
      title: 'Smart Investing',
      description: 'Grow your wealth with our automated investment tools. Choose from stocks, ETFs, and bonds with zero commission trading.',
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop',
    },
  ];

  return (
    <section id="features" style={{
      padding: '100px 0',
      background: colors.white,
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px' }}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: '64px' }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            padding: '6px 16px', borderRadius: '100px',
            background: colors.lightBlue, border: `1px solid #bfdbfe`,
            marginBottom: '16px',
          }}>
            <Sparkles size={14} color={colors.blue} />
            <span style={{ fontSize: '12px', fontWeight: '700', color: colors.darkBlue }}>
              FEATURES
            </span>
          </div>
          <h2 style={{
            fontSize: '42px', fontWeight: '800', color: colors.text,
            margin: '0 0 14px', letterSpacing: '-0.5px',
          }}>
            Everything you need,{' '}
            <span style={{ color: colors.blue }}>one bank</span>
          </h2>
          <p style={{
            fontSize: '17px', color: colors.textSecondary,
            margin: 0, maxWidth: '560px', marginLeft: 'auto', marginRight: 'auto',
            lineHeight: 1.6,
          }}>
            Modern banking tools designed to simplify your financial life and help you reach your goals faster.
          </p>
        </motion.div>

        {/* Feature cards */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '24px',
        }}>
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -4 }}
                style={{
                  background: colors.white,
                  border: `1px solid ${colors.border}`,
                  borderRadius: '16px',
                  overflow: 'hidden',
                  cursor: 'default',
                  transition: 'box-shadow 0.3s, border-color 0.3s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.boxShadow = '0 16px 48px rgba(0,48,135,0.1)';
                  e.currentTarget.style.borderColor = colors.blue;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = colors.border;
                }}
              >
                <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
                  <img
                    src={feature.image}
                    alt={feature.title}
                    style={{
                      width: '100%', height: '100%', objectFit: 'cover',
                      transition: 'transform 0.5s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                  />
                  <div style={{
                    position: 'absolute', bottom: '16px', left: '16px',
                    width: '48px', height: '48px', borderRadius: '12px',
                    background: 'rgba(255,255,255,0.95)',
                    backdropFilter: 'blur(10px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
                  }}>
                    <Icon size={24} color={colors.blue} />
                  </div>
                </div>
                <div style={{ padding: '24px' }}>
                  <h3 style={{
                    fontSize: '20px', fontWeight: '700', color: colors.text,
                    margin: '0 0 8px',
                  }}>
                    {feature.title}
                  </h3>
                  <p style={{
                    fontSize: '14px', color: colors.textSecondary,
                    lineHeight: 1.6, margin: 0,
                  }}>
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ============ STATS BANNER ============
function StatsBanner() {
  const stats = [
    { value: '$0', label: 'Monthly Fees', desc: 'Free checking forever' },
    { value: '4.50%', label: 'Savings APY', desc: 'Industry-leading rate' },
    { value: '0', label: 'Hidden Fees', desc: 'Complete transparency' },
    { value: '24/7', label: 'Support', desc: 'Always here for you' },
  ];

  return (
    <section style={{
      padding: '80px 0',
      background: `linear-gradient(135deg, ${colors.deepNavy}, ${colors.darkBlue})`,
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 50% 50%, rgba(0,96,240,0.08) 0%, transparent 60%)',
        pointerEvents: 'none',
      }} />
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '32px',
        }}>
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}
            >
              <div style={{
                fontSize: '40px', fontWeight: '800', color: '#fff',
                letterSpacing: '-1px', marginBottom: '4px',
              }}>
                {stat.value}
              </div>
              <div style={{
                fontSize: '15px', fontWeight: '600', color: 'rgba(255,255,255,0.8)',
                marginBottom: '4px',
              }}>
                {stat.label}
              </div>
              <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>
                {stat.desc}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ CTA SECTION WITH IMAGE ============
function CTAImageSection() {
  const navigate = useNavigate();

  return (
    <section style={{ padding: '100px 0', background: colors.bg }}>
      <div style={{
        maxWidth: '1200px', margin: '0 auto', padding: '0 32px',
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: '60px', alignItems: 'center',
      }}>
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div style={{
            borderRadius: '20px', overflow: 'hidden',
            boxShadow: '0 24px 64px rgba(0,48,135,0.12)',
            position: 'relative',
          }}>
            <img
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=700&h=500&fit=crop"
              alt="Team collaboration"
              style={{ width: '100%', height: '460px', objectFit: 'cover', display: 'block' }}
            />
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            padding: '6px 16px', borderRadius: '100px',
            background: colors.lightBlue, border: `1px solid #bfdbfe`,
            marginBottom: '16px',
          }}>
            <Target size={14} color={colors.blue} />
            <span style={{ fontSize: '12px', fontWeight: '700', color: colors.darkBlue }}>WHY NOVA BANK</span>
          </div>

          <h2 style={{
            fontSize: '38px', fontWeight: '800', color: colors.text,
            margin: '0 0 16px', lineHeight: 1.2, letterSpacing: '-0.5px',
          }}>
            Built for the way
            <br />
            <span style={{ color: colors.blue }}>you live today</span>
          </h2>

          <p style={{
            fontSize: '16px', color: colors.textSecondary,
            lineHeight: 1.7, margin: '0 0 32px',
          }}>
            We designed Nova Bank from the ground up with one goal:
            to make banking effortless. No branch visits, no paperwork,
            no hidden fees — just powerful financial tools at your fingertips.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '36px' }}>
            {[
              'Free checking with no minimum balance',
              'Earn 4.50% APY on savings — 10x the national average',
              'Send money to anyone instantly with Zelle®',
              'FDIC insured up to $250,000 per depositor',
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.08 }}
                style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
              >
                <div style={{
                  width: '24px', height: '24px', borderRadius: '50%',
                  background: colors.greenLight, display: 'flex',
                  alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <Check size={14} color={colors.green} strokeWidth={2.5} />
                </div>
                <span style={{ fontSize: '14px', color: colors.text, fontWeight: '500' }}>
                  {item}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.button
            whileHover={{ y: -2, boxShadow: '0 8px 24px rgba(0,96,240,0.3)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/register')}
            style={{
              padding: '14px 28px', borderRadius: '10px',
              background: colors.blue, border: 'none',
              color: '#fff', fontSize: '15px', fontWeight: '700',
              cursor: 'pointer', fontFamily: 'inherit',
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              boxShadow: '0 4px 16px rgba(0,96,240,0.25)',
            }}
          >
            Get Started Free <ArrowRight size={16} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

// ============ TESTIMONIALS ============
function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Small Business Owner',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
      text: 'Nova Bank transformed how I manage my business finances. The instant transfers and clean dashboard save me hours every week.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Software Engineer',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
      text: 'Best banking app I\'ve ever used. The investment tools are incredible and the 4.5% savings APY is unbeatable. Highly recommend.',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      role: 'Marketing Director',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
      text: 'I switched from a big bank and never looked back. No fees, amazing support, and the mobile app is beautifully designed.',
      rating: 5,
    },
  ];

  return (
    <section style={{ padding: '100px 0', background: colors.white }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '56px' }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            padding: '6px 16px', borderRadius: '100px',
            background: colors.lightBlue, border: `1px solid #bfdbfe`,
            marginBottom: '16px',
          }}>
            <Heart size={14} color={colors.blue} />
            <span style={{ fontSize: '12px', fontWeight: '700', color: colors.darkBlue }}>TESTIMONIALS</span>
          </div>
          <h2 style={{
            fontSize: '42px', fontWeight: '800', color: colors.text,
            margin: '0 0 14px', letterSpacing: '-0.5px',
          }}>
            Loved by <span style={{ color: colors.blue }}>millions</span>
          </h2>
          <p style={{ fontSize: '17px', color: colors.textSecondary, margin: 0 }}>
            See what our customers have to say about their experience
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              style={{
                background: colors.white,
                border: `1px solid ${colors.border}`,
                borderRadius: '16px', padding: '28px',
                transition: 'all 0.3s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,48,135,0.08)';
                e.currentTarget.style.borderColor = colors.blue;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = colors.border;
              }}
            >
              {/* Stars */}
              <div style={{ display: 'flex', gap: '3px', marginBottom: '16px' }}>
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={16} color="#fbbf24" fill="#fbbf24" />
                ))}
              </div>

              <p style={{
                fontSize: '15px', color: colors.text, lineHeight: 1.7,
                margin: '0 0 20px', fontWeight: '400',
              }}>
                "{t.text}"
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img
                  src={t.image}
                  alt={t.name}
                  style={{
                    width: '44px', height: '44px', borderRadius: '50%',
                    objectFit: 'cover',
                    border: `2px solid ${colors.borderLight}`,
                  }}
                />
                <div>
                  <div style={{ fontSize: '14px', fontWeight: '700', color: colors.text }}>
                    {t.name}
                  </div>
                  <div style={{ fontSize: '12px', color: colors.textMuted }}>
                    {t.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ CTA BANNER ============
function CTABanner() {
  const navigate = useNavigate();

  return (
    <section style={{
      padding: '100px 0',
      background: `linear-gradient(135deg, ${colors.deepNavy}, ${colors.darkBlue}, #0050b3)`,
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: `
          radial-gradient(ellipse at 30% 50%, rgba(0,96,240,0.15) 0%, transparent 50%),
          radial-gradient(ellipse at 80% 20%, rgba(0,96,240,0.1) 0%, transparent 50%)
        `,
        pointerEvents: 'none',
      }} />

      <div style={{
        maxWidth: '800px', margin: '0 auto', padding: '0 32px',
        textAlign: 'center', position: 'relative', zIndex: 1,
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 style={{
            fontSize: '44px', fontWeight: '800', color: '#fff',
            margin: '0 0 16px', lineHeight: 1.2, letterSpacing: '-0.5px',
          }}>
            Ready to experience<br />
            <span style={{ color: '#60a5fa' }}>better banking?</span>
          </h2>
          <p style={{
            fontSize: '17px', color: 'rgba(255,255,255,0.55)',
            margin: '0 0 36px', lineHeight: 1.7,
          }}>
            Open your free account in minutes. No minimum deposit, no monthly fees,
            and you'll start earning 4.50% APY on savings immediately.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '14px' }}>
            <motion.button
              whileHover={{ y: -2, boxShadow: '0 8px 32px rgba(255,255,255,0.2)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/register')}
              style={{
                padding: '16px 36px', borderRadius: '10px',
                background: '#fff', border: 'none',
                color: colors.darkBlue, fontSize: '16px', fontWeight: '700',
                cursor: 'pointer', fontFamily: 'inherit',
                display: 'flex', alignItems: 'center', gap: '8px',
                boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
              }}
            >
              Open Free Account <ArrowRight size={18} />
            </motion.button>
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/login')}
              style={{
                padding: '16px 28px', borderRadius: '10px',
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff', fontSize: '16px', fontWeight: '600',
                cursor: 'pointer', fontFamily: 'inherit',
              }}
            >
              Sign In
            </motion.button>
          </div>

          <div style={{
            display: 'flex', justifyContent: 'center', gap: '24px',
            marginTop: '32px',
          }}>
            {['No monthly fees', 'FDIC insured', 'Open in 5 min'].map(item => (
              <div key={item} style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                fontSize: '13px', color: 'rgba(255,255,255,0.5)',
              }}>
                <Check size={14} color="#60a5fa" />
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ============ FOOTER ============
function Footer() {
  return (
    <footer style={{
      background: colors.deepNavy,
      borderTop: '1px solid rgba(255,255,255,0.04)',
      padding: '64px 0 32px',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr 1fr',
          gap: '40px', marginBottom: '48px',
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #0060f0, #003caa)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Shield size={18} color="#fff" />
              </div>
              <span style={{ fontSize: '18px', fontWeight: '800', color: '#fff' }}>Nova Bank</span>
            </div>
            <p style={{
              fontSize: '13px', color: 'rgba(255,255,255,0.4)',
              lineHeight: 1.6, margin: '0 0 20px', maxWidth: '260px',
            }}>
              Modern banking for modern people. FDIC insured up to $250,000.
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" style={{
                  width: '34px', height: '34px', borderRadius: '8px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.15s',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                >
                  <Icon size={14} color="rgba(255,255,255,0.5)" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: 'Products', links: ['Checking', 'Savings', 'Credit Cards', 'Loans', 'Investing'] },
            { title: 'Company', links: ['About Us', 'Careers', 'Press', 'Blog', 'Contact'] },
            { title: 'Resources', links: ['Help Center', 'Security', 'Privacy', 'Terms', 'Accessibility'] },
            { title: 'Contact', links: ['1-800-935-9935', 'support@novabank.com', 'Find a Branch', 'Schedule Call'] },
          ].map(col => (
            <div key={col.title}>
              <div style={{
                fontSize: '12px', fontWeight: '700', color: 'rgba(255,255,255,0.3)',
                letterSpacing: '1.2px', textTransform: 'uppercase', marginBottom: '16px',
              }}>
                {col.title}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {col.links.map(link => (
                  <a key={link} href="#" style={{
                    fontSize: '13px', color: 'rgba(255,255,255,0.45)',
                    textDecoration: 'none', transition: 'color 0.15s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.45)'}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.05)',
          paddingTop: '24px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.25)' }}>
            © 2025 Nova Bank, N.A. Member FDIC. Equal Housing Lender. NMLS #123456
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Lock size={12} color="rgba(255,255,255,0.2)" />
            <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.2)' }}>
              256-bit SSL Encrypted
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============ MAIN LANDING PAGE ============
function LandingPage() {
  return (
    <div style={{
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      overflowX: 'hidden',
    }}>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <StatsBanner />
      <CTAImageSection />
      <TestimonialsSection />
      <CTABanner />
      <Footer />

      <style>{`
        * { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
        html { scroll-behavior: smooth; }
        body { margin: 0; padding: 0; }
        img { -webkit-user-drag: none; }
      `}</style>
    </div>
  );
}

export default LandingPage;