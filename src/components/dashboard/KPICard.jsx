import { motion } from 'framer-motion';
import { ArrowTrendingUpIcon, ArrowTrendingDownIcon, MinusIcon } from '@heroicons/react/24/solid';

export default function KPICard({ label, value, change, trend, icon, delay = 0 }) {
  const trendColor = trend === 'up' ? '#22C55E' : trend === 'down' ? '#EF4444' : '#9CA3AF';
  const TrendIcon = trend === 'up' ? ArrowTrendingUpIcon : trend === 'down' ? ArrowTrendingDownIcon : MinusIcon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: 'easeOut' }}
      whileHover={{
        y: -4,
        boxShadow: '0 8px 32px rgba(37, 99, 235, 0.15)',
        borderColor: 'rgba(37, 99, 235, 0.3)',
      }}
      style={{
        background: '#111827',
        border: '1px solid #1F2937',
        borderRadius: '14px',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        cursor: 'default',
        transition: 'all 0.25s ease',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Glow accent */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '2px',
        background: `linear-gradient(90deg, transparent, ${trendColor}40, transparent)`,
      }} />

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '12px', fontWeight: '500', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          {label}
        </span>
        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '8px',
          background: 'rgba(37, 99, 235, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '16px',
        }}>
          {icon}
        </div>
      </div>

      {/* Value */}
      <div style={{ fontSize: '28px', fontWeight: '700', color: '#fff', lineHeight: 1 }}>
        {value}
      </div>

      {/* Change */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '3px',
          background: `${trendColor}15`,
          border: `1px solid ${trendColor}30`,
          borderRadius: '6px',
          padding: '2px 8px',
        }}>
          <TrendIcon style={{ width: '12px', color: trendColor }} />
          <span style={{ fontSize: '12px', fontWeight: '600', color: trendColor }}>{change}</span>
        </div>
        <span style={{ fontSize: '11px', color: '#6B7280' }}>vs last period</span>
      </div>
    </motion.div>
  );
}
