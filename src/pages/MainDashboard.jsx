import { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SparklesIcon } from '@heroicons/react/24/solid';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import Sidebar from '../components/layout/Sidebar';
import ChatMessage from '../components/chat/ChatMessage';
import ChatInput from '../components/chat/ChatInput';
import LoadingAnimation from '../components/chat/LoadingAnimation';
import KPICard from '../components/dashboard/KPICard';
import { useDashboard } from '../context/DashboardContext';

const kpiMeta = [
  { key: 'revenue', label: 'Revenue', icon: '💰' },
  { key: 'growth', label: 'Growth', icon: '📈' },
  { key: 'orders', label: 'Orders', icon: '🛒' },
  { key: 'conversion', label: 'Conversion Rate', icon: '🎯' },
];

export default function MainDashboard() {
  const navigate = useNavigate();
  const { messages, dashboardData, isLoading, loadingStage, sendMessage } = useDashboard();
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--bg-primary)', overflow: 'hidden' }}>
      <Sidebar />

      {/* CENTER — Chat */}
      <div style={{
        flex: '1 1 0',
        display: 'flex',
        flexDirection: 'column',
        borderRight: '1px solid #1F2937',
        minWidth: 0,
      }}>
        {/* Header */}
        <div style={{
          padding: '14px 24px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          background: 'rgba(var(--bg-card-rgb, 17 24 39) / 0.6)',
          backdropFilter: 'blur(8px)',
          borderBottom: '1px solid var(--border)',
          flexShrink: 0,
        }}>
          {/* Back to Hero */}
          <motion.button
            whileHover={{ scale: 1.06, x: -2, background: 'rgba(37,99,235,0.12)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/')}
            title="Back to Home"
            style={{
              width: '34px', height: '34px', borderRadius: '8px',
              background: 'transparent',
              border: '1px solid #1F2937',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', flexShrink: 0,
              transition: 'all 0.2s',
            }}
          >
            <ArrowLeftIcon style={{ width: '15px', color: '#9CA3AF' }} />
          </motion.button>

          <div style={{
            width: '32px', height: '32px', borderRadius: '8px',
            background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <SparklesIcon style={{ width: '16px', color: '#fff' }} />
          </div>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '15px', fontWeight: '600', color: '#fff', margin: 0 }}>DSI AI Assistant</h1>
            <p style={{ fontSize: '11px', color: '#22C55E', margin: 0 }}>● Online · Your private assistant</p>
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {messages.map((msg) => (
            <ChatMessage
              key={msg.id}
              message={msg}
              onViewDashboard={() => navigate('/dashboard-view')}
            />
          ))}

          <AnimatePresence>
            {isLoading && <LoadingAnimation stage={loadingStage} />}
          </AnimatePresence>
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div style={{ padding: '16px 24px', borderTop: '1px solid #1F2937', flexShrink: 0 }}>
          <ChatInput onSend={sendMessage} isLoading={isLoading} />
        </div>
      </div>

      {/* RIGHT — Dashboard Preview */}
      <div style={{
        width: '340px',
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        overflowY: 'auto',
        padding: '20px',
        gap: '16px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '14px', fontWeight: '600', color: '#fff', margin: 0 }}>Dashboard Preview</h2>
          {dashboardData && (
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: '0 0 16px rgba(37,99,235,0.4)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/dashboard-view')}
              style={{
                padding: '6px 14px',
                background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
                border: 'none',
                borderRadius: '8px',
                color: '#fff',
                fontSize: '12px',
                fontWeight: '600',
                cursor: 'pointer',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              View Full →
            </motion.button>
          )}
        </div>

        {dashboardData ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {/* Report title */}
            <div style={{
              background: 'rgba(37, 99, 235, 0.08)',
              border: '1px solid rgba(37, 99, 235, 0.2)',
              borderRadius: '10px',
              padding: '12px',
            }}>
              <p style={{ fontSize: '11px', color: '#60A5FA', fontWeight: '600', marginBottom: '4px' }}>REPORT</p>
              <p style={{ fontSize: '13px', color: '#fff', fontWeight: '500' }}>{dashboardData.report_title}</p>
            </div>

            {/* Mini KPIs */}
            {kpiMeta.map((k) => {
              const kpi = dashboardData.kpis?.[k.key];
              if (!kpi) return null;
              return (
                <div key={k.key} style={{
                  background: '#111827',
                  border: '1px solid #1F2937',
                  borderRadius: '10px',
                  padding: '12px 14px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                  <div>
                    <p style={{ fontSize: '11px', color: '#6B7280', margin: 0 }}>{k.icon} {k.label}</p>
                    <p style={{ fontSize: '18px', fontWeight: '700', color: '#fff', margin: '2px 0 0' }}>{kpi.value}</p>
                  </div>
                  <span style={{
                    fontSize: '12px', fontWeight: '600', padding: '2px 8px', borderRadius: '6px',
                    color: kpi.trend === 'up' ? '#22C55E' : kpi.trend === 'down' ? '#EF4444' : '#9CA3AF',
                    background: kpi.trend === 'up' ? 'rgba(34,197,94,0.1)' : kpi.trend === 'down' ? 'rgba(239,68,68,0.1)' : 'rgba(156,163,175,0.1)',
                  }}>
                    {kpi.change}
                  </span>
                </div>
              );
            })}

            {/* Insights preview */}
            {dashboardData.insights?.length > 0 && (
              <div style={{
                background: '#111827',
                border: '1px solid #1F2937',
                borderRadius: '10px',
                padding: '12px 14px',
              }}>
                <p style={{ fontSize: '11px', color: '#6B7280', marginBottom: '8px', fontWeight: '600' }}>
                  💡 KEY INSIGHTS
                </p>
                {dashboardData.insights.slice(0, 2).map((ins, i) => (
                  <p key={i} style={{ fontSize: '12px', color: '#9CA3AF', lineHeight: 1.5, margin: '0 0 6px', paddingLeft: '10px', borderLeft: '2px solid #2563EB' }}>
                    {ins}
                  </p>
                ))}
              </div>
            )}

            <motion.button
              whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(37,99,235,0.3)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/dashboard-view')}
              style={{
                padding: '12px',
                background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
                border: 'none',
                borderRadius: '10px',
                color: '#fff',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                fontFamily: 'Inter, sans-serif',
                width: '100%',
              }}
            >
              📊 View Full Dashboard
            </motion.button>
          </motion.div>
        ) : (
          <div style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            padding: '40px 20px',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '48px' }}>📊</div>
            <p style={{ fontSize: '14px', fontWeight: '500', color: '#6B7280' }}>
              Ask a question to generate your dashboard
            </p>
            <p style={{ fontSize: '12px', color: '#4B5563' }}>
              Try: "Show sales performance for Q1 2026"
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
