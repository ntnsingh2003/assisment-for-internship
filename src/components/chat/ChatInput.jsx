import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { PaperAirplaneIcon, MicrophoneIcon } from '@heroicons/react/24/solid';

const SUGGESTED_QUERIES = [
  'Show sales performance for Q1 2026',
  'Revenue breakdown by region last quarter',
  'Customer acquisition trends this year',
  'Top performing products by revenue',
];

export default function ChatInput({ onSend, isLoading }) {
  const [value, setValue] = useState('');
  const textareaRef = useRef(null);

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed || isLoading) return;
    onSend(trimmed);
    setValue('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = (e) => {
    setValue(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {/* Suggested queries */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {SUGGESTED_QUERIES.map((q) => (
          <motion.button
            key={q}
            whileHover={{ scale: 1.02, borderColor: '#2563EB' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => !isLoading && onSend(q)}
            disabled={isLoading}
            style={{
              padding: '5px 12px',
              background: 'rgba(37, 99, 235, 0.06)',
              border: '1px solid #1F2937',
              borderRadius: '99px',
              color: '#9CA3AF',
              fontSize: '12px',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              fontFamily: 'Inter, sans-serif',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap',
            }}
          >
            {q}
          </motion.button>
        ))}
      </div>

      {/* Input box */}
      <div style={{
        display: 'flex',
        alignItems: 'flex-end',
        gap: '10px',
        background: '#111827',
        border: '1px solid #1F2937',
        borderRadius: '14px',
        padding: '12px 14px',
        transition: 'border-color 0.2s',
      }}
        onFocus={() => {}}
        onBlurCapture={() => {}}
      >
        <textarea
          ref={textareaRef}
          value={value}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          placeholder="Ask about your business data…"
          disabled={isLoading}
          rows={1}
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: '#fff',
            fontSize: '14px',
            fontFamily: 'Inter, sans-serif',
            resize: 'none',
            lineHeight: '1.5',
            maxHeight: '120px',
            overflowY: 'auto',
          }}
        />

        <motion.button
          whileHover={{ scale: 1.1, boxShadow: '0 0 16px rgba(37,99,235,0.5)' }}
          whileTap={{ scale: 0.9 }}
          onClick={handleSend}
          disabled={!value.trim() || isLoading}
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            background: value.trim() && !isLoading
              ? 'linear-gradient(135deg, #2563EB, #1D4ED8)'
              : '#1F2937',
            border: 'none',
            cursor: value.trim() && !isLoading ? 'pointer' : 'not-allowed',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background 0.2s',
            flexShrink: 0,
          }}
        >
          <PaperAirplaneIcon style={{
            width: '16px',
            color: value.trim() && !isLoading ? '#fff' : '#6B7280',
          }} />
        </motion.button>
      </div>

      <p style={{ fontSize: '11px', color: '#4B5563', textAlign: 'center' }}>
        Press Enter to send · Shift+Enter for new line
      </p>
    </div>
  );
}
