export const CLASSES = ['6', '7', '8', '9', '10'];
export const SECTIONS = ['A', 'B', 'C'];

export const SUBJECTS = [
  'Mathematics', 'Science', 'English', 'Social Studies', 'Hindi', 'Computer Science',
];

export const AVATAR_COLORS = [
  '#185FA5', '#0F6E56', '#993C1D', '#993556',
  '#534AB7', '#639922', '#BA7517',
];

// Demo accounts for login. Principals can see every class; teachers are
// scoped to the class/section they are assigned to (classTeacherOf).
export const USERS = [
  { username: 'principal', password: 'admin123', role: 'principal', name: 'Mrs. Kavita Rao' },
  { username: 'teacher1',  password: 'teach123', role: 'teacher',   name: 'Mr. Arjun Verma',  classTeacherOf: { cls: '8', section: 'A' } },
  { username: 'teacher2',  password: 'teach123', role: 'teacher',   name: 'Ms. Neha Kulkarni', classTeacherOf: { cls: '9', section: 'B' } },
];

export const INITIAL_STUDENTS = [
  { id: 1, name: 'Aarav Sharma',  email: 'aarav@school.edu',  cls: '8', section: 'A', rollNo: 1,  subject: 'Mathematics',      percentage: 92, status: 'Active',   phone: '9876543210', dob: '2012-05-14' },
  { id: 2, name: 'Priya Patel',   email: 'priya@school.edu',  cls: '9', section: 'B', rollNo: 5,  subject: 'Science',           percentage: 87, status: 'Active',   phone: '9876543211', dob: '2011-08-22' },
  { id: 3, name: 'Rohan Mehta',   email: 'rohan@school.edu',  cls: '7', section: 'C', rollNo: 12, subject: 'English',           percentage: 64, status: 'On Leave', phone: '9876543212', dob: '2013-01-10' },
  { id: 4, name: 'Sneha Gupta',   email: 'sneha@school.edu',  cls: '10', section: 'A', rollNo: 3, subject: 'Social Studies',    percentage: 96, status: 'Active',   phone: '9876543213', dob: '2010-11-30' },
  { id: 5, name: 'Vikram Singh',  email: 'vikram@school.edu', cls: '8', section: 'A', rollNo: 7,  subject: 'Hindi',             percentage: 55, status: 'Inactive', phone: '9876543214', dob: '2012-07-19' },
  { id: 6, name: 'Anjali Desai',  email: 'anjali@school.edu', cls: '9', section: 'B', rollNo: 9,  subject: 'Computer Science',  percentage: 89, status: 'Active',   phone: '9876543215', dob: '2011-03-05' },
  { id: 7, name: 'Kiran Nair',    email: 'kiran@school.edu',  cls: '8', section: 'A', rollNo: 2,  subject: 'Mathematics',       percentage: 78, status: 'Active',   phone: '9876543216', dob: '2012-09-12' },
  { id: 8, name: 'Divya Joshi',   email: 'divya@school.edu',  cls: '9', section: 'B', rollNo: 6,  subject: 'Science',           percentage: 91, status: 'Active',   phone: '9876543217', dob: '2011-12-28' },
  { id: 9, name: 'Ishaan Kapoor', cls: '10', section: 'A', email: 'ishaan@school.edu', rollNo: 4, subject: 'Mathematics',       percentage: 98, status: 'Active',   phone: '9876543218', dob: '2010-04-02' },
  { id: 10, name: 'Meera Iyer',   cls: '7', section: 'C', email: 'meera@school.edu',  rollNo: 1, subject: 'English',            percentage: 73, status: 'Active',   phone: '9876543219', dob: '2013-06-18' },
];

export function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
}

export function getAvatarColor(id) {
  return AVATAR_COLORS[id % AVATAR_COLORS.length];
}

export function getPercentageBadgeClass(pct) {
  if (pct >= 85) return 'badge-success';
  if (pct >= 60) return 'badge-info';
  if (pct >= 40) return 'badge-warning';
  return 'badge-danger';
}

export function getStatusBadgeClass(status) {
  if (status === 'Active')   return 'badge-success';
  if (status === 'On Leave') return 'badge-warning';
  return 'badge-danger';
}

export function classLabel(cls, section) {
  return `Class ${cls}${section ? ' - ' + section : ''}`;
}

// Returns students sorted by percentage descending, optionally scoped
// to a single class/section and capped to a top-N count.
export function getTopStudents(students, { cls = '', section = '', limit = 10 } = {}) {
  return [...students]
    .filter(s => (!cls || s.cls === cls) && (!section || s.section === section))
    .sort((a, b) => b.percentage - a.percentage)
    .slice(0, limit);
}

// Returns true if a given user (from USERS) is allowed to see this student,
// based on role. Principals see everyone; teachers see only their own class.
export function canAccessStudent(user, student) {
  if (!user) return false;
  if (user.role === 'principal') return true;
  if (user.role === 'teacher' && user.classTeacherOf) {
    return student.cls === user.classTeacherOf.cls && student.section === user.classTeacherOf.section;
  }
  return false;
}

export function exportToCSV(students) {
  const headers = ['ID', 'Name', 'Email', 'Class', 'Section', 'Roll No', 'Subject', 'Percentage', 'Status', 'Phone', 'Date of Birth'];
  const rows = students.map(s => [
    s.id, s.name, s.email, s.cls, s.section, s.rollNo,
    s.subject, s.percentage, s.status, s.phone, s.dob,
  ]);
  const csvContent = [headers, ...rows]
    .map(row => row.map(cell => `"${cell ?? ''}"`).join(','))
    .join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'students.csv';
  link.click();
  URL.revokeObjectURL(url);
}
