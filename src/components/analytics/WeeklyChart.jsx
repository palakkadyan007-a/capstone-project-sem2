import { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { useTasks } from '../../context/TaskContext';
import { getLastNDays, getDayName } from '../../utils/helpers';
import { useTheme } from '../../context/ThemeContext';
import Card from '../common/Card';
import './WeeklyChart.css';

const WeeklyChart = () => {
  const { getSessionsByDateRange } = useTasks();
  const { isDark } = useTheme();

  const chartData = useMemo(() => {
    const last7Days = getLastNDays(7);
    
    return last7Days.map((date) => {
      const sessions = getSessionsByDateRange(date, date);
      const totalMinutes = sessions.reduce((sum, s) => sum + s.durationMinutes, 0);
      
      return {
        date,
        day: getDayName(date),
        minutes: totalMinutes,
        hours: (totalMinutes / 60).toFixed(1)
      };
    });
  }, [getSessionsByDateRange]);

  const maxMinutes = Math.max(...chartData.map((d) => d.minutes), 60);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="chart-tooltip">
          <p className="tooltip-label">{label}</p>
          <p className="tooltip-value">{payload[0].value} minutes</p>
          <p className="tooltip-hours">({payload[0].payload.hours}h)</p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="weekly-chart-card">
      <h3 className="chart-title">Weekly Focus Time</h3>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={isDark ? '#334155' : '#e2e8f0'}
              vertical={false}
            />
            <XAxis
              dataKey="day"
              tick={{ fill: isDark ? '#94a3b8' : '#64748b', fontSize: 12 }}
              axisLine={{ stroke: isDark ? '#334155' : '#e2e8f0' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: isDark ? '#94a3b8' : '#64748b', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              domain={[0, maxMinutes]}
              tickFormatter={(value) => `${value}m`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
            <Bar dataKey="minutes" radius={[6, 6, 0, 0]} maxBarSize={50}>
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={index === chartData.length - 1 ? '#6366f1' : isDark ? '#475569' : '#cbd5e1'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default WeeklyChart;
