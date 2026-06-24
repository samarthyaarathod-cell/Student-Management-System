import { useState, useCallback, useMemo } from 'react';
import { INITIAL_STUDENTS, exportToCSV, canAccessStudent } from './data';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Students from './components/Students';
import TopStudents from './components/TopStudents';
import StudentModal from './components/StudentModal';
import ConfirmDelete from './components/ConfirmDelete';
import Toast from './components/Toast';

export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('dashboard');
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [nextId, setNextId] = useState(INITIAL_STUDENTS.length + 1);

  // Modals
  const [editingStudent, setEditingStudent] = useState(null);   // null = closed, undefined = new
  const [deletingStudent, setDeletingStudent] = useState(null);
  const [toast, setToast] = useState('');

  const showToast = msg => setToast(msg);

  const handleLogin = useCallback(loggedInUser => {
    setUser(loggedInUser);
    setPage('dashboard');
    showToast(`Welcome back, ${loggedInUser.name}`);
  }, []);

  const handleLogout = useCallback(() => {
    setUser(null);
  }, []);

  // Teachers only see/manage students in their own class & section.
  // Principals see everyone.
  const lockedClass = user && user.role === 'teacher' ? user.classTeacherOf : null;
  const visibleStudents = useMemo(
    () => students.filter(s => canAccessStudent(user, s)),
    [students, user]
  );

  const openAdd = useCallback(() => setEditingStudent(undefined), []);
  const openEdit = useCallback(s => setEditingStudent(s), []);
  const closeModal = useCallback(() => setEditingStudent(null), []);

  const handleSave = useCallback(form => {
    if (form.id) {
      setStudents(prev => prev.map(s => s.id === form.id ? form : s));
      showToast('Student updated successfully');
    } else {
      const newStudent = { ...form, id: nextId };
      setStudents(prev => [...prev, newStudent]);
      setNextId(n => n + 1);
      showToast('Student added successfully');
    }
    setEditingStudent(null);
  }, [nextId]);

  const handleDelete = useCallback(id => {
    setStudents(prev => prev.filter(s => s.id !== id));
    setDeletingStudent(null);
    showToast('Student removed');
  }, []);

  const handleExport = useCallback(() => {
    exportToCSV(visibleStudents);
    showToast('CSV exported successfully');
  }, [visibleStudents]);

  const isModalOpen = editingStudent !== null;

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <Sidebar
        page={page}
        onNavigate={setPage}
        totalStudents={visibleStudents.length}
        user={user}
        onLogout={handleLogout}
      />

      <main className="main">
        {page === 'dashboard' && (
          <Dashboard
            students={visibleStudents}
            onAddStudent={openAdd}
            onExport={handleExport}
          />
        )}
        {page === 'students' && (
          <Students
            students={visibleStudents}
            onAdd={openAdd}
            onEdit={openEdit}
            onDelete={setDeletingStudent}
            onExport={handleExport}
            lockedClass={lockedClass}
          />
        )}
        {page === 'topstudents' && (
          <TopStudents
            students={visibleStudents}
            lockedClass={lockedClass}
          />
        )}
      </main>

      {isModalOpen && (
        <StudentModal
          student={editingStudent}
          onSave={handleSave}
          onClose={closeModal}
          lockedClass={lockedClass}
        />
      )}

      <ConfirmDelete
        student={deletingStudent}
        onConfirm={handleDelete}
        onClose={() => setDeletingStudent(null)}
      />

      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  );
}
