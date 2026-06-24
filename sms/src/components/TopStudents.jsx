import { useState, useMemo } from 'react';
import { getTopStudents, getInitials, getAvatarColor, getPercentageBadgeClass, classLabel } from '../data';
import ClassSelector from './ClassSelector';

const MEDALS = ['ti-medal', 'ti-medal', 'ti-medal'];
const MEDAL_COLORS = ['#D4A017', '#9AA0A6', '#B5651D'];

export default function TopStudents({ students, lockedClass }) {
  const [cls, setCls] = useState(lockedClass ? lockedClass.cls : '');
  const [section, setSection] = useState(lockedClass ? lockedClass.section : '');
  const [limit, setLimit] = useState(10);

  const top = useMemo(
    () => getTopStudents(students, { cls, section, limit }),
    [students, cls, section, limit]
  );

  const scopeLabel = cls
    ? classLabel(cls, section)
    : 'All Classes';

  return (
    <>
      <div className="page-header">
        <h2>Top Students</h2>
      </div>

      <div className="card">
        <div className="search-bar">
          <ClassSelector
            cls={cls}
            section={section}
            onClsChange={c => { setCls(c); if (!c) setSection(''); }}
            onSectionChange={setSection}
            lockedClass={lockedClass}
          />
          <select value={limit} onChange={e => setLimit(parseInt(e.target.value))}>
            <option value={5}>Top 5</option>
            <option value={10}>Top 10</option>
            <option value={20}>Top 20</option>
          </select>
        </div>

        <div className="result-count">
          Showing {top.length} student{top.length !== 1 ? 's' : ''} — {scopeLabel}
        </div>

        {top.length === 0 ? (
          <div className="empty-state">
            <i className="ti ti-trophy" />
            <div>No students found for this selection.</div>
          </div>
        ) : (
          <div className="leaderboard">
            {top.map((s, i) => (
              <div key={s.id} className={`leaderboard-row ${i < 3 ? 'top3' : ''}`}>
                <div className="leaderboard-rank">
                  {i < 3 ? (
                    <i className={`ti ${MEDALS[i]}`} style={{ color: MEDAL_COLORS[i] }} />
                  ) : (
                    <span>{i + 1}</span>
                  )}
                </div>
                <div
                  className="avatar"
                  style={{ background: getAvatarColor(s.id) + '22', color: getAvatarColor(s.id) }}
                >
                  {getInitials(s.name)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500 }}>{s.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
                    {classLabel(s.cls, s.section)} · Roll No. {s.rollNo}
                  </div>
                </div>
                <span className={`badge ${getPercentageBadgeClass(s.percentage)}`}>
                  {s.percentage}%
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
