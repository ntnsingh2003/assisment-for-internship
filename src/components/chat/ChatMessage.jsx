import { motion } from 'framer-motion';
import { SparklesIcon, UserCircleIcon } from '@heroicons/react/24/solid';
import { ExclamationCircleIcon } from '@heroicons/react/24/outline';

export default function ChatMessage({ message, onViewDashboard }) {
  const isUser = message.role === 'user';
  const isError = message.role === 'error';
  const isAssistant = message.role === 'assistant';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      style={{
        display: 'flex',
        flexDirection: isUser ? 'row-reverse' : 'row',
        gap: '12px',
        alignItems: 'flex-start',
        maxWidth: '100%',
      }}
    >
      {/* Avatar */}
      <div style={{
        width: '34px',
        height: '34px',
        borderRadius: '10px',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: isUser
          ? 'linear-gradient(135deg, #2563EB, #1D4ED8)'
          : isError
          ? 'rgba(239, 68, 68, 0.2)'
          : 'linear-gradient(135deg, #111827, #1F2937)',
        border: isUser ? 'none' : isError ? '1px solid rgba(239, 68, 68, 0.3)' : '1px solid #1F2937',
      }}>
        {isUser ? (
          <UserCircleIcon style={{ width: '20px', color: '#fff' }} />
        ) : isError ? (
          <ExclamationCircleIcon style={{ width: '18px', color: '#EF4444' }} />
        ) : (
          <SparklesIcon style={{ width: '18px', color: '#2563EB' }} />
        )}
      </div>

      {/* Bubble */}
      <div style={{ flex: 1, maxWidth: isUser ? '70%' : '85%', display: 'flex', flexDirection: isUser ? 'row-reverse' : 'row' }}>
        <div style={{
          background: isUser
            ? 'linear-gradient(135deg, #2563EB, #1D4ED8)'
            : isError
            ? 'rgba(239, 68, 68, 0.08)'
            : '#111827',
          border: isUser
            ? 'none'
            : isError
            ? '1px solid rgba(239, 68, 68, 0.25)'
            : '1px solid #1F2937',
          borderRadius: isUser ? '16px 4px 16px 16px' : '4px 16px 16px 16px',
          padding: '12px 16px',
        }}>
          {/* Query understanding badge */}
          {isAssistant && message.queryUnderstanding && (
            <div style={{
              fontSize: '11px',
              color: '#60A5FA',
              background: 'rgba(37, 99, 235, 0.1)',
              border: '1px solid rgba(37, 99, 235, 0.2)',
              borderRadius: '6px',
              padding: '3px 8px',
              marginBottom: '8px',
              display: 'inline-block',
              fontWeight: '500',
            }}>
              📍 {message.queryUnderstanding}
            </div>
          )}

          <p style={{
            fontSize: '14px',
            lineHeight: '1.6',
            color: isUser ? '#fff' : isError ? '#FCA5A5' : '#E5E7EB',
            margin: 0,
          }}>
            {message.content}
          </p>

          {/* View Dashboard button */}
          {isAssistant && message.hasDashboard && (
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: '0 0 20px rgba(37,99,235,0.4)' }}
              whileTap={{ scale: 0.97 }}
              onClick={onViewDashboard}
              style={{
                marginTop: '12px',
                padding: '8px 18px',
                background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
                border: 'none',
                borderRadius: '8px',
                color: '#fff',
                fontSize: '13px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              <span>📊</span> View Dashboard
            </motion.button>
          )}

          {/* Timestamp */}
          <p style={{
            fontSize: '10px',
            color: isUser ? 'rgba(255,255,255,0.5)' : '#6B7280',
            marginTop: '6px',
            textAlign: isUser ? 'left' : 'right',
          }}>
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
