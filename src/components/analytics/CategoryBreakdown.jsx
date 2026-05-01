import { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { useTasks } from '../../context/TaskContext';
import { categoryColors, getLastNDays } from '../../utils/helpers';
import Card from '../common/Card';
import './CategoryBreakdown.css';

const CategoryBreakdown = () => {
  const { getSessionsByDateRange } = useTasks();

  const data = useMemo(() => {
    const last30Days = getLastNDays(30);
    const sessions = getSessionsByDateRange(last30Days[0], last30Days[29]);

    const categoryTotals = sessions.reduce((acc, session) => {
      const cat = session.category || 'other';
      acc[cat] = (acc[cat] || 0) + session.durationMinutes;
      return acc;
    }, {});

    return Object.entries(categoryTotals)
      .map(([name, value]) => ({
        name: name.charAt(0).toUpperCase() + name.slice(1),
        value,
        color: categoryColors[name] || categoryColors.other
      }))
      .sort((a, b) => b.value - a.value);
  }, [getSessionsByDateRange]);

  const totalMinutes = data.reduce((sum, d) => sum + d.value, 0);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const percent = ((payload[0].value / totalMinutes) * 100).toFixed(1);
      return (
        <div className="category-tooltip">
          <div className="tooltip-header">
            <span
              className="tooltip-dot"
              style={{ background: payload[0].payload.color }}
            />
            <span>{payload[0].name}</span>
          </div>
          <p className="tooltip-value">{payload[0].value} minutes</p>
          <p className="tooltip-percent">{percent}% of total</p>
        </div>
      );
    }
    return null;
  };

  if (data.length === 0) {
    return (
      <Card className="category-breakdown-card">
        <h3 className="chart-title">Category Breakdown</h3>
        <div className="empty-chart">
          <p>No data available yet</p>
          <span>Start focusing to see your breakdown</span>
        </div>
      </Card>
    );
  }

  return (
    <Card className="category-breakdown-card">
      <h3 className="chart-title">Category Breakdown (30 days)</h3>
      <div className="category-chart-container">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="bottom"
              height={36}
              formatter={(value) => (
                <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
                  {value}
                </span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="category-list">
        {data.map((cat) => (
          <div key={cat.name} className="category-item">
            <div className="category-info">
              <span className="category-dot" style={{ background: cat.color }} />
              <span className="category-name">{cat.name}</span>
            </div>
            <span className="category-value">
              {Math.round(cat.value / 60)}h {cat.value % 60}m
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default CategoryBreakdown;
