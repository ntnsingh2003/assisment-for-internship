import { motion } from 'framer-motion';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from 'recharts';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#1F2937',
      border: '1px solid #374151',
      borderRadius: '10px',
      padding: '10px 14px',
      fontSize: '13px',
    }}>
      <p style={{ color: payload[0].payload.color || '#60A5FA', fontWeight: '600' }}>
        {payload[0].name}
      </p>
      <p style={{ color: '#E5E7EB' }}>Share: <strong>{payload[0].value}%</strong></p>
    </div>
  );
};

const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.06) return null;
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export default function SegmentChart({ data, delay = 0 }) {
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
          Customer Segments
        </h3>
        <p style={{ fontSize: '12px', color: '#6B7280', marginTop: '2px' }}>Distribution by segment type</p>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
            labelLine={false}
            label={renderCustomLabel}
          >
            {data?.map((entry, index) => (
              <Cell
                key={index}
                fill={entry.color || `hsl(${220 + index * 30}, 70%, ${45 + index * 8}%)`}
                stroke="transparent"
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: '12px', color: '#9CA3AF' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
