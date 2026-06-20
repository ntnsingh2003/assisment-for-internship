import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircleIcon, ExclamationCircleIcon } from '@heroicons/react/24/outline';

const stages = [
  { key: 'analyzing', label: 'Analyzing your query…', icon: '🔍' },
  { key: 'generating', label: 'Generating dashboard data…', icon: '⚡' },
  { key: 'rendering', label: 'Building your dashboard…', icon: '📊' },
];

export default function LoadingAnimation({ stage }) {
  // Parse retrying state: "retrying:14:1:3"
  const isRetrying = stage?.startsWith('retrying:');
  let retrySeconds = 0, retryAttempt = 1, retryMax = 3;
  if (isRetrying) {
    const parts = stage.split(':');
    retrySeconds = parseInt(parts[1], 10) || 0;
    retryAttempt = parseInt(parts[2], 10) || 1;
    retryMax = parseInt(parts[3], 10) || 3;
  }

  const currentIdx = isRetrying
    ? 1 // "generating" step stays highlighted during retry
    : stages.findIndex((s) => s.key === stage);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      style={{
        background: '#111827',
        border: '1px solid #1F2937',
        borderRadius: '16px',
        padding: '20px 24px',
        maxWidth: '420px',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {stages.map((s, idx) => {
          const isDone = idx < currentIdx;
          const isActive = idx === currentIdx;
          return (
            <motion.div
              key={s.key}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.15 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 14px',
                borderRadius: '10px',
                background: isActive
                  ? isRetrying
                    ? 'rgba(245, 158, 11, 0.1)'
                    : 'rgba(37, 99, 235, 0.12)'
                  : isDone
                  ? 'rgba(34, 197, 94, 0.06)'
                  : 'rgba(255,255,255,0.02)',
                border: isActive
                  ? isRetrying
                    ? '1px solid rgba(245, 158, 11, 0.35)'
                    : '1px solid rgba(37, 99, 235, 0.3)'
                  : isDone
                  ? '1px solid rgba(34, 197, 94, 0.2)'
                  : '1px solid transparent',
                transition: 'all 0.3s ease',
              }}
            >
              {/* Status icon */}
              <div style={{ width: '20px', flexShrink: 0 }}>
                {isDone ? (
                  <CheckCircleIcon style={{ width: '20px', color: '#22C55E' }} />
                ) : isActive ? (
                  isRetrying ? (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      style={{ fontSize: '16px', lineHeight: 1 }}
                    >
                      ⏳
                    </motion.div>
                  ) : (
                    <div style={{ display: 'flex', gap: '3px', alignItems: 'center' }}>
                      <span className="typing-dot" />
                      <span className="typing-dot" />
                      <span className="typing-dot" />
                    </div>
                  )
                ) : (
                  <div style={{
                    width: '8px', height: '8px', borderRadius: '50%',
                    background: '#374151', margin: '0 6px',
                  }} />
                )}
              </div>

              <span style={{
                fontSize: '13px',
                fontWeight: isActive ? '600' : '400',
                color: isDone ? '#22C55E' : isActive ? (isRetrying ? '#FCD34D' : '#FFFFFF') : '#6B7280',
              }}>
                {s.icon} {s.label}
              </span>

              {/* Active progress bar */}
              {isActive && !isRetrying && (
                <div style={{ marginLeft: 'auto', flex: 1, maxWidth: '80px' }}>
                  <div style={{
                    height: '3px',
                    background: '#1F2937',
                    borderRadius: '99px',
                    overflow: 'hidden',
                  }}>
                    <motion.div
                      initial={{ width: '0%' }}
                      animate={{ width: '90%' }}
                      transition={{ duration: 2.5, ease: 'easeInOut' }}
                      style={{ height: '100%', background: '#2563EB', borderRadius: '99px' }}
                    />
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}

        {/* ── Rate-limit countdown banner ── */}
        {isRetrying && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: 'rgba(245, 158, 11, 0.08)',
              border: '1px solid rgba(245, 158, 11, 0.25)',
              borderRadius: '10px',
              padding: '10px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            {/* Circular countdown ring */}
            <div style={{ position: 'relative', width: '36px', height: '36px', flexShrink: 0 }}>
              <svg width="36" height="36" viewBox="0 0 36 36" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="18" cy="18" r="15" fill="none" stroke="#374151" strokeWidth="3" />
                <motion.circle
                  cx="18" cy="18" r="15"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 15}`}
                  strokeDashoffset={`${2 * Math.PI * 15 * (1 - retrySeconds / (15 * Math.pow(2, retryAttempt - 1)))}`}
                  style={{ transition: 'stroke-dashoffset 1s linear' }}
                />
              </svg>
              <span style={{
                position: 'absolute', inset: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '10px', fontWeight: '700', color: '#FCD34D',
              }}>
                {retrySeconds}
              </span>
            </div>

            <div>
              <div style={{ fontSize: '12px', fontWeight: '600', color: '#FCD34D' }}>
                Rate limited — auto-retrying…
              </div>
              <div style={{ fontSize: '11px', color: '#9CA3AF', marginTop: '2px' }}>
                Attempt {retryAttempt} of {retryMax} · waiting {retrySeconds}s
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
