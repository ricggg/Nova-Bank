import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Shield, Eye, EyeOff, Mail, Lock, ArrowRight,
  CheckCircle2, AlertCircle, Fingerprint, Smartphone,
  ChevronRight, ExternalLink
} from 'lucide-react';

const colors = {
  blue: '#0060f0',
  darkBlue: '#003087',
  deepNavy: '#061224',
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
  redLight: '#fff1f0',
  lightBlue: '#e9f2ff',
};

function Login({ onLogin }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [step, setStep] = useState('login'); // login, 2fa, forgot
  const [twoFACode, setTwoFACode] = useState('');
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter your email and password.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Simulate 2FA requirement
      setStep('2fa');
    }, 1500);
  };

  const handle2FA = (e) => {
    e.preventDefault();
    if (twoFACode.length < 6) {
      setError('Please enter the full 6-digit code.');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (onLogin) onLogin();
    }, 1200);
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    if (!forgotEmail) {
      setError('Please enter your email address.');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setForgotSent(true);
    }, 1500);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    }}>
      {/* LEFT PANEL - Branding */}
      <div style={{
        width: '480px',
        minWidth: '480px',
        background: `linear-gradient(160deg, ${colors.deepNavy} 0%, #0b1d3a 40%, ${colors.darkBlue} 100%)`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '48px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Background decoration */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `
            radial-gradient(ellipse at 30% 20%, rgba(0,96,240,0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 80%, rgba(0,96,240,0.08) 0%, transparent 50%)
          `,
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.03,
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          pointerEvents: 'none',
        }} />

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ position: 'relative', zIndex: 1 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '8px' }}>
            <div style={{
              width: '48px', height: '48px', borderRadius: '14px',
              background: 'linear-gradient(135deg, #0060f0 0%, #003caa 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(0,96,240,0.4)',
            }}>
              <Shield size={24} color="#fff" strokeWidth={2.2} />
            </div>
            <div>
              <div style={{ fontSize: '22px', fontWeight: '800', color: '#fff', letterSpacing: '0.3px' }}>
                Nova Bank
              </div>
              <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', fontWeight: '700', letterSpacing: '2px' }}>
                MEMBER FDIC
              </div>
            </div>
          </div>
        </motion.div>

        {/* Middle content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ position: 'relative', zIndex: 1 }}
        >
          <h2 style={{
            fontSize: '36px', fontWeight: '800', color: '#fff',
            lineHeight: 1.2, margin: '0 0 16px', letterSpacing: '-0.5px',
          }}>
            Welcome to<br />
            <span style={{ color: '#60a5fa' }}>smarter banking</span>
          </h2>
          <p style={{
            fontSize: '15px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.7,
            margin: '0 0 32px', maxWidth: '340px',
          }}>
            Manage your finances, make transfers, and grow your wealth — all in one secure platform.
          </p>

          {/* Feature highlights */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[
              { icon: Shield, label: 'Bank-grade encryption & security' },
              { icon: Smartphone, label: 'Access anywhere, anytime' },
              { icon: Fingerprint, label: 'Biometric authentication' },
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '12px',
                  }}
                >
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '8px',
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={15} color="rgba(255,255,255,0.5)" />
                  </div>
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', fontWeight: '500' }}>
                    {f.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          style={{ position: 'relative', zIndex: 1 }}
        >
          <div style={{
            height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)',
            marginBottom: '20px',
          }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.25)' }}>
              © 2025 Nova Bank, N.A.
            </div>
            <div style={{ display: 'flex', gap: '16px' }}>
              {['Privacy', 'Terms', 'Security'].map(l => (
                <a key={l} href="#" style={{
                  fontSize: '11px', color: 'rgba(255,255,255,0.3)',
                  textDecoration: 'none', fontWeight: '500',
                }}
                  onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.3)'}
                >{l}</a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* RIGHT PANEL - Login Form */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: colors.bg,
        padding: '48px',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            width: '100%',
            maxWidth: '420px',
          }}
        >
          <AnimatePresence mode="wait">
            {/* ===== LOGIN STEP ===== */}
            {step === 'login' && (
              <motion.div
                key="login"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div style={{ marginBottom: '32px' }}>
                  <h1 style={{ fontSize: '28px', fontWeight: '700', color: colors.text, margin: '0 0 6px' }}>
                    Sign in
                  </h1>
                  <p style={{ fontSize: '14px', color: colors.textMuted, margin: 0 }}>
                    Enter your credentials to access your account
                  </p>
                </div>

                {/* Error message */}
                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: 'auto' }}
                      exit={{ opacity: 0, y: -8, height: 0 }}
                      style={{
                        background: colors.redLight,
                        border: '1px solid #fecaca',
                        borderRadius: '8px',
                        padding: '12px 14px',
                        marginBottom: '18px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        fontSize: '13px',
                        color: colors.red,
                        fontWeight: '500',
                      }}
                    >
                      <AlertCircle size={16} />
                      {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                <form onSubmit={handleLogin}>
                  {/* Email */}
                  <div style={{ marginBottom: '18px' }}>
                    <label style={{
                      fontSize: '13px', fontWeight: '600', color: colors.text,
                      display: 'block', marginBottom: '6px',
                    }}>
                      Email address
                    </label>
                    <div style={{ position: 'relative' }}>
                      <Mail size={16} color={colors.textMuted} style={{
                        position: 'absolute', left: '14px', top: '50%',
                        transform: 'translateY(-50%)',
                      }} />
                      <input
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        style={{
                          width: '100%', padding: '13px 14px 13px 42px',
                          borderRadius: '8px',
                          border: `1px solid ${colors.border}`,
                          fontSize: '14px', color: colors.text,
                          fontFamily: 'inherit', outline: 'none',
                          boxSizing: 'border-box',
                          background: colors.white,
                          transition: 'border-color 0.15s, box-shadow 0.15s',
                        }}
                        onFocus={e => {
                          e.currentTarget.style.borderColor = colors.blue;
                          e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0,96,240,0.1)';
                        }}
                        onBlur={e => {
                          e.currentTarget.style.borderColor = colors.border;
                          e.currentTarget.style.boxShadow = 'none';
                        }}
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div style={{ marginBottom: '18px' }}>
                    <div style={{
                      display: 'flex', justifyContent: 'space-between',
                      alignItems: 'center', marginBottom: '6px',
                    }}>
                      <label style={{ fontSize: '13px', fontWeight: '600', color: colors.text }}>
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => { setStep('forgot'); setError(''); }}
                        style={{
                          fontSize: '12px', color: colors.blue, fontWeight: '600',
                          background: 'none', border: 'none', cursor: 'pointer',
                          fontFamily: 'inherit',
                        }}
                      >
                        Forgot password?
                      </button>
                    </div>
                    <div style={{ position: 'relative' }}>
                      <Lock size={16} color={colors.textMuted} style={{
                        position: 'absolute', left: '14px', top: '50%',
                        transform: 'translateY(-50%)',
                      }} />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter your password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        style={{
                          width: '100%', padding: '13px 44px 13px 42px',
                          borderRadius: '8px',
                          border: `1px solid ${colors.border}`,
                          fontSize: '14px', color: colors.text,
                          fontFamily: 'inherit', outline: 'none',
                          boxSizing: 'border-box',
                          background: colors.white,
                          transition: 'border-color 0.15s, box-shadow 0.15s',
                        }}
                        onFocus={e => {
                          e.currentTarget.style.borderColor = colors.blue;
                          e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0,96,240,0.1)';
                        }}
                        onBlur={e => {
                          e.currentTarget.style.borderColor = colors.border;
                          e.currentTarget.style.boxShadow = 'none';
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        style={{
                          position: 'absolute', right: '12px', top: '50%',
                          transform: 'translateY(-50%)',
                          background: 'none', border: 'none', cursor: 'pointer',
                          padding: '4px', display: 'flex',
                        }}
                      >
                        {showPassword
                          ? <EyeOff size={16} color={colors.textMuted} />
                          : <Eye size={16} color={colors.textMuted} />}
                      </button>
                    </div>
                  </div>

                  {/* Remember me */}
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    marginBottom: '24px',
                  }}>
                    <div
                      onClick={() => setRememberMe(!rememberMe)}
                      style={{
                        width: '18px', height: '18px', borderRadius: '4px',
                        border: `2px solid ${rememberMe ? colors.blue : colors.border}`,
                        background: rememberMe ? colors.blue : colors.white,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer', transition: 'all 0.15s',
                      }}
                    >
                      {rememberMe && <CheckCircle2 size={12} color="#fff" />}
                    </div>
                    <span style={{ fontSize: '13px', color: colors.textSecondary, cursor: 'pointer' }}
                      onClick={() => setRememberMe(!rememberMe)}>
                      Remember this device
                    </span>
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={!loading ? { y: -1 } : {}}
                    whileTap={!loading ? { scale: 0.98 } : {}}
                    style={{
                      width: '100%', padding: '14px',
                      borderRadius: '8px', border: 'none',
                      background: loading ? '#4d94f8' : colors.blue,
                      color: '#fff', fontSize: '15px', fontWeight: '700',
                      cursor: loading ? 'default' : 'pointer',
                      fontFamily: 'inherit',
                      display: 'flex', alignItems: 'center',
                      justifyContent: 'center', gap: '8px',
                      boxShadow: '0 2px 8px rgba(0,96,240,0.25)',
                      transition: 'all 0.15s',
                    }}
                  >
                    {loading ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        style={{
                          width: '20px', height: '20px',
                          border: '2px solid rgba(255,255,255,0.3)',
                          borderTopColor: '#fff',
                          borderRadius: '50%',
                        }}
                      />
                    ) : (
                      <>Sign in <ArrowRight size={16} /></>
                    )}
                  </motion.button>
                </form>

                {/* Divider */}
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '14px',
                  margin: '28px 0',
                }}>
                  <div style={{ flex: 1, height: '1px', background: colors.border }} />
                  <span style={{ fontSize: '12px', color: colors.textMuted, fontWeight: '500' }}>
                    or continue with
                  </span>
                  <div style={{ flex: 1, height: '1px', background: colors.border }} />
                </div>

                {/* Social login */}
                <div style={{ display: 'flex', gap: '10px', marginBottom: '28px' }}>
                  {[
                    { label: 'Fingerprint', icon: Fingerprint },
                    { label: 'Mobile App', icon: Smartphone },
                  ].map(s => {
                    const Icon = s.icon;
                    return (
                      <motion.button
                        key={s.label}
                        whileHover={{ y: -1, borderColor: colors.blue }}
                        whileTap={{ scale: 0.97 }}
                        style={{
                          flex: 1, padding: '12px',
                          borderRadius: '8px',
                          border: `1px solid ${colors.border}`,
                          background: colors.white,
                          display: 'flex', alignItems: 'center',
                          justifyContent: 'center', gap: '8px',
                          cursor: 'pointer', fontFamily: 'inherit',
                          fontSize: '13px', fontWeight: '600',
                          color: colors.textSecondary,
                          transition: 'all 0.15s',
                        }}
                      >
                        <Icon size={18} color={colors.blue} />
                        {s.label}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Register link */}
                <div style={{ textAlign: 'center' }}>
                  <span style={{ fontSize: '13px', color: colors.textMuted }}>
                    Don't have an account?{' '}
                  </span>
                  <button
                    onClick={() => navigate('/register')}
                    style={{
                      fontSize: '13px', color: colors.blue, fontWeight: '600',
                      background: 'none', border: 'none', cursor: 'pointer',
                      fontFamily: 'inherit',
                    }}
                  >
                    Open an account <ChevronRight size={13} style={{ verticalAlign: 'middle' }} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* ===== 2FA STEP ===== */}
            {step === '2fa' && (
              <motion.div
                key="2fa"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <button
                  onClick={() => { setStep('login'); setError(''); }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '4px',
                    fontSize: '13px', color: colors.blue, fontWeight: '600',
                    background: 'none', border: 'none', cursor: 'pointer',
                    fontFamily: 'inherit', marginBottom: '20px', padding: 0,
                  }}
                >
                  ← Back to sign in
                </button>

                <div style={{
                  width: '56px', height: '56px', borderRadius: '14px',
                  background: colors.lightBlue,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '20px',
                }}>
                  <Smartphone size={26} color={colors.blue} />
                </div>

                <h2 style={{ fontSize: '24px', fontWeight: '700', color: colors.text, margin: '0 0 6px' }}>
                  Two-factor authentication
                </h2>
                <p style={{ fontSize: '14px', color: colors.textMuted, margin: '0 0 28px', lineHeight: 1.5 }}>
                  We sent a 6-digit verification code to your phone ending in ••••47.
                  Enter it below to continue.
                </p>

                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      style={{
                        background: colors.redLight, border: '1px solid #fecaca',
                        borderRadius: '8px', padding: '12px 14px', marginBottom: '18px',
                        display: 'flex', alignItems: 'center', gap: '10px',
                        fontSize: '13px', color: colors.red, fontWeight: '500',
                      }}
                    >
                      <AlertCircle size={16} /> {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                <form onSubmit={handle2FA}>
                  <div style={{ marginBottom: '24px' }}>
                    <label style={{
                      fontSize: '13px', fontWeight: '600', color: colors.text,
                      display: 'block', marginBottom: '6px',
                    }}>
                      Verification code
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      placeholder="000000"
                      value={twoFACode}
                      onChange={e => setTwoFACode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      style={{
                        width: '100%', padding: '16px',
                        borderRadius: '8px', border: `1px solid ${colors.border}`,
                        fontSize: '24px', fontWeight: '700',
                        color: colors.text, fontFamily: "'SF Mono', 'Courier New', monospace",
                        outline: 'none', boxSizing: 'border-box',
                        textAlign: 'center', letterSpacing: '8px',
                        background: colors.white,
                        transition: 'border-color 0.15s, box-shadow 0.15s',
                      }}
                      onFocus={e => {
                        e.currentTarget.style.borderColor = colors.blue;
                        e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0,96,240,0.1)';
                      }}
                      onBlur={e => {
                        e.currentTarget.style.borderColor = colors.border;
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                      autoFocus
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading || twoFACode.length < 6}
                    whileHover={!loading && twoFACode.length >= 6 ? { y: -1 } : {}}
                    whileTap={!loading && twoFACode.length >= 6 ? { scale: 0.98 } : {}}
                    style={{
                      width: '100%', padding: '14px',
                      borderRadius: '8px', border: 'none',
                      background: twoFACode.length < 6 ? colors.border : colors.blue,
                      color: twoFACode.length < 6 ? colors.textMuted : '#fff',
                      fontSize: '15px', fontWeight: '700',
                      cursor: twoFACode.length < 6 ? 'default' : 'pointer',
                      fontFamily: 'inherit',
                      display: 'flex', alignItems: 'center',
                      justifyContent: 'center', gap: '8px',
                      transition: 'all 0.15s',
                    }}
                  >
                    {loading ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        style={{
                          width: '20px', height: '20px',
                          border: '2px solid rgba(255,255,255,0.3)',
                          borderTopColor: '#fff', borderRadius: '50%',
                        }}
                      />
                    ) : (
                      <>Verify & sign in</>
                    )}
                  </motion.button>
                </form>

                <div style={{ textAlign: 'center', marginTop: '20px' }}>
                  <button style={{
                    fontSize: '13px', color: colors.blue, fontWeight: '600',
                    background: 'none', border: 'none', cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}>
                    Didn't receive a code? Resend
                  </button>
                </div>
              </motion.div>
            )}

            {/* ===== FORGOT PASSWORD ===== */}
            {step === 'forgot' && (
              <motion.div
                key="forgot"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <button
                  onClick={() => { setStep('login'); setError(''); setForgotSent(false); }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '4px',
                    fontSize: '13px', color: colors.blue, fontWeight: '600',
                    background: 'none', border: 'none', cursor: 'pointer',
                    fontFamily: 'inherit', marginBottom: '20px', padding: 0,
                  }}
                >
                  ← Back to sign in
                </button>

                {!forgotSent ? (
                  <>
                    <div style={{
                      width: '56px', height: '56px', borderRadius: '14px',
                      background: colors.lightBlue,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      marginBottom: '20px',
                    }}>
                      <Lock size={26} color={colors.blue} />
                    </div>

                    <h2 style={{ fontSize: '24px', fontWeight: '700', color: colors.text, margin: '0 0 6px' }}>
                      Reset your password
                    </h2>
                    <p style={{ fontSize: '14px', color: colors.textMuted, margin: '0 0 28px', lineHeight: 1.5 }}>
                      Enter your email address and we'll send you a link to reset your password.
                    </p>

                    <AnimatePresence>
                      {error && (
                        <motion.div
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          style={{
                            background: colors.redLight, border: '1px solid #fecaca',
                            borderRadius: '8px', padding: '12px 14px', marginBottom: '18px',
                            display: 'flex', alignItems: 'center', gap: '10px',
                            fontSize: '13px', color: colors.red, fontWeight: '500',
                          }}
                        >
                          <AlertCircle size={16} /> {error}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <form onSubmit={handleForgotPassword}>
                      <div style={{ marginBottom: '24px' }}>
                        <label style={{
                          fontSize: '13px', fontWeight: '600', color: colors.text,
                          display: 'block', marginBottom: '6px',
                        }}>
                          Email address
                        </label>
                        <div style={{ position: 'relative' }}>
                          <Mail size={16} color={colors.textMuted} style={{
                            position: 'absolute', left: '14px', top: '50%',
                            transform: 'translateY(-50%)',
                          }} />
                          <input
                            type="email"
                            placeholder="you@example.com"
                            value={forgotEmail}
                            onChange={e => setForgotEmail(e.target.value)}
                            style={{
                              width: '100%', padding: '13px 14px 13px 42px',
                              borderRadius: '8px', border: `1px solid ${colors.border}`,
                              fontSize: '14px', color: colors.text,
                              fontFamily: 'inherit', outline: 'none',
                              boxSizing: 'border-box', background: colors.white,
                              transition: 'border-color 0.15s, box-shadow 0.15s',
                            }}
                            onFocus={e => {
                              e.currentTarget.style.borderColor = colors.blue;
                              e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0,96,240,0.1)';
                            }}
                            onBlur={e => {
                              e.currentTarget.style.borderColor = colors.border;
                              e.currentTarget.style.boxShadow = 'none';
                            }}
                            autoFocus
                          />
                        </div>
                      </div>

                      <motion.button
                        type="submit"
                        disabled={loading}
                        whileHover={!loading ? { y: -1 } : {}}
                        whileTap={!loading ? { scale: 0.98 } : {}}
                        style={{
                          width: '100%', padding: '14px',
                          borderRadius: '8px', border: 'none',
                          background: colors.blue, color: '#fff',
                          fontSize: '15px', fontWeight: '700',
                          cursor: loading ? 'default' : 'pointer',
                          fontFamily: 'inherit',
                          display: 'flex', alignItems: 'center',
                          justifyContent: 'center', gap: '8px',
                        }}
                      >
                        {loading ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            style={{
                              width: '20px', height: '20px',
                              border: '2px solid rgba(255,255,255,0.3)',
                              borderTopColor: '#fff', borderRadius: '50%',
                            }}
                          />
                        ) : 'Send reset link'}
                      </motion.button>
                    </form>
                  </>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{ textAlign: 'center', padding: '20px 0' }}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.1, type: 'spring' }}
                    >
                      <div style={{
                        width: '64px', height: '64px', borderRadius: '50%',
                        background: colors.greenLight,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        margin: '0 auto 18px',
                      }}>
                        <CheckCircle2 size={32} color={colors.green} />
                      </div>
                    </motion.div>
                    <h3 style={{ fontSize: '20px', fontWeight: '700', color: colors.text, margin: '0 0 8px' }}>
                      Check your email
                    </h3>
                    <p style={{ fontSize: '14px', color: colors.textMuted, margin: '0 0 24px', lineHeight: 1.5 }}>
                      We've sent a password reset link to<br />
                      <strong style={{ color: colors.text }}>{forgotEmail}</strong>
                    </p>
                    <button
                      onClick={() => { setStep('login'); setForgotSent(false); setForgotEmail(''); }}
                      style={{
                        padding: '12px 28px', borderRadius: '8px', border: 'none',
                        background: colors.blue, color: '#fff',
                        fontSize: '14px', fontWeight: '600',
                        cursor: 'pointer', fontFamily: 'inherit',
                      }}
                    >
                      Return to sign in
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Security badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: '6px', marginTop: '32px',
              fontSize: '11px', color: colors.textMuted,
            }}
          >
            <Lock size={12} />
            256-bit SSL encrypted · FDIC insured
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default Login;