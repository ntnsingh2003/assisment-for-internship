import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LightBulbIcon,
  ChartBarIcon,
  ClipboardDocumentListIcon,
  ShareIcon,
  CheckIcon,
  PrinterIcon,
  ArrowLeftIcon,
  LinkIcon,
  TableCellsIcon,
  DocumentTextIcon,
} from '@heroicons/react/24/outline';
import { SparklesIcon } from '@heroicons/react/24/solid';
import Sidebar from '../components/layout/Sidebar';
import KPICard from '../components/dashboard/KPICard';
import RevenueChart from '../components/dashboard/RevenueChart';
import SalesChart from '../components/dashboard/SalesChart';
import SegmentChart from '../components/dashboard/SegmentChart';
import DataTable from '../components/dashboard/DataTable';
import { useDashboard } from '../context/DashboardContext';

const kpiMeta = [
  { key: 'revenue', label: 'Revenue', icon: '💰' },
  { key: 'growth', label: 'Growth', icon: '📈' },
  { key: 'orders', label: 'Orders', icon: '🛒' },
  { key: 'conversion', label: 'Conversion Rate', icon: '🎯' },
];

const sections = [
  { id: 'summary', label: 'Summary', icon: DocumentTextIcon },
  { id: 'kpis', label: 'KPIs', icon: ChartBarIcon },
  { id: 'charts', label: 'Charts', icon: ChartBarIcon },
  { id: 'insights', label: 'Insights', icon: LightBulbIcon },
  { id: 'table', label: 'Data', icon: TableCellsIcon },
];

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function ReportScreen() {
  const navigate = useNavigate();
  const { dashboardData, generateReport, currentReportId } = useDashboard();
  const [shareState, setShareState] = useState('idle'); // idle | copied
  const [shareUrl, setShareUrl] = useState('');
  const [showLinkBar, setShowLinkBar] = useState(false);
  const [reportId, setReportId] = useState(currentReportId);
  const [activeSection, setActiveSection] = useState('summary');
  const contentRef = useRef(null);

  // ── Empty state ────────────────────────────────────────────────────────────
  if (!dashboardData) {
    return (
      <div style={{ display: 'flex', height: '100vh', background: '#0B0F19' }}>
        <Sidebar />
        <div style={{
          flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexDirection: 'column', gap: '20px',
        }}>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            style={{ fontSize: '72px' }}
          >📋</motion.div>
          <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#fff', margin: 0 }}>No Report Yet</h2>
          <p style={{ fontSize: '14px', color: '#9CA3AF', textAlign: 'center', maxWidth: '340px', lineHeight: 1.6 }}>
            Generate a dashboard first by asking the AI a business question, then create your report.
          </p>
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 0 24px rgba(37,99,235,0.4)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/dashboard')}
            style={{
              padding: '12px 28px',
              background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
              border: 'none', borderRadius: '10px',
              color: '#fff', fontSize: '14px', fontWeight: '600',
              cursor: 'pointer', fontFamily: 'Inter, sans-serif',
              display: 'flex', alignItems: 'center', gap: '8px',
            }}
          >
            <ArrowLeftIcon style={{ width: '14px' }} /> Go to AI Chat
          </motion.button>
        </div>
      </div>
    );
  }

  // ── Share handler ──────────────────────────────────────────────────────────
  const handleShare = async () => {
    let id = reportId;
    if (!id) {
      id = generateReport();
      setReportId(id);
    }
    const url = `${window.location.origin}/report/${id}`;
    setShareUrl(url);
    try {
      await navigator.clipboard.writeText(url);
    } catch { /* clipboard blocked */ }
    setShareState('copied');
    setShowLinkBar(true);
    setTimeout(() => setShareState('idle'), 3000);
  };

  // ── Print handler ──────────────────────────────────────────────────────────
  const handlePrint = () => window.print();

  const generatedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <>
      {/* ── Print styles ── */}
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: #fff !important; color: #000 !important; }
          .print-page { padding: 20px !important; max-width: 100% !important; }
          h1, h2, h3, h4 { color: #000 !important; }
          p, span { color: #333 !important; }
        }
      `}</style>

      <div style={{ display: 'flex', height: '100vh', background: 'var(--bg-primary)', overflow: 'hidden' }}>
        {/* Sidebar */}
        <div className="no-print">
          <Sidebar />
        </div>

        {/* Main content */}
        <div ref={contentRef} style={{ flex: 1, overflowY: 'auto' }} className="print-page">

          {/* ── Sticky action bar ─────────────────────────────────────────── */}
          <div className="no-print" style={{
            position: 'sticky', top: 0, zIndex: 40,
            background: 'rgba(11, 15, 25, 0.92)',
            backdropFilter: 'blur(16px)',
            borderBottom: '1px solid #1F2937',
            padding: '12px 32px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px',
          }}>
            {/* Left — breadcrumb + title */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
              <motion.button
                whileHover={{ scale: 1.06, x: -2 }} whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/dashboard-view')}
                style={{
                  width: '34px', height: '34px', borderRadius: '8px',
                  background: 'transparent', border: '1px solid #1F2937',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', flexShrink: 0,
                }}
              >
                <ArrowLeftIcon style={{ width: '15px', color: '#9CA3AF' }} />
              </motion.button>
              <div style={{ minWidth: 0 }}>
                <p style={{ fontSize: '11px', color: '#6B7280', margin: 0, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  AI Report
                </p>
                <p style={{
                  fontSize: '14px', fontWeight: '600', color: '#fff', margin: 0,
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '340px',
                }}>
                  {dashboardData.report_title}
                </p>
              </div>
            </div>

            {/* Right — action buttons */}
            <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
              <motion.button
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                onClick={handlePrint}
                style={{
                  padding: '9px 16px', background: 'transparent',
                  border: '1px solid #1F2937', borderRadius: '9px',
                  color: '#9CA3AF', fontSize: '13px', fontWeight: '500',
                  cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                  display: 'flex', alignItems: 'center', gap: '6px',
                }}
              >
                <PrinterIcon style={{ width: '14px' }} /> Export PDF
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.04, boxShadow: '0 0 20px rgba(37,99,235,0.35)' }}
                whileTap={{ scale: 0.96 }}
                onClick={handleShare}
                style={{
                  padding: '9px 18px',
                  background: shareState === 'copied'
                    ? 'linear-gradient(135deg, #16A34A, #15803D)'
                    : 'linear-gradient(135deg, #2563EB, #1D4ED8)',
                  border: 'none', borderRadius: '9px',
                  color: '#fff', fontSize: '13px', fontWeight: '600',
                  cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                  display: 'flex', alignItems: 'center', gap: '6px',
                  transition: 'all 0.25s ease',
                }}
              >
                {shareState === 'copied'
                  ? <><CheckIcon style={{ width: '14px' }} /> Copied!</>
                  : <><ShareIcon style={{ width: '14px' }} /> Share Live</>}
              </motion.button>
            </div>
          </div>

          {/* ── Section nav tabs ──────────────────────────────────────────── */}
          <div className="no-print" style={{
            display: 'flex', gap: '4px', padding: '10px 32px',
            borderBottom: '1px solid #111827',
            background: 'rgba(17,24,39,0.4)',
            overflowX: 'auto',
          }}>
            {sections.map(({ id, label, icon: Icon }) => (
              <button key={id}
                onClick={() => { setActiveSection(id); scrollTo(`section-${id}`); }}
                style={{
                  padding: '7px 16px', borderRadius: '8px', cursor: 'pointer',
                  background: activeSection === id ? 'rgba(37,99,235,0.15)' : 'transparent',
                  border: activeSection === id ? '1px solid rgba(37,99,235,0.4)' : '1px solid transparent',
                  color: activeSection === id ? '#60A5FA' : '#6B7280',
                  fontSize: '12px', fontWeight: '600', fontFamily: 'Inter, sans-serif',
                  display: 'flex', alignItems: 'center', gap: '6px',
                  transition: 'all 0.2s', whiteSpace: 'nowrap',
                }}
              >
                <Icon style={{ width: '13px' }} />
                {label}
              </button>
            ))}
          </div>

          {/* ── Shareable link bar ────────────────────────────────────────── */}
          <AnimatePresence>
            {showLinkBar && shareUrl && (
              <motion.div
                initial={{ opacity: 0, y: -12, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, y: -12, height: 0 }}
                className="no-print"
                style={{
                  margin: '12px 32px 0',
                  background: 'rgba(34,197,94,0.06)',
                  border: '1px solid rgba(34,197,94,0.25)',
                  borderRadius: '12px', padding: '12px 16px',
                  display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap',
                }}
              >
                <CheckIcon style={{ width: '15px', color: '#22C55E', flexShrink: 0 }} />
                <span style={{ fontSize: '13px', color: '#86EFAC', fontWeight: '500', flexShrink: 0 }}>
                  Share link ready:
                </span>
                <div style={{
                  flex: 1, minWidth: '180px', background: '#0D131F',
                  border: '1px solid #1F2937', borderRadius: '7px',
                  padding: '6px 10px', display: 'flex', alignItems: 'center', gap: '7px',
                }}>
                  <LinkIcon style={{ width: '12px', color: '#6B7280', flexShrink: 0 }} />
                  <span style={{ fontSize: '11px', color: '#9CA3AF', fontFamily: 'monospace', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {shareUrl}
                  </span>
                </div>
                <button onClick={() => setShowLinkBar(false)}
                  style={{ background: 'none', border: 'none', color: '#4B5563', fontSize: '18px', cursor: 'pointer', lineHeight: 1 }}>
                  ×
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Page content ─────────────────────────────────────────────── */}
          <div style={{ padding: '32px 32px 48px', maxWidth: '1200px', margin: '0 auto' }}>

            {/* ── Report Header ── */}
            <motion.div id="section-summary"
              initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}
              style={{ marginBottom: '32px' }}
            >
              {/* Badge row */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px', flexWrap: 'wrap' }}>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.25)',
                  borderRadius: '99px', padding: '4px 12px',
                }}>
                  <SparklesIcon style={{ width: '11px', color: '#60A5FA' }} />
                  <span style={{ fontSize: '11px', color: '#60A5FA', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    AI-Generated Report
                  </span>
                </div>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '5px',
                  background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)',
                  borderRadius: '99px', padding: '4px 12px',
                }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22C55E' }} />
                  <span style={{ fontSize: '11px', color: '#22C55E', fontWeight: '600' }}>Ready</span>
                </div>
              </div>

              <h1 style={{
                fontSize: 'clamp(22px, 3.5vw, 38px)', fontWeight: '800',
                color: '#fff', letterSpacing: '-0.5px', margin: '0 0 10px',
                lineHeight: 1.15,
              }}>
                {dashboardData.report_title}
              </h1>
              <p style={{ fontSize: '13px', color: '#6B7280', margin: 0 }}>
                Generated on {generatedDate} · Powered by Gemini AI
              </p>
            </motion.div>

            {/* ── Executive Summary ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}
              style={{
                background: 'linear-gradient(135deg, rgba(37,99,235,0.12), rgba(99,102,241,0.06))',
                border: '1px solid rgba(37,99,235,0.22)',
                borderRadius: '16px', padding: '28px 28px',
                marginBottom: '28px',
                position: 'relative', overflow: 'hidden',
              }}
            >
              {/* Subtle glow orb */}
              <div style={{
                position: 'absolute', right: '-40px', top: '-40px',
                width: '180px', height: '180px', borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(37,99,235,0.12), transparent)',
                pointerEvents: 'none',
              }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <div style={{
                  width: '30px', height: '30px', borderRadius: '8px',
                  background: 'rgba(37,99,235,0.2)', border: '1px solid rgba(37,99,235,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <ChartBarIcon style={{ width: '16px', color: '#60A5FA' }} />
                </div>
                <h2 style={{ fontSize: '15px', fontWeight: '700', color: '#fff', margin: 0 }}>
                  Executive Summary
                </h2>
              </div>
              <p style={{ fontSize: '15px', color: '#D1D5DB', lineHeight: 1.75, margin: 0 }}>
                {dashboardData.analytics_summary}
              </p>
            </motion.div>

            {/* ── KPI Cards ── */}
            <motion.div id="section-kpis"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.14 }}
              style={{ marginBottom: '28px' }}
            >
              <SectionHeading icon="📊" label="Key Performance Indicators" />
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '14px',
              }}>
                {kpiMeta.map((k, i) => {
                  const kpi = dashboardData.kpis?.[k.key];
                  if (!kpi) return null;
                  return (
                    <KPICard
                      key={k.key}
                      label={k.label}
                      value={kpi.value}
                      change={kpi.change}
                      trend={kpi.trend}
                      icon={k.icon}
                      delay={0.18 + i * 0.07}
                    />
                  );
                })}
              </div>
            </motion.div>

            {/* ── Charts ── */}
            <motion.div id="section-charts"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22 }}
              style={{ marginBottom: '28px' }}
            >
              <SectionHeading icon="📈" label="Performance Charts" />
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px', marginBottom: '16px' }}>
                <RevenueChart data={dashboardData.charts?.revenue_trend} delay={0.28} />
                <SegmentChart data={dashboardData.charts?.customer_segments} delay={0.32} />
              </div>
              <SalesChart data={dashboardData.charts?.sales_by_region} delay={0.36} />
            </motion.div>

            {/* ── Insights & Recommendations ── */}
            <motion.div id="section-insights"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              style={{ marginBottom: '28px' }}
            >
              <SectionHeading icon="💡" label="Insights & Recommendations" />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>

                {/* Insights */}
                <div style={{
                  background: '#111827', border: '1px solid #1F2937',
                  borderRadius: '14px', padding: '24px',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '18px' }}>
                    <div style={{
                      width: '28px', height: '28px', borderRadius: '7px',
                      background: 'rgba(251,191,36,0.1)', border: '1px solid rgba(251,191,36,0.2)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <LightBulbIcon style={{ width: '15px', color: '#FBBF24' }} />
                    </div>
                    <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#fff', margin: 0 }}>Key Insights</h3>
                    <span style={{
                      marginLeft: 'auto', fontSize: '11px', fontWeight: '600', color: '#FBBF24',
                      background: 'rgba(251,191,36,0.1)', padding: '2px 8px', borderRadius: '99px',
                    }}>
                      {dashboardData.insights?.length ?? 0}
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {dashboardData.insights?.map((ins, i) => (
                      <motion.div key={i}
                        initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.35 + i * 0.07 }}
                        style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}
                      >
                        <div style={{
                          width: '22px', height: '22px', borderRadius: '6px', flexShrink: 0,
                          background: 'rgba(251,191,36,0.12)', border: '1px solid rgba(251,191,36,0.2)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '11px', fontWeight: '700', color: '#FBBF24',
                        }}>{i + 1}</div>
                        <p style={{ fontSize: '13px', color: '#D1D5DB', lineHeight: 1.65, margin: 0 }}>{ins}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Recommendations */}
                <div style={{
                  background: '#111827', border: '1px solid #1F2937',
                  borderRadius: '14px', padding: '24px',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '18px' }}>
                    <div style={{
                      width: '28px', height: '28px', borderRadius: '7px',
                      background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.2)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <ClipboardDocumentListIcon style={{ width: '15px', color: '#34D399' }} />
                    </div>
                    <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#fff', margin: 0 }}>Recommendations</h3>
                    <span style={{
                      marginLeft: 'auto', fontSize: '11px', fontWeight: '600', color: '#34D399',
                      background: 'rgba(52,211,153,0.1)', padding: '2px 8px', borderRadius: '99px',
                    }}>
                      {dashboardData.recommendations?.length ?? 0}
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {dashboardData.recommendations?.map((rec, i) => (
                      <motion.div key={i}
                        initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + i * 0.07 }}
                        style={{
                          display: 'flex', gap: '10px', alignItems: 'flex-start',
                          padding: '12px 14px',
                          background: 'rgba(52,211,153,0.04)',
                          border: '1px solid rgba(52,211,153,0.12)',
                          borderRadius: '10px',
                        }}
                      >
                        <span style={{ color: '#34D399', fontSize: '14px', flexShrink: 0, marginTop: '1px' }}>→</span>
                        <p style={{ fontSize: '13px', color: '#D1D5DB', lineHeight: 1.65, margin: 0 }}>{rec}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* ── Data Table ── */}
            <motion.div id="section-table"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
              style={{ marginBottom: '32px' }}
            >
              <SectionHeading icon="🗃️" label="Raw Data" />
              <DataTable data={dashboardData.data_table} delay={0.5} />
            </motion.div>

            {/* ── Footer CTA ── */}
            <motion.div className="no-print"
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
              style={{
                background: 'linear-gradient(135deg, #111827, #0D131F)',
                border: '1px solid #1F2937', borderRadius: '18px',
                padding: '36px 32px', textAlign: 'center',
                position: 'relative', overflow: 'hidden',
              }}
            >
              <div style={{
                position: 'absolute', top: '-30px', left: '50%', transform: 'translateX(-50%)',
                width: '200px', height: '200px', borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(37,99,235,0.15), transparent)',
                pointerEvents: 'none',
              }} />
              <div style={{ fontSize: '36px', marginBottom: '12px' }}>🚀</div>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#fff', marginBottom: '8px' }}>
                Share this Report
              </h3>
              <p style={{ fontSize: '13px', color: '#9CA3AF', marginBottom: '24px', maxWidth: '420px', margin: '0 auto 24px', lineHeight: 1.6 }}>
                Generate a public link anyone can view — no login required. Or export to PDF for offline use.
              </p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <motion.button
                  whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                  onClick={handlePrint}
                  style={{
                    padding: '13px 28px', background: 'transparent',
                    border: '1px solid #374151', borderRadius: '10px',
                    color: '#D1D5DB', fontSize: '14px', fontWeight: '600',
                    cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                    display: 'flex', alignItems: 'center', gap: '7px',
                  }}
                >
                  <PrinterIcon style={{ width: '15px' }} /> Export PDF
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.04, boxShadow: '0 0 32px rgba(37,99,235,0.4)' }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleShare}
                  style={{
                    padding: '13px 28px',
                    background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
                    border: 'none', borderRadius: '10px',
                    color: '#fff', fontSize: '14px', fontWeight: '600',
                    cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                    display: 'flex', alignItems: 'center', gap: '7px',
                  }}
                >
                  <ShareIcon style={{ width: '15px' }} /> Share Live Report →
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}

// ── Section heading helper ────────────────────────────────────────────────────
function SectionHeading({ icon, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
      <span style={{ fontSize: '18px' }}>{icon}</span>
      <h2 style={{ fontSize: '16px', fontWeight: '700', color: '#fff', margin: 0 }}>{label}</h2>
      <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, #1F2937, transparent)' }} />
    </div>
  );
}
