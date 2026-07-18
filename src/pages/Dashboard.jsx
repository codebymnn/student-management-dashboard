import { useMemo, useState } from 'react';
import { useStudents } from '../context/StudentContext';
import StatsCards from '../components/dashboard/StatsCards';
import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';

function Dashboard() {
  const { students } = useStudents();
  const navigate = useNavigate();
  const [selectedClass, setSelectedClass] = useState('');

  const stats = useMemo(() => {
    const active = students.filter((student) => student.status === 'Active').length;
    const inactive = students.length - active;
    const classBreakdown = students.reduce((acc, student) => {
      const current = acc[student.className] || 0;
      acc[student.className] = current + 1;
      return acc;
    }, {});

    return {
      total: students.length,
      active,
      inactive,
      classBreakdown,
    };
  }, [students]);

  const filteredByClass = selectedClass
    ? students.filter((student) => student.className === selectedClass)
    : students;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Overview</p>
          <h2>Dashboard</h2>
        </div>
        <Button onClick={() => navigate('/students/new')}>Add New Student</Button>
      </div>

      <section className="hero-panel">
        <div>
          <p className="eyebrow">Premium control center</p>
          <h2>Manage students with elegance and speed.</h2>
          <p>Track enrollments, monitor activity, and keep every record polished in one place.</p>
        </div>
        <div className="hero-metrics">
          <div className="hero-metric">
            <span>Total</span>
            <strong>{stats.total}</strong>
          </div>
          <div className="hero-metric">
            <span>Active</span>
            <strong>{stats.active}</strong>
          </div>
          <div className="hero-metric">
            <span>Inactive</span>
            <strong>{stats.inactive}</strong>
          </div>
        </div>
      </section>

      <StatsCards stats={{ total: stats.total, active: stats.active, inactive: stats.inactive }} />

      <section className="card-section">
        <div className="section-heading">
          <h3>Students by Class</h3>
          <select value={selectedClass} onChange={(event) => setSelectedClass(event.target.value)}>
            <option value="">All Classes</option>
            {Object.keys(stats.classBreakdown).map((className) => (
              <option key={className} value={className}>
                {className}
              </option>
            ))}
          </select>
        </div>
        <div className="stats-grid compact">
          {Object.entries(stats.classBreakdown).map(([className, count]) => (
            <div key={className} className="stat-card secondary">
              <p>Class {className}</p>
              <h3>{count}</h3>
            </div>
          ))}
        </div>
        <div className="list-preview">
          {filteredByClass.slice(0, 5).map((student) => (
            <div key={student.id} className="preview-item">
              <span>{student.fullName}</span>
              <span>{student.className}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
