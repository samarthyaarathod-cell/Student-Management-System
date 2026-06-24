import { useState, useEffect } from 'react';
import { CLASSES, SECTIONS, SUBJECTS } from '../data';

function emptyForm(lockedClass) {
  return {
    name: '', email: '',
    cls: lockedClass ? lockedClass.cls : CLASSES[0],
    section: lockedClass ? lockedClass.section : SECTIONS[0],
    rollNo: '', subject: SUBJECTS[0], percentage: '', status: 'Active', phone: '', dob: '',
  };
}

export default function StudentModal({ student, onSave, onClose, lockedClass }) {
  const [form, setForm] = useState(emptyForm(lockedClass));
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(student ? { ...student, percentage: String(student.percentage) } : emptyForm(lockedClass));
    setErrors({});
  }, [student, lockedClass]);

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const validate = () => {
    const e = {};
    if (!form.name.trim())  e.name  = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    if (!form.rollNo || isNaN(form.rollNo) || +form.rollNo <= 0)
      e.rollNo = 'Roll number must be a positive number';
    if (form.percentage === '' || isNaN(form.percentage) || +form.percentage < 0 || +form.percentage > 100)
      e.percentage = 'Percentage must be between 0 and 100';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSave({ ...form, rollNo: parseInt(form.rollNo), percentage: parseFloat(form.percentage) });
  };

  return (
    <div className="modal-bg" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <h3>{student ? 'Edit Student' : 'Add New Student'}</h3>

        <div className="form-grid">
          <div className="form-field full">
            <label>Full Name *</label>
            <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="Enter full name" />
            {errors.name && <span style={{ color: 'var(--danger-text)', fontSize: 11 }}>{errors.name}</span>}
          </div>

          <div className="form-field">
            <label>Email *</label>
            <input value={form.email} onChange={e => set('email', e.target.value)} placeholder="student@school.edu" />
            {errors.email && <span style={{ color: 'var(--danger-text)', fontSize: 11 }}>{errors.email}</span>}
          </div>

          <div className="form-field">
            <label>Phone</label>
            <input value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="Phone number" />
          </div>

          <div className="form-field">
            <label>Class</label>
            <select value={form.cls} onChange={e => set('cls', e.target.value)} disabled={!!lockedClass}>
              {CLASSES.map(c => <option key={c} value={c}>Class {c}</option>)}
            </select>
          </div>

          <div className="form-field">
            <label>Section</label>
            <select value={form.section} onChange={e => set('section', e.target.value)} disabled={!!lockedClass}>
              {SECTIONS.map(s => <option key={s} value={s}>Section {s}</option>)}
            </select>
          </div>

          <div className="form-field">
            <label>Roll No. *</label>
            <input
              type="number" min="1"
              value={form.rollNo}
              onChange={e => set('rollNo', e.target.value)}
              placeholder="e.g. 12"
            />
            {errors.rollNo && <span style={{ color: 'var(--danger-text)', fontSize: 11 }}>{errors.rollNo}</span>}
          </div>

          <div className="form-field">
            <label>Subject</label>
            <select value={form.subject} onChange={e => set('subject', e.target.value)}>
              {SUBJECTS.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          <div className="form-field">
            <label>Percentage (0 – 100) *</label>
            <input
              type="number" min="0" max="100" step="0.1"
              value={form.percentage}
              onChange={e => set('percentage', e.target.value)}
              placeholder="e.g. 87.5"
            />
            {errors.percentage && <span style={{ color: 'var(--danger-text)', fontSize: 11 }}>{errors.percentage}</span>}
          </div>

          <div className="form-field">
            <label>Date of Birth</label>
            <input type="date" value={form.dob} onChange={e => set('dob', e.target.value)} />
          </div>

          <div className="form-field">
            <label>Status</label>
            <select value={form.status} onChange={e => set('status', e.target.value)}>
              <option>Active</option>
              <option>On Leave</option>
              <option>Inactive</option>
            </select>
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave}>
            {student ? 'Save Changes' : 'Add Student'}
          </button>
        </div>
      </div>
    </div>
  );
}
