import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShareIcon, LinkIcon, CheckIcon } from '@heroicons/react/24/outline';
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

export default function DashboardScreen() {
  const navigate = useNavigate();
  const { dashboardData, generateReport } = useDashboard();
  const [shareState, setShareState] = useState('idle'); // idle | generating | copied
  const [shareUrl, setShareUrl] = useState('');
  const [showLinkBar, setShowLinkBar] = useState(false);

  if (!dashboardData) {
    return (
      <div style={{ display: 'flex', height: '100vh', background: '#0B0F19' }}>
        <Sidebar />
        <div style={{
          flex: 1, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: '16px',
        }}>
          <div style={{ fontSize: '64px' }}>📊</div>
          <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#fff' }}>No Dashboard Yet</h2>
          <p style={{ fontSize: '14px', color: '#9CA3AF' }}>
            Go back and ask the AI a business question to generate your dashboard.
          </p>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/dashboard')}
            style={{
              padding: '12px 24px',
              background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
              border: 'none', borderRadius: '10px',
              color: '#fff', fontSize: '14px', fontWeight: '600',
              cursor: 'pointer', fontFamily: 'Inter, sans-serif',
            }}
          >
            ← Back to Chat
          </motion.button>
        </div>
      </div>
    );
  }

  const handleGenerateReport = () => {
    const id = generateReport();
    if (id) navigate('/report');
  };

  // ── Share Live Dashboard ─────────────────────────────────────────────────────
  const handleShare = async () => {
    setShareState('generating');

    // Generate (or reuse) the report ID
    const id = generateReport();
    const url = `${window.location.origin}/report/${id}`;
    setShareUrl(url);

    try {
      await navigator.clipboard.writeText(url);
      setShareState('copied');
      setShowLinkBar(true);
    } catch {
      // Clipboard blocked (e.g. iframe) — still show the link bar
      setShareState('copied');
      setShowLinkBar(true);
    }

    // Reset button after 3 s but keep the link bar visible
    setTimeout(() => setShareState('idle'), 3000);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareState('copied');
      setTimeout(() => setShareState('idle'), 2000);
    } catch { /* ignore */ }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--bg-primary)', overflow: 'hidden' }}>
      <Sidebar />

      <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>

        {/* ── Shareable link bar (appears after sharing) ── */}
        <AnimatePresence>
          {showLinkBar && shareUrl && (
            <motion.div
              initial={{ opacity: 0, y: -12, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -12, height: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                marginBottom: '16px',
                background: 'rgba(34, 197, 94, 0.06)',
                border: '1px solid rgba(34, 197, 94, 0.25)',
                borderRadius: '12px',
                padding: '12px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <CheckIcon style={{ width: '16px', color: '#22C55E', flexShrink: 0 }} />
              <span style={{ fontSize: '13px', color: '#86EFAC', fontWeight: '500', flexShrink: 0 }}>
                Live dashboard link ready:
              </span>

              {/* URL pill */}
              <div style={{
                flex: 1,
                minWidth: '200px',
                background: '#0D131F',
                border: '1px solid #1F2937',
                borderRadius: '8px',
                padding: '6px 12px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                overflow: 'hidden',
              }}>
                <LinkIcon style={{ width: '13px', color: '#6B7280', flexShrink: 0 }} />
                <span style={{
                  fontSize: '12px', color: '#9CA3AF',
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                  fontFamily: 'monospace',
                }}>
                  {shareUrl}
                </span>
              </div>

              {/* Copy button */}
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleCopyLink}
                style={{
                  padding: '6px 14px',
                  background: shareState === 'copied' ? 'rgba(34,197,94,0.15)' : '#1F2937',
                  border: `1px solid ${shareState === 'copied' ? 'rgba(34,197,94,0.4)' : '#374151'}`,
                  borderRadius: '8px',
                  color: shareState === 'copied' ? '#22C55E' : '#9CA3AF',
                  fontSize: '12px', fontWeight: '600',
                  cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                  transition: 'all 0.2s',
                  flexShrink: 0,
                  display: 'flex', alignItems: 'center', gap: '5px',
                }}
              >
                {shareState === 'copied' ? (
                  <><CheckIcon style={{ width: '12px' }} /> Copied</>
                ) : (
                  <><LinkIcon style={{ width: '12px' }} /> Copy</>
                )}
              </motion.button>

              {/* Open in new tab */}
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => window.open(shareUrl, '_blank')}
                style={{
                  padding: '6px 14px',
                  background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff', fontSize: '12px', fontWeight: '600',
                  cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                  flexShrink: 0,
                }}
              >
                Open ↗
              </motion.button>

              {/* Dismiss */}
              <button
                onClick={() => setShowLinkBar(false)}
                style={{
                  background: 'none', border: 'none',
                  color: '#4B5563', fontSize: '16px',
                  cursor: 'pointer', flexShrink: 0, lineHeight: 1,
                }}
                title="Dismiss"
              >×</button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            display: 'flex', justifyContent: 'space-between',
            alignItems: 'flex-start', marginBottom: '24px',
          }}
        >
          <div>
            <p style={{ fontSize: '12px', color: '#6B7280', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              AI-Generated Dashboard
            </p>
            <h1 style={{ fontSize: '22px', fontWeight: '700', color: '#fff', margin: 0, letterSpacing: '-0.3px' }}>
              {dashboardData.report_title}
            </h1>
            <p style={{ fontSize: '13px', color: '#9CA3AF', marginTop: '6px', maxWidth: '600px', lineHeight: 1.5 }}>
              {dashboardData.analytics_summary}
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexShrink: 0, alignItems: 'center' }}>
            {/* Back */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/dashboard')}
              style={{
                padding: '10px 18px', background: 'transparent',
                border: '1px solid #1F2937', borderRadius: '10px',
                color: '#9CA3AF', fontSize: '13px', fontWeight: '500',
                cursor: 'pointer', fontFamily: 'Inter, sans-serif',
              }}
            >
              ← Back to Chat
            </motion.button>

            {/* Share Live Dashboard */}
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: '0 0 20px rgba(34,197,94,0.25)' }}
              whileTap={{ scale: 0.97 }}
              onClick={handleShare}
              disabled={shareState === 'generating'}
              style={{
                padding: '10px 18px',
                background: shareState === 'copied'
                  ? 'linear-gradient(135deg, #16A34A, #15803D)'
                  : 'rgba(34, 197, 94, 0.1)',
                border: `1px solid ${shareState === 'copied' ? 'rgba(34,197,94,0.6)' : 'rgba(34,197,94,0.3)'}`,
                borderRadius: '10px',
                color: shareState === 'copied' ? '#fff' : '#22C55E',
                fontSize: '13px', fontWeight: '600',
                cursor: shareState === 'generating' ? 'not-allowed' : 'pointer',
                fontFamily: 'Inter, sans-serif',
                display: 'flex', alignItems: 'center', gap: '7px',
                transition: 'all 0.25s ease',
              }}
            >
              {shareState === 'copied' ? (
                <><CheckIcon style={{ width: '14px' }} /> Link Copied!</>
              ) : shareState === 'generating' ? (
                <>⏳ Generating…</>
              ) : (
                <><ShareIcon style={{ width: '14px' }} /> Share Live</>
              )}
            </motion.button>

            {/* Generate Report */}
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: '0 0 24px rgba(37,99,235,0.4)' }}
              whileTap={{ scale: 0.97 }}
              onClick={handleGenerateReport}
              style={{
                padding: '10px 20px',
                background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
                border: 'none', borderRadius: '10px',
                color: '#fff', fontSize: '13px', fontWeight: '600',
                cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                display: 'flex', alignItems: 'center', gap: '6px',
              }}
            >
              📋 Generate Report
            </motion.button>
          </div>
        </motion.div>

        {/* KPI Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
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
                delay={i * 0.1}
              />
            );
          })}
        </div>

        {/* Charts */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px', marginBottom: '20px' }}>
          <RevenueChart data={dashboardData.charts?.revenue_trend} delay={0.2} />
          <SegmentChart data={dashboardData.charts?.customer_segments} delay={0.3} />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <SalesChart data={dashboardData.charts?.sales_by_region} delay={0.4} />
        </div>

        {/* Data Table */}
        <DataTable data={dashboardData.data_table} delay={0.5} />

        {/* Bottom actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{ marginTop: '24px', display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}
        >
          {/* Share from bottom too */}
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 0 24px rgba(34,197,94,0.3)' }}
            whileTap={{ scale: 0.97 }}
            onClick={handleShare}
            style={{
              padding: '14px 28px',
              background: 'rgba(34, 197, 94, 0.1)',
              border: '1px solid rgba(34,197,94,0.3)',
              borderRadius: '12px',
              color: '#22C55E', fontSize: '15px', fontWeight: '600',
              cursor: 'pointer', fontFamily: 'Inter, sans-serif',
              display: 'flex', alignItems: 'center', gap: '8px',
            }}
          >
            <ShareIcon style={{ width: '16px' }} /> Share Live Dashboard
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(37,99,235,0.4)' }}
            whileTap={{ scale: 0.97 }}
            onClick={handleGenerateReport}
            style={{
              padding: '14px 28px',
              background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
              border: 'none', borderRadius: '12px',
              color: '#fff', fontSize: '15px', fontWeight: '600',
              cursor: 'pointer', fontFamily: 'Inter, sans-serif',
              display: 'flex', alignItems: 'center', gap: '8px',
            }}
          >
            📋 Generate Full Report →
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
