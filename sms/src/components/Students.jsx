import { useState } from 'react';
import { getInitials, getAvatarColor, getPercentageBadgeClass, getStatusBadgeClass, classLabel } from '../data';
import ClassSelector from './ClassSelector';

export default function Students({ students, onAdd, onEdit, onDelete, onExport, lockedClass }) {
  const [search, setSearch] = useState('');
  const [cls, setCls] = useState(lockedClass ? lockedClass.cls : '');
  const [section, setSection] = useState(lockedClass ? lockedClass.section : '');

  const filtered = students.filter(s => {
    const q = search.toLowerCase();
    const matchQ = !q ||
      s.name.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q) ||
      s.subject.toLowerCase().includes(q);
    const matchCls = !cls || s.cls === cls;
    const matchSection = !section || s.section === section;
    return matchQ && matchCls && matchSection;
  });

  const clearFilters = () => {
    setSearch('');
    if (!lockedClass) { setCls(''); setSection(''); }
  };

  return (
    <>
      <div className="page-header">
        <h2>All Students</h2>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={onAdd}>
            <i className="ti ti-plus" /> Add Student
          </button>
          <button className="btn" onClick={onExport}>
            <i className="ti ti-download" /> Export CSV
          </button>
        </div>
      </div>

      <div className="card">
        <div className="search-bar">
          <i className="ti ti-search" style={{ fontSize: 16, color: 'var(--color-text-muted)' }} />
          <input
            placeholder="Search by name, email or subject…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <ClassSelector
            cls={cls}
            section={section}
            onClsChange={c => { setCls(c); if (!c) setSection(''); }}
            onSectionChange={setSection}
            lockedClass={lockedClass}
          />
          {(search || (!lockedClass && (cls || section))) && (
            <button className="btn btn-sm" onClick={clearFilters}>
              <i className="ti ti-x" /> Clear
            </button>
          )}
        </div>

        <div className="result-count">
          {filtered.length} student{filtered.length !== 1 ? 's' : ''} found
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <i className="ti ti-users-minus" />
            <div>No students match your search.</div>
            <button className="btn" style={{ marginTop: 12 }} onClick={clearFilters}>
              Clear filters
            </button>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Class</th>
                  <th>Roll No.</th>
                  <th>Subject</th>
                  <th>Percentage</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(s => (
                  <tr key={s.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div
                          className="avatar"
                          style={{ background: getAvatarColor(s.id) + '22', color: getAvatarColor(s.id) }}
                        >
                          {getInitials(s.name)}
                        </div>
                        <div>
                          <div style={{ fontWeight: 500 }}>{s.name}</div>
                          <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{s.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>{classLabel(s.cls, s.section)}</td>
                    <td>{s.rollNo}</td>
                    <td>{s.subject}</td>
                    <td>
                      <span className={`badge ${getPercentageBadgeClass(s.percentage)}`}>{s.percentage}%</span>
                    </td>
                    <td>
                      <span className={`badge ${getStatusBadgeClass(s.status)}`}>{s.status}</span>
                    </td>
                    <td>
                      <div className="row-actions">
                        <button className="btn btn-sm" title="Edit" onClick={() => onEdit(s)}>
                          <i className="ti ti-edit" />
                        </button>
                        <button className="btn btn-sm btn-danger" title="Delete" onClick={() => onDelete(s)}>
                          <i className="ti ti-trash" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
