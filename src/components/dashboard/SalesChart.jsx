import { motion } from 'framer-motion';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#1F2937',
      border: '1px solid #374151',
      borderRadius: '10px',
      padding: '10px 14px',
      fontSize: '13px',
    }}>
      <p style={{ color: '#9CA3AF', marginBottom: '6px', fontWeight: '600' }}>{label}</p>
      <p style={{ color: '#60A5FA', margin: '2px 0' }}>
        Sales: <strong>${(payload[0].value / 1000).toFixed(0)}K</strong>
      </p>
      {payload[1] && (
        <p style={{ color: '#34D399', margin: '2px 0' }}>
          Growth: <strong>{payload[1].value}%</strong>
        </p>
      )}
    </div>
  );
};

export default function SalesChart({ data, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      style={{
        background: '#111827',
        border: '1px solid #1F2937',
        borderRadius: '14px',
        padding: '20px',
      }}
    >
      <div style={{ marginBottom: '16px' }}>
        <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#fff', margin: 0 }}>
          Sales by Region
        </h3>
        <p style={{ fontSize: '12px', color: '#6B7280', marginTop: '2px' }}>Regional performance overview</p>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }} barSize={28}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" horizontal={true} vertical={false} />
          <XAxis
            dataKey="region"
            tick={{ fill: '#6B7280', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#6B7280', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(37,99,235,0.05)' }} />
          <Bar dataKey="sales" name="Sales" radius={[6, 6, 0, 0]}>
            {data?.map((entry, index) => (
              <Cell
                key={index}
                fill={`rgba(37, 99, 235, ${0.4 + (index % 5) * 0.12})`}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
