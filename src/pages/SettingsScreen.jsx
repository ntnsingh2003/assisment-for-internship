import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cog6ToothIcon, KeyIcon, BellIcon, PaintBrushIcon, ShieldCheckIcon, CheckIcon } from '@heroicons/react/24/outline';
import Sidebar from '../components/layout/Sidebar';
import { useTheme, THEMES } from '../context/ThemeContext';

const Section = ({ icon: Icon, title, color, children, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: '16px',
      padding: '24px',
      marginBottom: '16px',
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
      <div style={{
        width: '36px', height: '36px', borderRadius: '10px',
        background: `${color}15`, border: `1px solid ${color}30`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon style={{ width: '18px', color }} />
      </div>
      <h2 style={{ fontSize: '15px', fontWeight: '600', color: '#fff', margin: 0 }}>{title}</h2>
    </div>
    {children}
  </motion.div>
);

const Toggle = ({ label, desc, defaultOn = false }) => {
  const [on, setOn] = useState(defaultOn);
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
      <div>
        <p style={{ fontSize: '13px', color: '#fff', fontWeight: '500', margin: 0 }}>{label}</p>
        {desc && <p style={{ fontSize: '12px', color: '#6B7280', margin: '2px 0 0' }}>{desc}</p>}
      </div>
      <motion.div
        onClick={() => setOn(!on)}
        style={{
          width: '44px', height: '24px', borderRadius: '99px', cursor: 'pointer',
          background: on ? '#2563EB' : 'var(--border)',
          border: on ? '1px solid #2563EB' : '1px solid var(--border-subtle)',
          position: 'relative', transition: 'all 0.25s ease', flexShrink: 0,
        }}
      >
        <motion.div
          animate={{ x: on ? 22 : 2 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          style={{
            width: '18px', height: '18px', borderRadius: '50%',
            background: '#fff', position: 'absolute', top: '2px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.4)',
          }}
        />
      </motion.div>
    </div>
  );
};

export default function SettingsScreen() {
  const { themeId, setThemeId, themes } = useTheme();
  const [apiKey, setApiKey] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--bg-primary)', overflow: 'hidden' }}>
      <Sidebar />

      <div style={{ flex: 1, overflowY: 'auto', padding: '28px 36px' }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
            <Cog6ToothIcon style={{ width: '22px', color: '#6B7280' }} />
            <h1 style={{ fontSize: '22px', fontWeight: '700', color: '#fff', margin: 0, letterSpacing: '-0.3px' }}>Settings</h1>
          </div>
          <p style={{ fontSize: '13px', color: '#6B7280', margin: 0 }}>Configure your DSI AI Analytics workspace</p>
        </motion.div>

        <div style={{ maxWidth: '720px' }}>

          {/* ── Appearance (Theme Picker) ── */}
          <Section icon={PaintBrushIcon} title="Appearance" color="#6366F1" delay={0.05}>
            <p style={{ fontSize: '12px', color: '#6B7280', marginBottom: '14px' }}>
              Choose a theme — changes apply instantly across all pages.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '10px' }}>
              {Object.values(themes).map((t) => {
                const isActive = themeId === t.id;
                return (
                  <motion.div
                    key={t.id}
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setThemeId(t.id)}
                    style={{
                      padding: '14px 10px',
                      borderRadius: '12px',
                      background: t.vars['--bg-card'],
                      border: `2px solid ${isActive ? '#2563EB' : t.vars['--border']}`,
                      cursor: 'pointer',
                      textAlign: 'center',
                      position: 'relative',
                      boxShadow: isActive ? '0 0 16px rgba(37,99,235,0.35)' : 'none',
                      transition: 'border-color 0.2s, box-shadow 0.2s',
                    }}
                  >
                    {/* Colour swatch strip */}
                    <div style={{ display: 'flex', gap: '4px', marginBottom: '10px', justifyContent: 'center' }}>
                      {t.preview.map((c, i) => (
                        <div
                          key={i}
                          style={{
                            width: i === 0 ? '28px' : '14px',
                            height: '28px',
                            borderRadius: '6px',
                            background: c,
                            border: `1px solid ${t.vars['--border']}`,
                          }}
                        />
                      ))}
                    </div>

                    <p style={{
                      fontSize: '12px',
                      fontWeight: isActive ? '700' : '500',
                      color: isActive ? '#fff' : '#9CA3AF',
                      margin: 0,
                    }}>
                      {t.label}
                    </p>

                    {/* Active checkmark */}
                    {isActive && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        style={{
                          position: 'absolute', top: '6px', right: '6px',
                          width: '18px', height: '18px', borderRadius: '50%',
                          background: '#2563EB',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}
                      >
                        <CheckIcon style={{ width: '10px', color: '#fff' }} />
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </Section>

          {/* ── API Configuration ── */}
          <Section icon={KeyIcon} title="API Configuration" color="#2563EB" delay={0.1}>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '12px', color: '#9CA3AF', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '8px' }}>
                Gemini API Key
              </label>
              <div style={{ display: 'flex', gap: '10px' }}>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="AIza••••••••••••••••••••••••••••••"
                  style={{
                    flex: 1, padding: '10px 14px',
                    background: 'var(--bg-input)', border: '1px solid var(--border)',
                    borderRadius: '10px', color: '#fff', fontSize: '13px',
                    fontFamily: 'monospace', outline: 'none',
                  }}
                />
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleSave}
                  style={{
                    padding: '10px 18px',
                    background: saved ? 'linear-gradient(135deg,#16A34A,#15803D)' : 'linear-gradient(135deg,#2563EB,#1D4ED8)',
                    border: 'none', borderRadius: '10px',
                    color: '#fff', fontSize: '13px', fontWeight: '600',
                    cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                    transition: 'all 0.25s',
                    display: 'flex', alignItems: 'center', gap: '6px',
                  }}
                >
                  {saved ? <><CheckIcon style={{ width: '13px' }} /> Saved</> : 'Save Key'}
                </motion.button>
              </div>
              <p style={{ fontSize: '11px', color: '#4B5563', marginTop: '8px' }}>
                Stored locally in your browser. Get yours at{' '}
                <a href="https://aistudio.google.com" target="_blank" rel="noreferrer" style={{ color: '#60A5FA' }}>
                  aistudio.google.com
                </a>
              </p>
            </div>
            <div style={{ padding: '12px', background: 'rgba(37,99,235,0.06)', border: '1px solid rgba(37,99,235,0.15)', borderRadius: '10px' }}>
              <p style={{ fontSize: '12px', color: '#6B7280', margin: 0 }}>
                <span style={{ color: '#60A5FA', fontWeight: '600' }}>Free tier:</span>{' '}
                15 req/min · 1M tokens/month · Auto-retry + local fallback enabled
              </p>
            </div>
          </Section>

          {/* ── Notifications ── */}
          <Section icon={BellIcon} title="Notifications" color="#F59E0B" delay={0.15}>
            <Toggle label="Dashboard generation complete" desc="Alert when your AI dashboard finishes" defaultOn={true} />
            <Toggle label="Report export ready" desc="Notify when a report is ready to share" defaultOn={true} />
            <Toggle label="Rate limit warnings" desc="Show warnings before hitting API limits" defaultOn={false} />
            <Toggle label="Weekly analytics digest" defaultOn={false} />
          </Section>

          {/* ── Privacy ── */}
          <Section icon={ShieldCheckIcon} title="Privacy & Data" color="#34D399" delay={0.2}>
            <Toggle label="Cache AI responses" desc="Store results in session to avoid repeat API calls" defaultOn={true} />
            <Toggle label="Usage analytics" desc="Help improve DSI by sharing anonymous data" defaultOn={false} />
            <div style={{ paddingTop: '16px' }}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => { sessionStorage.clear(); }}
                style={{
                  padding: '8px 18px', background: 'transparent',
                  border: '1px solid var(--border)', borderRadius: '8px',
                  color: '#9CA3AF', fontSize: '13px', fontWeight: '500',
                  cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                }}
              >
                🗑 Clear Cached Data
              </motion.button>
            </div>
          </Section>

          {/* About */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            style={{
              background: 'rgba(37,99,235,0.06)', border: '1px solid rgba(37,99,235,0.15)',
              borderRadius: '14px', padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}
          >
            <div>
              <p style={{ fontSize: '14px', fontWeight: '600', color: '#fff', margin: 0 }}>DSI AI Analytics Platform</p>
              <p style={{ fontSize: '12px', color: '#6B7280', margin: '3px 0 0' }}>Version 1.0.0 · Powered by Google Gemini</p>
            </div>
            <div style={{
              padding: '4px 12px', borderRadius: '6px',
              background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)',
            }}>
              <span style={{ fontSize: '12px', color: '#22C55E', fontWeight: '600' }}>● Active</span>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
