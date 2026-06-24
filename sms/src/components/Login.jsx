import { useState } from 'react';
import { USERS } from '../data';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('teacher');
  const [error, setError] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    const user = USERS.find(
      u => u.username.toLowerCase() === username.trim().toLowerCase() &&
           u.password === password &&
           u.role === role
    );
    if (!user) {
      setError('Invalid username, password, or role.');
      return;
    }
    setError('');
    onLogin(user);
  };

  const fillDemo = u => {
    setUsername(u.username);
    setPassword(u.password);
    setRole(u.role);
    setError('');
  };

  return (
    <div className="login-screen">
      <div className="login-card">
        <div className="login-logo">
          <i className="ti ti-school" aria-hidden="true" />
          <h1>UniTrack</h1>
        </div>
        <p className="login-sub">Sign in to manage your school</p>

        <form onSubmit={handleSubmit}>
          <div className="role-toggle">
            <button
              type="button"
              className={`role-btn ${role === 'teacher' ? 'active' : ''}`}
              onClick={() => setRole('teacher')}
            >
              <i className="ti ti-user" /> Teacher
            </button>
            <button
              type="button"
              className={`role-btn ${role === 'principal' ? 'active' : ''}`}
              onClick={() => setRole('principal')}
            >
              <i className="ti ti-crown" /> Principal
            </button>
          </div>

          <div className="form-field full">
            <label>Username</label>
            <input
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="Enter username"
              autoFocus
            />
          </div>

          <div className="form-field full">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>

          {error && <div className="login-error">{error}</div>}

          <button type="submit" className="btn btn-primary login-submit">
            <i className="ti ti-login" /> Sign In
          </button>
        </form>

        <div className="login-demo">
          <div className="login-demo-title">Demo accounts</div>
          {USERS.map(u => (
            <button key={u.username} className="login-demo-row" onClick={() => fillDemo(u)}>
              <span className={`badge ${u.role === 'principal' ? 'badge-info' : 'badge-success'}`}>
                {u.role === 'principal' ? 'Principal' : 'Teacher'}
              </span>
              <span className="login-demo-name">{u.name}</span>
              <span className="login-demo-creds">{u.username} / {u.password}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
