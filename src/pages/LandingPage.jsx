import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { useNavigate as useNav } from 'react-router-dom';
import { SparklesIcon, ArrowRightIcon, ArrowLeftIcon, XMarkIcon, PlayIcon } from '@heroicons/react/24/solid';
import {
  ChatBubbleLeftRightIcon,
  ChartBarIcon,
  DocumentChartBarIcon,
  ShareIcon,
} from '@heroicons/react/24/outline';

const features = [
  {
    icon: ChatBubbleLeftRightIcon,
    title: 'Conversational Analytics',
    desc: 'Ask questions in plain English. No SQL, no complex queries — just natural conversation.',
    color: '#2563EB',
  },
  {
    icon: ChartBarIcon,
    title: 'Instant Dashboard Generation',
    desc: 'AI-generated dashboards appear in seconds, tailored to your exact business question.',
    color: '#6366F1',
  },
  {
    icon: DocumentChartBarIcon,
    title: 'Auto Report Creation',
    desc: 'Professional reports with insights, recommendations, and executive summaries — instantly.',
    color: '#0EA5E9',
  },
  {
    icon: ShareIcon,
    title: 'Shareable Live Links',
    desc: 'Share dashboards with stakeholders via a single link. No login required.',
    color: '#8B5CF6',
  },
];

const steps = [
  { num: '01', label: 'Ask Question', desc: 'Type any business question in natural language', icon: '💬' },
  { num: '02', label: 'AI Analyzes', desc: 'Gemini AI processes and structures your data', icon: '🤖' },
  { num: '03', label: 'Dashboard Created', desc: 'KPIs, charts, and insights generated instantly', icon: '📊' },
  { num: '04', label: 'Share Insights', desc: 'Export and share with your team instantly', icon: '🚀' },
];

// ── Demo Modal Slides ──────────────────────────────────────────────────────
const demoSlides = [
  {
    id: 'chat',
    label: 'Conversational Analytics',
    icon: '💬',
    color: '#2563EB',
    desc: 'Just type any business question in plain English. No SQL, no code — Gemini AI understands you.',
    visual: 'chat',
  },
  {
    id: 'dashboard',
    label: 'Instant Dashboard',
    icon: '📊',
    color: '#6366F1',
    desc: 'An AI-generated dashboard with KPIs, charts and insights appears in seconds, tailored to your question.',
    visual: 'dashboard',
  },
  {
    id: 'report',
    label: 'Auto Report Creation',
    icon: '📋',
    color: '#0EA5E9',
    desc: 'One click generates a professional PDF-ready report with executive summary, insights and recommendations.',
    visual: 'report',
  },
  {
    id: 'share',
    label: 'Shareable Live Links',
    icon: '🔗',
    color: '#8B5CF6',
    desc: 'Share your dashboard with any stakeholder via a public link. No login required — just paste and go.',
    visual: 'share',
  },
];

function DemoChatVisual() {
  const msgs = [
    { role: 'user', text: 'Show me Q1 2026 sales performance' },
    { role: 'ai', text: 'Analyzing your sales data…' },
    { role: 'ai', text: '✅ Dashboard generated! Revenue ↑ 24%, Orders: 8,420, Conversion: 3.8%' },
  ];
  const [visible, setVisible] = useState(0);
  useEffect(() => {
    if (visible >= msgs.length) return;
    const t = setTimeout(() => setVisible(v => v + 1), 900);
    return () => clearTimeout(t);
  }, [visible]);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', padding: '8px 0' }}>
      {msgs.slice(0, visible).map((m, i) => (
        <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          style={{
            alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
            maxWidth: '80%',
            background: m.role === 'user'
              ? 'linear-gradient(135deg,#2563EB,#1D4ED8)'
              : '#1F2937',
            color: '#fff',
            padding: '10px 14px',
            borderRadius: m.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
            fontSize: '13px',
            lineHeight: 1.5,
          }}>{m.text}</motion.div>
      ))}
      {visible < msgs.length && (
        <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1 }}
          style={{ alignSelf: 'flex-start', background: '#1F2937', borderRadius: '12px', padding: '10px 16px', fontSize: '20px', letterSpacing: '4px', color: '#6B7280' }}>···</motion.div>
      )}
    </div>
  );
}

