import React, { useState } from 'react';

const EMPTY_LOGIN = { email: '', password: '' };
const EMPTY_REGISTER = { fullName: '', email: '', password: '' };

function AuthScreen({ onLogin, onRegister }) {
  const [mode, setMode] = useState('login');
  const [loginForm, setLoginForm] = useState(EMPTY_LOGIN);
  const [registerForm, setRegisterForm] = useState(EMPTY_REGISTER);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    try {
      if (mode === 'login') {
        await onLogin(loginForm);
      } else {
        await onRegister(registerForm);
      }
    } catch (apiError) {
      setError(apiError.message);
    }
  }

  return (
    <div className="auth-shell">
      <section className="auth-panel">
        <p className="eyebrow">Project 2</p>
        <h1>Freelance Auth Manager</h1>
        <p className="auth-copy">
          A JWT-secured portfolio app with protected data, user roles, and owner-scoped workflows.
        </p>
        <div className="toggle-row">
          <button type="button" className={mode === 'login' ? 'active-tab' : 'ghost-tab'} onClick={() => setMode('login')}>
            Login
          </button>
          <button type="button" className={mode === 'register' ? 'active-tab' : 'ghost-tab'} onClick={() => setMode('register')}>
            Register
          </button>
        </div>
        {error ? <div className="alert">{error}</div> : null}
        <form className="form-grid" onSubmit={handleSubmit}>
          {mode === 'register' ? (
            <label>
              Full Name
              <input
                value={registerForm.fullName}
                onChange={(event) => setRegisterForm({ ...registerForm, fullName: event.target.value })}
                required
              />
            </label>
          ) : null}
          <label>
            Email
            <input
              type="email"
              value={mode === 'login' ? loginForm.email : registerForm.email}
              onChange={(event) =>
                mode === 'login'
                  ? setLoginForm({ ...loginForm, email: event.target.value })
                  : setRegisterForm({ ...registerForm, email: event.target.value })
              }
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={mode === 'login' ? loginForm.password : registerForm.password}
              onChange={(event) =>
                mode === 'login'
                  ? setLoginForm({ ...loginForm, password: event.target.value })
                  : setRegisterForm({ ...registerForm, password: event.target.value })
              }
              required
            />
          </label>
          <button type="submit">{mode === 'login' ? 'Sign In' : 'Create Account'}</button>
        </form>
        <p className="auth-note">
          Demo accounts: `admin@demo.com / password` and `user@demo.com / password`
        </p>
      </section>
    </div>
  );
}

export default AuthScreen;
