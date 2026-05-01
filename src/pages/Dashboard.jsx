import StatsCards from '../components/analytics/StatsCard';
import WeeklyChart from '../components/analytics/WeeklyChart';

const Dashboard = () => {
  return (
    <div className="main-content">
      <StatsCard />
      <div style={{ marginTop: '24px' }}>
        <WeeklyChart />
      </div>
    </div>
  );
};

export default Dashboard;