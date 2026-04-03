import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Shield, Eye, EyeOff, Mail, Lock, User, Phone, MapPin,
  ArrowRight, ArrowLeft, CheckCircle2, AlertCircle,
  ChevronRight, Calendar, Building2, CreditCard, Check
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

function Register() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    ssn: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    password: '',
    confirmPassword: '',
    accountType: 'checking',
  });

  const update = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

  const totalSteps = 4;

  const passwordStrength = () => {
    const p = form.password;
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[a-z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    return score;
  };

  const strengthLabel = () => {
    const s = passwordStrength();
    if (s <= 1) return { label: 'Weak', color: colors.red };
    if (s <= 2) return { label: 'Fair', color: '#d97706' };
    if (s <= 3) return { label: 'Good', color: '#d4760a' };
    if (s <= 4) return { label: 'Strong', color: colors.green };
    return { label: 'Very Strong', color: colors.green };
  };

  const validateStep = () => {
    setError('');
    if (step === 1) {
      if (!form.firstName || !form.lastName || !form.email) {
        setError('Please fill in all required fields.');
        return false;
      }
      if (!/\S+@\S+\.\S+/.test(form.email)) {
        setError('Please enter a valid email address.');
        return false;
      }
    }
    if (step === 2) {
      if (!form.dateOfBirth || !form.phone) {
        setError('Please fill in all required fields.');
        return false;
      }
    }
    if (step === 3) {
      if (!form.address || !form.city || !form.state || !form.zip) {
        setError('Please fill in your full address.');
        return false;
      }
    }
    if (step === 4) {
      if (form.password.length < 8) {
        setError('Password must be at least 8 characters.');
        return false;
      }
      if (form.password !== form.confirmPassword) {
        setError('Passwords do not match.');
        return false;
      }
      if (!agreed) {
        setError('Please agree to the terms and conditions.');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateStep()) return;
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(5); // success
    }, 2500);
  };

  const InputField = ({ label, value, field, placeholder, type = 'text', icon: Icon, required = true, half = false }) => (
    <div style={{ marginBottom: '16px', flex: half ? 1 : undefined }}>
      <label style={{
        fontSize: '13px', fontWeight: '600', color: colors.text,
        display: 'block', marginBottom: '5px',
      }}>
        {label} {required && <span style={{ color: colors.red }}>*</span>}
      </label>
      <div style={{ position: 'relative' }}>
        {Icon && (
          <Icon size={15} color={colors.textMuted} style={{
            position: 'absolute', left: '13px', top: '50%',
            transform: 'translateY(-50%)',
          }} />
        )}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={e => update(field, e.target.value)}
          style={{
            width: '100%',
            padding: Icon ? '12px 14px 12px 40px' : '12px 14px',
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
  );

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    }}>
      {/* LEFT PANEL */}
      <div style={{
        width: '440px', minWidth: '440px',
        background: `linear-gradient(160deg, ${colors.deepNavy} 0%, #0b1d3a 40%, ${colors.darkBlue} 100%)`,
        display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between', padding: '48px',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: `
            radial-gradient(ellipse at 30% 20%, rgba(0,96,240,0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 80%, rgba(0,96,240,0.08) 0%, transparent 50%)
          `,
          pointerEvents: 'none',
        }} />

        {/* Logo */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: '48px', height: '48px', borderRadius: '14px',
              background: 'linear-gradient(135deg, #0060f0, #003caa)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(0,96,240,0.4)',
            }}>
              <Shield size={24} color="#fff" strokeWidth={2.2} />
            </div>
            <div>
              <div style={{ fontSize: '22px', fontWeight: '800', color: '#fff' }}>Nova Bank</div>
              <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', fontWeight: '700', letterSpacing: '2px' }}>MEMBER FDIC</div>
            </div>
          </div>
        </motion.div>

        {/* Middle */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#fff', lineHeight: 1.2, margin: '0 0 16px' }}>
            Open your<br /><span style={{ color: '#60a5fa' }}>free account</span>
          </h2>
          <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, margin: '0 0 32px' }}>
            Join millions of customers who trust Nova Bank for their everyday banking needs.
          </p>

          {/* Steps */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { num: 1, label: 'Personal Information' },
              { num: 2, label: 'Identity Verification' },
              { num: 3, label: 'Address Details' },
              { num: 4, label: 'Security Setup' },
            ].map(s => {
              const completed = step > s.num;
              const active = step === s.num;
              return (
                <div key={s.num} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '28px', height: '28px', borderRadius: '50%',
                    background: completed ? colors.green : active ? colors.blue : 'rgba(255,255,255,0.08)',
                    border: `2px solid ${completed ? colors.green : active ? colors.blue : 'rgba(255,255,255,0.15)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '11px', fontWeight: '700',
                    color: completed || active ? '#fff' : 'rgba(255,255,255,0.3)',
                    transition: 'all 0.3s',
                  }}>
                    {completed ? <Check size={14} /> : s.num}
                  </div>
                  <span style={{
                    fontSize: '13px', fontWeight: active ? '600' : '500',
                    color: active ? '#fff' : 'rgba(255,255,255,0.4)',
                    transition: 'all 0.3s',
                  }}>
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)', marginBottom: '20px' }} />
          <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.25)' }}>© 2025 Nova Bank, N.A.</div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div style={{
        flex: 1, display: 'flex', alignItems: 'center',
        justifyContent: 'center', background: colors.bg, padding: '48px',
        overflowY: 'auto',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ width: '100%', maxWidth: '480px' }}
        >
          <AnimatePresence mode="wait">
            {/* STEP 1: Personal Info */}
            {step === 1 && (
              <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div style={{ marginBottom: '28px' }}>
                  <div style={{ fontSize: '12px', color: colors.blue, fontWeight: '700', marginBottom: '4px' }}>STEP 1 OF 4</div>
                  <h2 style={{ fontSize: '24px', fontWeight: '700', color: colors.text, margin: '0 0 6px' }}>Personal Information</h2>
                  <p style={{ fontSize: '14px', color: colors.textMuted, margin: 0 }}>Let's start with the basics</p>
                </div>

                <AnimatePresence>
                  {error && (
                    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                      style={{ background: colors.redLight, border: '1px solid #fecaca', borderRadius: '8px', padding: '12px 14px', marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: colors.red, fontWeight: '500' }}>
                      <AlertCircle size={16} /> {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div style={{ display: 'flex', gap: '12px' }}>
                  <InputField label="First name" value={form.firstName} field="firstName" placeholder="John" icon={User} half />
                  <InputField label="Last name" value={form.lastName} field="lastName" placeholder="Smith" half />
                </div>
                <InputField label="Email address" value={form.email} field="email" placeholder="john@example.com" type="email" icon={Mail} />
              </motion.div>
            )}

            {/* STEP 2: Identity */}
            {step === 2 && (
              <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div style={{ marginBottom: '28px' }}>
                  <div style={{ fontSize: '12px', color: colors.blue, fontWeight: '700', marginBottom: '4px' }}>STEP 2 OF 4</div>
                  <h2 style={{ fontSize: '24px', fontWeight: '700', color: colors.text, margin: '0 0 6px' }}>Identity Verification</h2>
                  <p style={{ fontSize: '14px', color: colors.textMuted, margin: 0 }}>Required by federal regulations</p>
                </div>

                <AnimatePresence>
                  {error && (
                    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                      style={{ background: colors.redLight, border: '1px solid #fecaca', borderRadius: '8px', padding: '12px 14px', marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: colors.red, fontWeight: '500' }}>
                      <AlertCircle size={16} /> {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                <InputField label="Phone number" value={form.phone} field="phone" placeholder="(555) 123-4567" icon={Phone} />
                <InputField label="Date of birth" value={form.dateOfBirth} field="dateOfBirth" placeholder="MM/DD/YYYY" type="date" icon={Calendar} />
                <InputField label="Social Security Number" value={form.ssn} field="ssn" placeholder="XXX-XX-XXXX" required={false} icon={Lock} />

                <div style={{
                  background: colors.lightBlue, border: '1px solid #bfdbfe', borderRadius: '8px',
                  padding: '12px 14px', display: 'flex', gap: '10px', alignItems: 'flex-start',
                  fontSize: '12px', color: colors.darkBlue, lineHeight: 1.5,
                }}>
                  <Shield size={16} color={colors.blue} style={{ flexShrink: 0, marginTop: '1px' }} />
                  Your information is encrypted and protected. We use it only for identity verification as required by law.
                </div>
              </motion.div>
            )}

            {/* STEP 3: Address */}
            {step === 3 && (
              <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div style={{ marginBottom: '28px' }}>
                  <div style={{ fontSize: '12px', color: colors.blue, fontWeight: '700', marginBottom: '4px' }}>STEP 3 OF 4</div>
                  <h2 style={{ fontSize: '24px', fontWeight: '700', color: colors.text, margin: '0 0 6px' }}>Address Details</h2>
                  <p style={{ fontSize: '14px', color: colors.textMuted, margin: 0 }}>Where should we send your card?</p>
                </div>

                <AnimatePresence>
                  {error && (
                    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                      style={{ background: colors.redLight, border: '1px solid #fecaca', borderRadius: '8px', padding: '12px 14px', marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: colors.red, fontWeight: '500' }}>
                      <AlertCircle size={16} /> {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                <InputField label="Street address" value={form.address} field="address" placeholder="123 Main Street" icon={MapPin} />
                <InputField label="City" value={form.city} field="city" placeholder="New York" icon={Building2} />
                <div style={{ display: 'flex', gap: '12px' }}>
                  <InputField label="State" value={form.state} field="state" placeholder="NY" half />
                  <InputField label="ZIP code" value={form.zip} field="zip" placeholder="10001" half />
                </div>

                {/* Account type */}
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ fontSize: '13px', fontWeight: '600', color: colors.text, display: 'block', marginBottom: '8px' }}>
                    Account type
                  </label>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    {[
                      { id: 'checking', label: 'Checking', icon: CreditCard, desc: 'Everyday spending' },
                      { id: 'savings', label: 'Savings', icon: Building2, desc: 'Earn interest' },
                    ].map(t => {
                      const Icon = t.icon;
                      const selected = form.accountType === t.id;
                      return (
                        <div key={t.id} onClick={() => update('accountType', t.id)}
                          style={{
                            flex: 1, padding: '14px', borderRadius: '8px',
                            border: `2px solid ${selected ? colors.blue : colors.border}`,
                            background: selected ? colors.lightBlue : colors.white,
                            cursor: 'pointer', transition: 'all 0.15s',
                          }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                            <Icon size={16} color={selected ? colors.blue : colors.textMuted} />
                            <span style={{ fontSize: '14px', fontWeight: '600', color: selected ? colors.blue : colors.text }}>{t.label}</span>
                          </div>
                          <div style={{ fontSize: '11px', color: colors.textMuted }}>{t.desc}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 4: Security */}
            {step === 4 && (
              <motion.div key="s4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div style={{ marginBottom: '28px' }}>
                  <div style={{ fontSize: '12px', color: colors.blue, fontWeight: '700', marginBottom: '4px' }}>STEP 4 OF 4</div>
                  <h2 style={{ fontSize: '24px', fontWeight: '700', color: colors.text, margin: '0 0 6px' }}>Set Up Security</h2>
                  <p style={{ fontSize: '14px', color: colors.textMuted, margin: 0 }}>Create a strong password for your account</p>
                </div>

                <AnimatePresence>
                  {error && (
                    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                      style={{ background: colors.redLight, border: '1px solid #fecaca', borderRadius: '8px', padding: '12px 14px', marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: colors.red, fontWeight: '500' }}>
                      <AlertCircle size={16} /> {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Password */}
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ fontSize: '13px', fontWeight: '600', color: colors.text, display: 'block', marginBottom: '5px' }}>
                    Password <span style={{ color: colors.red }}>*</span>
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Lock size={15} color={colors.textMuted} style={{ position: 'absolute', left: '13px', top: '50%', transform: 'translateY(-50%)' }} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Minimum 8 characters"
                      value={form.password}
                      onChange={e => update('password', e.target.value)}
                      style={{
                        width: '100%', padding: '12px 44px 12px 40px', borderRadius: '8px',
                        border: `1px solid ${colors.border}`, fontSize: '14px', color: colors.text,
                        fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box',
                        background: colors.white, transition: 'border-color 0.15s, box-shadow 0.15s',
                      }}
                      onFocus={e => { e.currentTarget.style.borderColor = colors.blue; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0,96,240,0.1)'; }}
                      onBlur={e => { e.currentTarget.style.borderColor = colors.border; e.currentTarget.style.boxShadow = 'none'; }}
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                      style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'flex' }}>
                      {showPassword ? <EyeOff size={16} color={colors.textMuted} /> : <Eye size={16} color={colors.textMuted} />}
                    </button>
                  </div>
                  {/* Strength bar */}
                  {form.password && (
                    <div style={{ marginTop: '8px' }}>
                      <div style={{ display: 'flex', gap: '4px', marginBottom: '4px' }}>
                        {[1, 2, 3, 4, 5].map(i => (
                          <div key={i} style={{
                            flex: 1, height: '3px', borderRadius: '2px',
                            background: passwordStrength() >= i ? strengthLabel().color : colors.borderLight,
                            transition: 'background 0.2s',
                          }} />
                        ))}
                      </div>
                      <div style={{ fontSize: '11px', color: strengthLabel().color, fontWeight: '600' }}>
                        {strengthLabel().label}
                      </div>
                    </div>
                  )}
                </div>

                {/* Confirm Password */}
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ fontSize: '13px', fontWeight: '600', color: colors.text, display: 'block', marginBottom: '5px' }}>
                    Confirm password <span style={{ color: colors.red }}>*</span>
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Lock size={15} color={colors.textMuted} style={{ position: 'absolute', left: '13px', top: '50%', transform: 'translateY(-50%)' }} />
                    <input
                      type="password"
                      placeholder="Re-enter your password"
                      value={form.confirmPassword}
                      onChange={e => update('confirmPassword', e.target.value)}
                      style={{
                        width: '100%', padding: '12px 14px 12px 40px', borderRadius: '8px',
                        border: `1px solid ${form.confirmPassword && form.confirmPassword !== form.password ? colors.red : colors.border}`,
                        fontSize: '14px', color: colors.text, fontFamily: 'inherit', outline: 'none',
                        boxSizing: 'border-box', background: colors.white,
                        transition: 'border-color 0.15s, box-shadow 0.15s',
                      }}
                      onFocus={e => { e.currentTarget.style.borderColor = colors.blue; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0,96,240,0.1)'; }}
                      onBlur={e => { e.currentTarget.style.borderColor = form.confirmPassword && form.confirmPassword !== form.password ? colors.red : colors.border; e.currentTarget.style.boxShadow = 'none'; }}
                    />
                    {form.confirmPassword && form.confirmPassword === form.password && (
                      <CheckCircle2 size={16} color={colors.green} style={{ position: 'absolute', right: '13px', top: '50%', transform: 'translateY(-50%)' }} />
                    )}
                  </div>
                </div>

                {/* Terms */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '8px' }}>
                  <div onClick={() => setAgreed(!agreed)}
                    style={{
                      width: '18px', height: '18px', minWidth: '18px', borderRadius: '4px',
                      border: `2px solid ${agreed ? colors.blue : colors.border}`,
                      background: agreed ? colors.blue : colors.white,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      cursor: 'pointer', transition: 'all 0.15s', marginTop: '2px',
                    }}>
                    {agreed && <Check size={12} color="#fff" strokeWidth={3} />}
                  </div>
                  <span style={{ fontSize: '12px', color: colors.textSecondary, lineHeight: 1.5 }}>
                    I agree to Nova Bank's{' '}
                    <a href="#" style={{ color: colors.blue, textDecoration: 'none', fontWeight: '600' }}>Terms of Service</a>,{' '}
                    <a href="#" style={{ color: colors.blue, textDecoration: 'none', fontWeight: '600' }}>Privacy Policy</a>, and{' '}
                    <a href="#" style={{ color: colors.blue, textDecoration: 'none', fontWeight: '600' }}>Electronic Communications Agreement</a>.
                  </span>
                </div>
              </motion.div>
            )}

            {/* SUCCESS */}
            {step === 5 && (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                style={{ textAlign: 'center', padding: '20px 0' }}>
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }}>
                  <div style={{
                    width: '72px', height: '72px', borderRadius: '50%', background: colors.greenLight,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 22px',
                  }}>
                    <CheckCircle2 size={36} color={colors.green} />
                  </div>
                </motion.div>
                <h2 style={{ fontSize: '26px', fontWeight: '700', color: colors.text, margin: '0 0 8px' }}>
                  Welcome to Nova Bank!
                </h2>
                <p style={{ fontSize: '14px', color: colors.textMuted, margin: '0 0 8px', lineHeight: 1.5 }}>
                  Your account has been created successfully.
                </p>
                <p style={{ fontSize: '13px', color: colors.textMuted, margin: '0 0 32px' }}>
                  Account: Nova {form.accountType === 'checking' ? 'Checking' : 'Savings'} · {form.firstName} {form.lastName}
                </p>
                <motion.button
                  whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/login')}
                  style={{
                    padding: '14px 36px', borderRadius: '8px', border: 'none',
                    background: colors.blue, color: '#fff', fontSize: '15px', fontWeight: '700',
                    cursor: 'pointer', fontFamily: 'inherit',
                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                    boxShadow: '0 2px 8px rgba(0,96,240,0.25)',
                  }}>
                  Sign in to your account <ArrowRight size={16} />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* NAVIGATION BUTTONS */}
          {step <= 4 && (
            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              {step > 1 && (
                <motion.button whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}
                  onClick={() => { setStep(step - 1); setError(''); }}
                  style={{
                    flex: 1, padding: '13px', borderRadius: '8px',
                    border: `1px solid ${colors.border}`, background: colors.white,
                    color: colors.textSecondary, fontSize: '14px', fontWeight: '600',
                    cursor: 'pointer', fontFamily: 'inherit',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                  }}>
                  <ArrowLeft size={16} /> Back
                </motion.button>
              )}
              <motion.button
                whileHover={!loading ? { y: -1 } : {}}
                whileTap={!loading ? { scale: 0.98 } : {}}
                onClick={handleNext}
                disabled={loading}
                style={{
                  flex: 2, padding: '13px', borderRadius: '8px',
                  border: 'none', background: colors.blue, color: '#fff',
                  fontSize: '14px', fontWeight: '700',
                  cursor: loading ? 'default' : 'pointer',
                  fontFamily: 'inherit',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  boxShadow: '0 2px 8px rgba(0,96,240,0.25)',
                }}>
                {loading ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    style={{ width: '20px', height: '20px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%' }} />
                ) : step === 4 ? (
                  <>Create account</>
                ) : (
                  <>Continue <ArrowRight size={16} /></>
                )}
              </motion.button>
            </div>
          )}

          {/* Login link */}
          {step <= 4 && (
            <div style={{ textAlign: 'center', marginTop: '24px' }}>
              <span style={{ fontSize: '13px', color: colors.textMuted }}>Already have an account? </span>
              <button onClick={() => navigate('/login')}
                style={{ fontSize: '13px', color: colors.blue, fontWeight: '600', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>
                Sign in <ChevronRight size={13} style={{ verticalAlign: 'middle' }} />
              </button>
            </div>
          )}

          {/* Security badge */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginTop: '28px', fontSize: '11px', color: colors.textMuted }}>
            <Lock size={12} /> 256-bit SSL encrypted · FDIC insured
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default Register;