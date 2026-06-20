import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HomeIcon,
  ChartBarIcon,
  DocumentTextIcon,
  Cog6ToothIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';

const navItems = [
  { to: '/dashboard', icon: HomeIcon, label: 'Home' },
  { to: '/dashboard-view', icon: ChartBarIcon, label: 'Dashboards' },
  { to: '/report', icon: DocumentTextIcon, label: 'Reports' },
  { to: '/settings', icon: Cog6ToothIcon, label: 'Settings' },
];

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <motion.aside
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      style={{
        width: '72px',
        minHeight: '100vh',
        background: 'var(--bg-card)',
        borderRight: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: '20px',
        paddingBottom: '20px',
        gap: '8px',
        position: 'relative',
        flexShrink: 0,
      }}
    >
      {/* Logo */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        onClick={() => navigate('/dashboard')}
        style={{
          width: '44px',
          height: '44px',
          background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          marginBottom: '24px',
          boxShadow: '0 0 20px rgba(37, 99, 235, 0.4)',
        }}
      >
        <SparklesIcon style={{ width: '22px', height: '22px', color: '#fff' }} />
      </motion.div>

      {/* Nav Items */}
      {navItems.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          title={label}
          style={({ isActive }) => ({
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: isActive ? 'rgba(37, 99, 235, 0.2)' : 'transparent',
            border: isActive ? '1px solid rgba(37, 99, 235, 0.4)' : '1px solid transparent',
            color: isActive ? '#2563EB' : '#9CA3AF',
            transition: 'all 0.2s ease',
            textDecoration: 'none',
          })}
          onMouseEnter={(e) => {
            if (!e.currentTarget.classList.contains('active')) {
              e.currentTarget.style.background = 'rgba(37, 99, 235, 0.1)';
              e.currentTarget.style.color = '#fff';
            }
          }}
          onMouseLeave={(e) => {
            if (!e.currentTarget.style.border.includes('rgba(37')) {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#9CA3AF';
            }
          }}
        >
          <Icon style={{ width: '20px', height: '20px' }} />
        </NavLink>
      ))}

      {/* Bottom DSI text */}
      <div style={{ marginTop: 'auto', marginBottom: '8px' }}>
        <div style={{
          width: '36px',
          height: '36px',
          borderRadius: '8px',
          background: 'rgba(37, 99, 235, 0.1)',
          border: '1px solid rgba(37, 99, 235, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '10px',
          fontWeight: '700',
          color: '#2563EB',
          letterSpacing: '0.5px',
        }}>
          DSI
        </div>
      </div>
    </motion.aside>
  );
}
