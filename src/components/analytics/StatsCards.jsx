import "./StatsCards.css";

export default function StatsCard({ title, value, subtitle }) {
  return (
    <div className="stats-card">
      <h3 className="stats-card-title">{title}</h3>
      <p className="stats-card-value">{value}</p>
      {subtitle && <span className="stats-card-subtitle">{subtitle}</span>}
    </div>
  );
}