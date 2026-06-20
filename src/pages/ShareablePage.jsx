import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SparklesIcon } from '@heroicons/react/24/solid';
import { LightBulbIcon, ClipboardDocumentListIcon } from '@heroicons/react/24/outline';
import { useDashboard } from '../context/DashboardContext';
import KPICard from '../components/dashboard/KPICard';
import RevenueChart from '../components/dashboard/RevenueChart';
import SalesChart from '../components/dashboard/SalesChart';
import SegmentChart from '../components/dashboard/SegmentChart';

const kpiMeta = [
  { key: 'revenue', label: 'Revenue', icon: '💰' },
  { key: 'growth', label: 'Growth', icon: '📈' },
  { key: 'orders', label: 'Orders', icon: '🛒' },
  { key: 'conversion', label: 'Conversion Rate', icon: '🎯' },
];

export default function ShareablePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getReport } = useDashboard();
  const report = getReport(id);

  if (!report) {
    return (
      <div style={{
        minHeight: '100vh', background: '#0B0F19',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: '16px', padding: '24px',
      }}>
        <div style={{ fontSize: '64px' }}>🔍</div>
        <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#fff' }}>Report Not Found</h2>
        <p style={{ fontSize: '14px', color: '#9CA3AF', textAlign: 'center', maxWidth: '380px' }}>
          This report link may have expired or is invalid. Reports are stored locally in this browser.
        </p>
        <motion.button
          whileHover={{ scale: 1.03 }}
          onClick={() => navigate('/')}
          style={{
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
            border: 'none', borderRadius: '10px',
            color: '#fff', fontSize: '14px', fontWeight: '600',
            cursor: 'pointer', fontFamily: 'Inter, sans-serif',
          }}
        >
          Go to DSI Home
        </motion.button>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      {/* Public Navbar */}
      <nav style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 40px', height: '60px',
        background: 'rgba(11, 15, 25, 0.95)',
        borderBottom: '1px solid #1F2937',
        position: 'sticky', top: 0, zIndex: 50,
        backdropFilter: 'blur(12px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px', height: '32px', borderRadius: '8px',
            background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <SparklesIcon style={{ width: '16px', color: '#fff' }} />
          </div>
          <span style={{ fontSize: '17px', fontWeight: '700', color: '#fff' }}>DSI</span>
          <span style={{
            fontSize: '11px', color: '#6B7280',
            padding: '2px 8px', background: '#1F2937',
            borderRadius: '4px', marginLeft: '4px',
          }}>
            Live Report
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22C55E' }} />
          <span style={{ fontSize: '12px', color: '#9CA3AF' }}>Public View · Read Only</span>
        </div>
      </nav>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 24px' }}>
        {/* Report Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: '32px' }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            background: 'rgba(37, 99, 235, 0.1)',
            border: '1px solid rgba(37, 99, 235, 0.25)',
            borderRadius: '6px', padding: '4px 12px', marginBottom: '12px',
          }}>
            <SparklesIcon style={{ width: '12px', color: '#60A5FA' }} />
            <span style={{ fontSize: '11px', color: '#60A5FA', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              DSI AI-Generated Report
            </span>
          </div>
          <h1 style={{ fontSize: 'clamp(22px, 4vw, 36px)', fontWeight: '700', color: '#fff', letterSpacing: '-0.5px', marginBottom: '8px' }}>
            {report.title}
          </h1>
          <p style={{ fontSize: '13px', color: '#6B7280' }}>
            Generated {new Date(report.createdAt).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </motion.div>

        {/* Summary banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{
            background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.12), rgba(99, 102, 241, 0.06))',
            border: '1px solid rgba(37, 99, 235, 0.2)',
            borderRadius: '14px', padding: '22px',
            marginBottom: '24px',
          }}
        >
          <p style={{ fontSize: '15px', color: '#D1D5DB', lineHeight: 1.7, margin: 0 }}>
            {report.analytics_summary}
          </p>
        </motion.div>

        {/* KPIs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px', marginBottom: '24px' }}>
          {kpiMeta.map((k, i) => {
            const kpi = report.kpis?.[k.key];
            if (!kpi) return null;
            return (
              <KPICard
                key={k.key}
                label={k.label}
                value={kpi.value}
                change={kpi.change}
                trend={kpi.trend}
                icon={k.icon}
                delay={0.15 + i * 0.08}
              />
            );
          })}
        </div>

        {/* Charts */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px', marginBottom: '20px' }}>
          <RevenueChart data={report.charts?.revenue_trend} delay={0.3} />
          <SegmentChart data={report.charts?.customer_segments} delay={0.35} />
        </div>
        <div style={{ marginBottom: '24px' }}>
          <SalesChart data={report.charts?.sales_by_region} delay={0.4} />
        </div>

        {/* Insights & Recommendations */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={{ background: '#111827', border: '1px solid #1F2937', borderRadius: '14px', padding: '22px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <LightBulbIcon style={{ width: '18px', color: '#FBBF24' }} />
              <h2 style={{ fontSize: '14px', fontWeight: '600', color: '#fff', margin: 0 }}>Key Insights</h2>
            </div>
            {report.insights?.map((ins, i) => (
              <div key={i} style={{ display: 'flex', gap: '10px', marginBottom: '10px', alignItems: 'flex-start' }}>
                <span style={{ color: '#2563EB', fontWeight: '700', fontSize: '13px', flexShrink: 0 }}>{i + 1}.</span>
                <p style={{ fontSize: '13px', color: '#9CA3AF', lineHeight: 1.6, margin: 0 }}>{ins}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            style={{ background: '#111827', border: '1px solid #1F2937', borderRadius: '14px', padding: '22px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <ClipboardDocumentListIcon style={{ width: '18px', color: '#34D399' }} />
              <h2 style={{ fontSize: '14px', fontWeight: '600', color: '#fff', margin: 0 }}>Recommendations</h2>
            </div>
            {report.recommendations?.map((rec, i) => (
              <div key={i} style={{
                padding: '10px 12px', marginBottom: '8px',
                background: 'rgba(52, 211, 153, 0.04)',
                border: '1px solid rgba(52, 211, 153, 0.1)',
                borderRadius: '8px',
              }}>
                <p style={{ fontSize: '13px', color: '#9CA3AF', lineHeight: 1.5, margin: 0 }}>→ {rec}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid #1F2937',
        padding: '20px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'rgba(17, 24, 39, 0.5)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '24px', height: '24px', borderRadius: '6px',
            background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <SparklesIcon style={{ width: '12px', color: '#fff' }} />
          </div>
          <span style={{ fontSize: '13px', color: '#6B7280' }}>Powered by <strong style={{ color: '#9CA3AF' }}>DSI</strong></span>
        </div>
        <span style={{ fontSize: '12px', color: '#4B5563' }}>
          AI Analytics Platform · Built with Google Gemini
        </span>
      </footer>
    </div>
  );
}
