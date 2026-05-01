import WeeklyChart from '../components/analytics/WeeklyChart';
import CategoryBreakdown from '../components/analytics/CategoryBreakdown';

const Analytics = () => {
  return (
    <div className="main-content">
      <WeeklyChart />
      <div style={{ marginTop: '24px' }}>
        <CategoryBreakdown />
      </div>
    </div>
  );
};

export default Analytics;