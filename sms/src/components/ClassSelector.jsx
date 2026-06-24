import { CLASSES, SECTIONS } from '../data';

// A small filter bar for picking a class and section. When `lockedClass`
// is provided (e.g. a teacher restricted to their own class) the controls
// are disabled and just display the fixed value.
export default function ClassSelector({ cls, section, onClsChange, onSectionChange, lockedClass }) {
  return (
    <div className="class-selector">
      <div className="form-field">
        <label>Class</label>
        <select
          value={cls}
          onChange={e => onClsChange(e.target.value)}
          disabled={!!lockedClass}
        >
          <option value="">All Classes</option>
          {CLASSES.map(c => <option key={c} value={c}>Class {c}</option>)}
        </select>
      </div>
      <div className="form-field">
        <label>Section</label>
        <select
          value={section}
          onChange={e => onSectionChange(e.target.value)}
          disabled={!!lockedClass}
        >
          <option value="">All Sections</option>
          {SECTIONS.map(s => <option key={s} value={s}>Section {s}</option>)}
        </select>
      </div>
      {lockedClass && (
        <div className="class-selector-note">
          <i className="ti ti-lock" /> Showing your assigned class only
        </div>
      )}
    </div>
  );
}
