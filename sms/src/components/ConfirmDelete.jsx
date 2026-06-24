export default function ConfirmDelete({ student, onConfirm, onClose }) {
  if (!student) return null;
  return (
    <div className="modal-bg" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 360 }}>
        <h3>Remove Student</h3>
        <p style={{ fontSize: 13, color: 'var(--color-text-muted)', margin: '8px 0 16px' }}>
          Are you sure you want to remove{' '}
          <strong style={{ color: 'var(--color-text)' }}>{student.name}</strong>?
          This action cannot be undone.
        </p>
        <div className="modal-actions">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn btn-danger" onClick={() => onConfirm(student.id)}>
            <i className="ti ti-trash" />
            Remove Student
          </button>
        </div>
      </div>
    </div>
  );
}
