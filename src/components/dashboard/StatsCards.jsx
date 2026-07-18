import PropTypes from 'prop-types';

function StatCard({ label, value, tone = 'primary' }) {
  return (
    <div className={`stat-card ${tone}`}>
      <p>{label}</p>
      <h3>{value}</h3>
    </div>
  );
}

StatCard.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  tone: PropTypes.oneOf(['primary', 'secondary', 'accent']),
};

function StatsCards({ stats }) {
  return (
    <div className="stats-grid">
      <StatCard label="Total Students" value={stats.total} tone="primary" />
      <StatCard label="Active" value={stats.active} tone="secondary" />
      <StatCard label="Inactive" value={stats.inactive} tone="accent" />
    </div>
  );
}

StatsCards.propTypes = {
  stats: PropTypes.shape({
    total: PropTypes.number.isRequired,
    active: PropTypes.number.isRequired,
    inactive: PropTypes.number.isRequired,
  }).isRequired,
};

export default StatsCards;