function DemoDashboardVisual() {
  const bars = [45, 70, 55, 88, 75, 95, 80];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '8px' }}>
        {[['💰','$2.4M','Revenue'],['📈','+24%','Growth'],['🛒','8,420','Orders'],['🎯','3.8%','Conv.']].map(([ico,val,lbl]) => (
          <motion.div key={lbl} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}
            style={{ background: '#0D131F', border: '1px solid #1F2937', borderRadius: '8px', padding: '10px', textAlign: 'center' }}>
            <div style={{ fontSize: '16px' }}>{ico}</div>
            <div style={{ fontSize: '15px', fontWeight: '700', color: '#fff' }}>{val}</div>
            <div style={{ fontSize: '10px', color: '#6B7280' }}>{lbl}</div>
          </motion.div>
        ))}
      </div>
      <div style={{ background: '#0D131F', border: '1px solid #1F2937', borderRadius: '8px', padding: '12px', display: 'flex', alignItems: 'flex-end', gap: '6px', height: '100px' }}>
        {bars.map((h, i) => (
          <motion.div key={i}
            initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: 0.15 + i * 0.07, duration: 0.5 }}
            style={{ flex: 1, background: `rgba(37,99,235,${0.3 + i * 0.1})`, borderRadius: '4px 4px 0 0' }} />
        ))}
      </div>
    </div>
  );
}

