import { getInitials, getAvatarColor, getStatusBadgeClass, getTopStudents, classLabel } from '../data';

export default function Dashboard({ students, onAddStudent, onExport }) {
  const total = students.length;
  const active = students.filter(s => s.status === 'Active').length;
  const avgPct = total ? (students.reduce((a, s) => a + s.percentage, 0) / total).toFixed(1) : '—';

  const classCounts = {};
  students.forEach(s => {
    const key = classLabel(s.cls, s.section);
    classCounts[key] = (classCounts[key] || 0) + 1;
  });
  const classEntries = Object.entries(classCounts).sort((a, b) => b[1] - a[1]);
  const topClass = classEntries[0];

  const recentStudents = [...students].slice(-4).reverse();
  const topStudents = getTopStudents(students, { limit: 5 });

  const pctGroups = [
    { label: 'Excellent', range: '≥ 85%', cls: 'badge-success', count: students.filter(s => s.percentage >= 85).length },
    { label: 'Good',      range: '60–84%', cls: 'badge-info',    count: students.filter(s => s.percentage >= 60 && s.percentage < 85).length },
    { label: 'Average',   range: '40–59%', cls: 'badge-warning', count: students.filter(s => s.percentage >= 40 && s.percentage < 60).length },
    { label: 'At Risk',   range: '< 40%',  cls: 'badge-danger',  count: students.filter(s => s.percentage < 40).length },
  ];

  return (
    <>
      <div className="page-header">
        <h2>Dashboard</h2>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={onAddStudent}>
            <i className="ti ti-plus" /> Add Student
          </button>
          <button className="btn" onClick={onExport}>
            <i className="ti ti-download" /> Export CSV
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">Total Students</div>
          <div className="value">{total}</div>
          <div className="sub">Enrolled</div>
        </div>
        <div className="stat-card">
          <div className="label">Active</div>
          <div className="value" style={{ color: 'var(--success-text)' }}>{active}</div>
          <div className="sub">{total ? Math.round(active / total * 100) : 0}% of total</div>
        </div>
        <div className="stat-card">
          <div className="label">Avg. Percentage</div>
          <div className="value">{avgPct}{total ? '%' : ''}</div>
          <div className="sub">Across all students</div>
        </div>
        <div className="stat-card">
          <div className="label">Top Class</div>
          <div className="value" style={{ fontSize: 15, paddingTop: 4 }}>
            {topClass ? topClass[0] : '—'}
          </div>
          <div className="sub">{topClass ? `${topClass[1]} students` : ''}</div>
        </div>
      </div>

      {/* Two-column charts */}
      <div className="dash-grid">
        {/* Class bars */}
        <div className="card">
          <div className="card-title">Students by Class</div>
          {classEntries.map(([cls, count]) => (
            <div key={cls} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <div style={{ fontSize: 12, color: 'var(--color-text-muted)', width: 110, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {cls}
              </div>
              <div className="bar-bg">
                <div className="bar-fill" style={{ width: `${Math.round(count / total * 100)}%` }} />
              </div>
              <div style={{ fontSize: 12, fontWeight: 500, width: 18, textAlign: 'right' }}>{count}</div>
            </div>
          ))}
        </div>

        {/* Recently added */}
        <div className="card">
          <div className="card-title">Recently Added</div>
          {recentStudents.map(s => (
            <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <div
                className="avatar"
                style={{ background: getAvatarColor(s.id) + '22', color: getAvatarColor(s.id) }}
              >
                {getInitials(s.name)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{s.name}</div>
                <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{classLabel(s.cls, s.section)}</div>
              </div>
              <span className={`badge ${getStatusBadgeClass(s.status)}`}>{s.status}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Top Students preview */}
      <div className="card">
        <div className="card-title">
          <i className="ti ti-trophy" style={{ marginRight: 6, color: 'var(--warning-text)' }} />
          Top Students
        </div>
        {topStudents.map((s, i) => (
          <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <div style={{ width: 20, textAlign: 'center', fontSize: 12, fontWeight: 600, color: 'var(--color-text-muted)' }}>
              {i + 1}
            </div>
            <div
              className="avatar"
              style={{ background: getAvatarColor(s.id) + '22', color: getAvatarColor(s.id) }}
            >
              {getInitials(s.name)}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{s.name}</div>
              <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{classLabel(s.cls, s.section)}</div>
            </div>
            <span className="badge badge-success">{s.percentage}%</span>
          </div>
        ))}
      </div>

      {/* Percentage Distribution */}
      <div className="card">
        <div className="card-title">Percentage Distribution</div>
        <div className="gpa-grid">
          {pctGroups.map(g => (
            <div key={g.label} className="gpa-cell">
              <div className="gpa-num">{g.count}</div>
              <div style={{ margin: '4px 0' }}>
                <span className={`badge ${g.cls}`}>{g.label}</span>
              </div>
              <div className="gpa-range">{g.range}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
