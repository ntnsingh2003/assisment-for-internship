import { motion } from 'framer-motion';

export default function DataTable({ data, delay = 0 }) {
  if (!data?.length) return null;

  const statusStyle = {
    positive: { color: '#22C55E', background: 'rgba(34, 197, 94, 0.1)', border: '1px solid rgba(34, 197, 94, 0.2)' },
    negative: { color: '#EF4444', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)' },
    neutral: { color: '#9CA3AF', background: 'rgba(156, 163, 175, 0.1)', border: '1px solid rgba(156, 163, 175, 0.2)' },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      style={{
        background: '#111827',
        border: '1px solid #1F2937',
        borderRadius: '14px',
        overflow: 'hidden',
      }}
    >
      <div style={{ padding: '16px 20px', borderBottom: '1px solid #1F2937' }}>
        <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#fff', margin: 0 }}>
          Metrics Overview
        </h3>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {['Metric', 'Current', 'Previous', 'Change', 'Status'].map((h) => (
                <th key={h} style={{
                  padding: '10px 20px',
                  textAlign: 'left',
                  fontSize: '11px',
                  fontWeight: '600',
                  color: '#6B7280',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  background: '#0D131F',
                  whiteSpace: 'nowrap',
                }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <motion.tr
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: delay + idx * 0.05 }}
                style={{
                  borderTop: '1px solid #1F2937',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(37, 99, 235, 0.04)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
              >
                <td style={{ padding: '12px 20px', fontSize: '13px', fontWeight: '500', color: '#E5E7EB' }}>
                  {row.metric}
                </td>
                <td style={{ padding: '12px 20px', fontSize: '13px', color: '#fff', fontWeight: '600' }}>
                  {row.current}
                </td>
                <td style={{ padding: '12px 20px', fontSize: '13px', color: '#9CA3AF' }}>
                  {row.previous}
                </td>
                <td style={{ padding: '12px 20px', fontSize: '13px', color: '#E5E7EB' }}>
                  {row.change}
                </td>
                <td style={{ padding: '12px 20px' }}>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: '600',
                    padding: '3px 10px',
                    borderRadius: '99px',
                    ...statusStyle[row.status || 'neutral'],
                  }}>
                    {row.status === 'positive' ? '↑ Up' : row.status === 'negative' ? '↓ Down' : '→ Stable'}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