function DemoReportVisual() {
  const rows = ['Executive Summary', 'Revenue Analysis', 'Key Insights', 'Recommendations', 'Appendix'];
  return (
    <div style={{ background: '#0D131F', border: '1px solid #1F2937', borderRadius: '10px', padding: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
        <div style={{ fontSize: '20px' }}>📋</div>
        <div style={{ fontSize: '13px', fontWeight: '700', color: '#fff' }}>Q1 2026 Business Report</div>
        <div style={{ marginLeft: 'auto', padding: '2px 8px', background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.4)', borderRadius: '6px', fontSize: '10px', color: '#22C55E', fontWeight: '600' }}>READY</div>
      </div>
      {rows.map((r, i) => (
        <motion.div key={r} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.12 }}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '7px 10px', background: '#111827', borderRadius: '6px' }}>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#2563EB', flexShrink: 0 }} />
          <span style={{ fontSize: '12px', color: '#9CA3AF' }}>{r}</span>
          <div style={{ marginLeft: 'auto', width: `${60 + i * 8}%`, maxWidth: '120px', height: '4px', background: '#1F2937', borderRadius: '2px', overflow: 'hidden' }}>
            <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ delay: 0.2 + i * 0.12, duration: 0.5 }}
              style={{ height: '100%', background: 'linear-gradient(90deg,#2563EB,#6366F1)', borderRadius: '2px' }} />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function DemoShareVisual() {
  const [copied, setCopied] = useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div style={{ background: '#0D131F', border: '1px solid #1F2937', borderRadius: '10px', padding: '14px' }}>
        <div style={{ fontSize: '11px', color: '#6B7280', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Public share link</div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <div style={{ flex: 1, background: '#111827', border: '1px solid #374151', borderRadius: '6px', padding: '8px 10px', fontSize: '11px', color: '#60A5FA', fontFamily: 'monospace', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>https://dsi.app/report/abc123</div>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1800); }}
            style={{ padding: '7px 14px', background: copied ? 'rgba(34,197,94,0.15)' : 'linear-gradient(135deg,#2563EB,#1D4ED8)', border: copied ? '1px solid rgba(34,197,94,0.5)' : 'none', borderRadius: '6px', color: copied ? '#22C55E' : '#fff', fontSize: '12px', fontWeight: '600', cursor: 'pointer', fontFamily: 'Inter,sans-serif', flexShrink: 0 }}>
            {copied ? '✓ Copied!' : 'Copy'}
          </motion.button>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
        {[['👤 Stakeholder A','Viewed 2 min ago'],['👤 Marketing Team','Viewed 5 min ago']].map(([name, time]) => (
          <div key={name} style={{ background: '#0D131F', border: '1px solid #1F2937', borderRadius: '8px', padding: '10px' }}>
            <div style={{ fontSize: '13px', color: '#fff', marginBottom: '2px' }}>{name}</div>
            <div style={{ fontSize: '11px', color: '#22C55E' }}>{time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SlideVisual({ visual }) {
  if (visual === 'chat') return <DemoChatVisual />;
  if (visual === 'dashboard') return <DemoDashboardVisual />;
  if (visual === 'report') return <DemoReportVisual />;
  if (visual === 'share') return <DemoShareVisual />;
  return null;
}

function DemoModal({ onClose }) {
  const [slide, setSlide] = useState(0);
  const [dir, setDir] = useState(1);
  const timerRef = useRef(null);

  const go = (next) => {
    setDir(next > slide ? 1 : -1);
    setSlide(next);
  };

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setDir(1);
      setSlide(s => (s + 1) % demoSlides.length);
    }, 5000);
    return () => clearInterval(timerRef.current);
  }, []);

  const s = demoSlides[slide];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(0,0,0,0.75)',
        backdropFilter: 'blur(8px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '24px',
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: '700px',
          background: '#0B0F19',
          border: '1px solid #1F2937',
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: '0 40px 100px rgba(0,0,0,0.7), 0 0 60px rgba(37,99,235,0.15)',
          fontFamily: 'Inter, sans-serif',
        }}
      >
        {/* Modal header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid #1F2937',
          display: 'flex', alignItems: 'center', gap: '12px',
          background: 'rgba(17,24,39,0.6)',
        }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '10px',
            background: 'linear-gradient(135deg,#2563EB,#1D4ED8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 16px rgba(37,99,235,0.4)',
          }}>
            <PlayIcon style={{ width: '16px', color: '#fff', marginLeft: '2px' }} />
          </div>
          <div style={{ flex: 1 }}>
            <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#fff', margin: 0 }}>DSI Feature Tour</h2>
            <p style={{ fontSize: '12px', color: '#6B7280', margin: 0 }}>See everything DSI can do in 60 seconds</p>
          </div>
          <motion.button whileHover={{ scale: 1.1, background: '#1F2937' }} whileTap={{ scale: 0.9 }}
            onClick={onClose}
            style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'transparent', border: '1px solid #1F2937', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <XMarkIcon style={{ width: '16px', color: '#9CA3AF' }} />
          </motion.button>
        </div>

        {/* Step tabs */}
        <div style={{ display: 'flex', gap: '6px', padding: '16px 24px 0', borderBottom: '1px solid #1F2937', paddingBottom: '0' }}>
          {demoSlides.map((ds, i) => (
            <button key={ds.id}
              onClick={() => { clearInterval(timerRef.current); go(i); }}
              style={{
                flex: 1, padding: '10px 4px', background: 'none',
                border: 'none', borderBottom: i === slide ? `2px solid ${s.color}` : '2px solid transparent',
                color: i === slide ? '#fff' : '#6B7280',
                fontSize: '11px', fontWeight: '600', cursor: 'pointer',
                fontFamily: 'Inter, sans-serif', transition: 'all 0.2s',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
              }}>
              <span style={{ fontSize: '18px' }}>{ds.icon}</span>
              <span style={{ whiteSpace: 'nowrap' }}>{ds.label}</span>
            </button>
          ))}
        </div>

        {/* Slide content */}
        <div style={{ padding: '24px', minHeight: '280px', position: 'relative', overflow: 'hidden' }}>
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div key={slide}
              custom={dir}
              variants={{
                enter: (d) => ({ x: d > 0 ? 60 : -60, opacity: 0 }),
                center: { x: 0, opacity: 1 },
                exit: (d) => ({ x: d > 0 ? -60 : 60, opacity: 0 }),
              }}
              initial="enter" animate="center" exit="exit"
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <p style={{ fontSize: '14px', color: '#9CA3AF', marginBottom: '18px', lineHeight: 1.6, maxWidth: '560px' }}>
                {s.desc}
              </p>
              <div style={{
                background: '#111827', border: `1px solid ${s.color}30`,
                borderRadius: '14px', padding: '18px',
                boxShadow: `0 0 30px ${s.color}10`,
              }}>
                <SlideVisual visual={s.visual} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation footer */}
        <div style={{ padding: '16px 24px', borderTop: '1px solid #1F2937', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(17,24,39,0.5)' }}>
          <div style={{ display: 'flex', gap: '6px' }}>
            {demoSlides.map((_, i) => (
              <motion.div key={i}
                animate={{ width: i === slide ? '24px' : '6px', background: i === slide ? s.color : '#374151' }}
                transition={{ duration: 0.3 }}
                onClick={() => { clearInterval(timerRef.current); go(i); }}
                style={{ height: '6px', borderRadius: '3px', cursor: 'pointer' }} />
            ))}
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              onClick={() => { clearInterval(timerRef.current); go((slide - 1 + demoSlides.length) % demoSlides.length); }}
              style={{ padding: '8px 16px', background: 'transparent', border: '1px solid #1F2937', borderRadius: '8px', color: '#9CA3AF', fontSize: '13px', fontWeight: '500', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>
              ← Prev
            </motion.button>
            {slide < demoSlides.length - 1 ? (
              <motion.button whileHover={{ scale: 1.04, boxShadow: '0 0 16px rgba(37,99,235,0.4)' }} whileTap={{ scale: 0.96 }}
                onClick={() => { clearInterval(timerRef.current); go(slide + 1); }}
                style={{ padding: '8px 18px', background: 'linear-gradient(135deg,#2563EB,#1D4ED8)', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '13px', fontWeight: '600', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>
                Next →
              </motion.button>
            ) : (
              <motion.button whileHover={{ scale: 1.04, boxShadow: '0 0 20px rgba(37,99,235,0.5)' }} whileTap={{ scale: 0.96 }}
                onClick={onClose}
                style={{ padding: '8px 18px', background: 'linear-gradient(135deg,#2563EB,#1D4ED8)', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '13px', fontWeight: '600', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>
                🚀 Start Demo
              </motion.button>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function LandingPage() {
  const navigate = useNav();
  const [showDemo, setShowDemo] = useState(false);

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', overflowX: 'hidden' }}>
      {/* Navbar */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 60px',
        height: '64px',
        background: 'rgba(11, 15, 25, 0.8)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #1F2937',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 16px rgba(37, 99, 235, 0.4)',
          }}>
            <SparklesIcon style={{ width: '18px', color: '#fff' }} />
          </div>
          <span style={{ fontSize: '18px', fontWeight: '700', color: '#fff', letterSpacing: '-0.3px' }}>DSI</span>
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          {/* Back button — only shows when there's browser history */}
          {window.history.length > 1 && (
            <motion.button
              whileHover={{ scale: 1.03, x: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate(-1)}
              style={{
                padding: '8px 16px',
                background: 'transparent',
                border: '1px solid #1F2937',
                borderRadius: '8px',
                color: '#9CA3AF',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                fontFamily: 'Inter, sans-serif',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.2s',
              }}
            >
              <ArrowLeftIcon style={{ width: '14px' }} />
              Back
            </motion.button>
          )}
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 0 20px rgba(37,99,235,0.4)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/dashboard')}
            style={{
              padding: '8px 20px',
              background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
              border: 'none',
              borderRadius: '8px',
              color: '#fff',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            Start Demo
          </motion.button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '100px 24px 60px',
        position: 'relative',
        background: `
          radial-gradient(ellipse at 20% 50%, rgba(37, 99, 235, 0.18) 0%, transparent 55%),
          radial-gradient(ellipse at 80% 20%, rgba(99, 102, 241, 0.12) 0%, transparent 50%),
          radial-gradient(ellipse at 60% 80%, rgba(14, 165, 233, 0.08) 0%, transparent 45%),
          #0B0F19
        `,
      }}>
        {/* Grid overlay */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.4,
          backgroundImage: `
            linear-gradient(rgba(37, 99, 235, 0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(37, 99, 235, 0.06) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          pointerEvents: 'none',
        }} />

        {/* Floating orbs */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{ duration: 4 + i * 1.5, repeat: Infinity, ease: 'easeInOut', delay: i * 1.2 }}
            style={{
              position: 'absolute',
              width: `${180 + i * 80}px`,
              height: `${180 + i * 80}px`,
              borderRadius: '50%',
              background: `radial-gradient(circle, rgba(37, 99, 235, 0.${12 + i * 3}) 0%, transparent 70%)`,
              top: `${15 + i * 25}%`,
              left: `${10 + i * 30}%`,
              pointerEvents: 'none',
            }}
          />
        ))}

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(37, 99, 235, 0.1)',
            border: '1px solid rgba(37, 99, 235, 0.3)',
            borderRadius: '99px',
            padding: '6px 16px',
            marginBottom: '28px',
            zIndex: 1,
          }}
        >
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#2563EB' }} />
          <span style={{ fontSize: '13px', color: '#60A5FA', fontWeight: '500' }}>
            Powered by Ooglesoft
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          style={{
            fontSize: 'clamp(36px, 6vw, 72px)',
            fontWeight: '800',
            lineHeight: 1.1,
            letterSpacing: '-1.5px',
            marginBottom: '24px',
            maxWidth: '780px',
            zIndex: 1,
            background: 'linear-gradient(135deg, #FFFFFF 0%, #93C5FD 50%, #60A5FA 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Run Your Business With Conversation.
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            fontSize: 'clamp(16px, 2.5vw, 22px)',
            color: '#9CA3AF',
            maxWidth: '560px',
            lineHeight: 1.65,
            marginBottom: '40px',
            zIndex: 1,
          }}
        >
          Ask questions. Get dashboards. Generate reports. Share insights instantly.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', justifyContent: 'center', zIndex: 1 }}
        >
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(37,99,235,0.5)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/dashboard')}
            style={{
              padding: '14px 32px',
              background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
              border: 'none',
              borderRadius: '12px',
              color: '#fff',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            Start Demo <ArrowRightIcon style={{ width: '16px' }} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, borderColor: 'rgba(37,99,235,0.6)', background: 'rgba(37,99,235,0.06)', boxShadow: '0 0 20px rgba(37,99,235,0.15)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowDemo(true)}
            style={{
              padding: '14px 32px',
              background: 'transparent',
              border: '1px solid #1F2937',
              borderRadius: '12px',
              color: '#9CA3AF',
              fontSize: '16px',
              fontWeight: '500',
              cursor: 'pointer',
              fontFamily: 'Inter, sans-serif',
              transition: 'all 0.2s',
              display: 'flex', alignItems: 'center', gap: '8px',
            }}
          >
            <PlayIcon style={{ width: '15px', color: '#2563EB' }} />
            Watch Demo
          </motion.button>
        </motion.div>

        {/* Dashboard preview mockup */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          style={{
            marginTop: '64px',
            width: '100%',
            maxWidth: '900px',
            zIndex: 1,
          }}
        >
          <div style={{
            background: '#111827',
            border: '1px solid #1F2937',
            borderRadius: '16px',
            padding: '20px',
            boxShadow: '0 40px 80px rgba(0,0,0,0.6), 0 0 40px rgba(37,99,235,0.1)',
          }}>
            {/* Fake browser bar */}
            <div style={{ display: 'flex', gap: '6px', marginBottom: '16px' }}>
              {['#EF4444', '#FBBF24', '#22C55E'].map((c) => (
                <div key={c} style={{ width: '10px', height: '10px', borderRadius: '50%', background: c }} />
              ))}
              <div style={{
                flex: 1, height: '10px', background: '#1F2937', borderRadius: '5px', marginLeft: '8px',
              }} />
            </div>
            {/* KPI row mock */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '16px' }}>
              {['Revenue', 'Growth', 'Orders', 'Conversion'].map((k, i) => (
                <div key={k} style={{
                  background: '#0D131F',
                  border: '1px solid #1F2937',
                  borderRadius: '10px',
                  padding: '14px',
                }}>
                  <div style={{ fontSize: '10px', color: '#6B7280', marginBottom: '8px', textTransform: 'uppercase' }}>{k}</div>
                  <div className="shimmer-loading" style={{ height: '20px', borderRadius: '4px', marginBottom: '6px' }} />
                  <div className="shimmer-loading" style={{ height: '10px', borderRadius: '4px', width: '60%' }} />
                </div>
              ))}
            </div>
            {/* Chart mock */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '12px' }}>
              <div style={{
                background: '#0D131F', border: '1px solid #1F2937',
                borderRadius: '10px', padding: '14px', height: '120px',
                display: 'flex', alignItems: 'flex-end', gap: '6px',
              }}>
                {[40, 65, 50, 80, 70, 90].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: 0.8 + i * 0.1, duration: 0.4 }}
                    style={{
                      flex: 1,
                      background: `rgba(37, 99, 235, ${0.3 + i * 0.1})`,
                      borderRadius: '4px 4px 0 0',
                    }}
                  />
                ))}
              </div>
              <div style={{
                background: '#0D131F', border: '1px solid #1F2937',
                borderRadius: '10px', padding: '14px', height: '120px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{
                  width: '80px', height: '80px', borderRadius: '50%',
                  background: 'conic-gradient(#2563EB 0deg 140deg, #6366F1 140deg 220deg, #0EA5E9 220deg 280deg, #8B5CF6 280deg 360deg)',
                  boxShadow: '0 0 20px rgba(37, 99, 235, 0.3)',
                }} />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* FEATURES */}
      <section style={{ padding: '100px 60px', position: 'relative' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <p style={{ fontSize: '13px', color: '#2563EB', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '12px' }}>
            Core Features
          </p>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: '700', color: '#fff', letterSpacing: '-0.5px' }}>
            Everything you need to run smarter
          </h2>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '20px',
          maxWidth: '1100px',
          margin: '0 auto',
        }}>
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6, boxShadow: `0 12px 40px ${f.color}20` }}
              style={{
                background: '#111827',
                border: '1px solid #1F2937',
                borderRadius: '16px',
                padding: '28px',
                cursor: 'default',
                transition: 'all 0.25s ease',
              }}
            >
              <div style={{
                width: '48px', height: '48px', borderRadius: '12px',
                background: `${f.color}15`,
                border: `1px solid ${f.color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '18px',
              }}>
                <f.icon style={{ width: '22px', color: f.color }} />
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#fff', marginBottom: '10px' }}>
                {f.title}
              </h3>
              <p style={{ fontSize: '14px', color: '#9CA3AF', lineHeight: 1.6 }}>
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{
        padding: '100px 60px',
        background: 'rgba(17, 24, 39, 0.4)',
        borderTop: '1px solid #1F2937',
        borderBottom: '1px solid #1F2937',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <p style={{ fontSize: '13px', color: '#2563EB', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '12px' }}>
            How It Works
          </p>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: '700', color: '#fff', letterSpacing: '-0.5px' }}>
            From question to insight in seconds
          </h2>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '0',
          maxWidth: '1000px',
          margin: '0 auto',
          position: 'relative',
        }}>
          {/* Connector line */}
          <div style={{
            position: 'absolute',
            top: '36px',
            left: '12.5%',
            right: '12.5%',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, #1F2937, #2563EB, #1F2937, transparent)',
          }} />

          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                padding: '0 20px',
              }}
            >
              <div style={{
                width: '72px', height: '72px', borderRadius: '50%',
                background: '#111827',
                border: '2px solid #2563EB',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '28px',
                marginBottom: '20px',
                position: 'relative',
                zIndex: 1,
                boxShadow: '0 0 20px rgba(37, 99, 235, 0.25)',
              }}>
                {s.icon}
              </div>
              <div style={{ fontSize: '11px', color: '#2563EB', fontWeight: '700', letterSpacing: '1px', marginBottom: '6px' }}>
                STEP {s.num}
              </div>
              <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#fff', marginBottom: '8px' }}>
                {s.label}
              </h4>
              <p style={{ fontSize: '13px', color: '#9CA3AF', lineHeight: 1.6 }}>
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ padding: '100px 60px', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          style={{
            maxWidth: '680px',
            margin: '0 auto',
            background: '#111827',
            border: '1px solid #1F2937',
            borderRadius: '24px',
            padding: '60px 40px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Glow */}
          <div style={{
            position: 'absolute', top: '-40px', left: '50%', transform: 'translateX(-50%)',
            width: '200px', height: '200px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(37, 99, 235, 0.2), transparent)',
            pointerEvents: 'none',
          }} />

          <div style={{ fontSize: '48px', marginBottom: '20px' }}>🚀</div>
          <h2 style={{
            fontSize: 'clamp(24px, 4vw, 40px)',
            fontWeight: '700',
            color: '#fff',
            letterSpacing: '-0.5px',
            marginBottom: '16px',
          }}>
            Ready to transform your analytics?
          </h2>
          <p style={{ fontSize: '16px', color: '#9CA3AF', marginBottom: '36px', lineHeight: 1.6 }}>
            Start asking questions and get instant AI-powered dashboards, reports, and insights.
          </p>
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(37, 99, 235, 0.5)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/dashboard')}
            style={{
              padding: '16px 40px',
              background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
              border: 'none',
              borderRadius: '12px',
              color: '#fff',
              fontSize: '17px',
              fontWeight: '600',
              cursor: 'pointer',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            Launch DSI Dashboard →
          </motion.button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '24px 60px',
        borderTop: '1px solid #1F2937',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <span style={{ fontSize: '13px', color: '#4B5563' }}>© 2026 DSI. All rights reserved.</span>
        <span style={{ fontSize: '13px', color: '#4B5563' }}>Powered by Nitin Singh</span>
      </footer>

      {/* Demo Modal */}
      <AnimatePresence>
        {showDemo && <DemoModal onClose={() => setShowDemo(false)} />}
      </AnimatePresence>
    </div>
  );
}
