const NAV = [
  { id: 'dashboard',    icon: 'ti-layout-dashboard', label: 'Dashboard' },
  { id: 'students',     icon: 'ti-users',            label: 'All Students' },
  { id: 'topstudents',  icon: 'ti-trophy',           label: 'Top Students' },
];

export default function Sidebar({ page, onNavigate, totalStudents, user, onLogout }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h1>
          <i className="ti ti-school" aria-hidden="true" />
          UniTrack
        </h1>
        <p>Student Management</p>
      </div>

      <nav className="sidebar-nav">
        {NAV.map(n => (
          <button
            key={n.id}
            className={`nav-item ${page === n.id ? 'active' : ''}`}
            onClick={() => onNavigate(n.id)}
          >
            <i className={`ti ${n.icon}`} aria-hidden="true" />
            {n.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-user">
        <div className="avatar" style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary)' }}>
          {user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
        </div>
        <div style={{ flex: 1, overflow: 'hidden' }}>
          <div style={{ fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {user.name}
          </div>
          <div style={{ fontSize: 11, color: 'var(--color-text-muted)', textTransform: 'capitalize' }}>
            {user.role}
          </div>
        </div>
        <button className="btn btn-sm" title="Log out" onClick={onLogout}>
          <i className="ti ti-logout" />
        </button>
      </div>

      <div className="sidebar-footer">
        {totalStudents} students enrolled
      </div>
    </aside>
  );
}
