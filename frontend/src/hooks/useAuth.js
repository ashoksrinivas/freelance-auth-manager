import { useEffect, useState } from 'react';
import { fetchCurrentUser, login, register } from '../api';

function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = window.localStorage.getItem('auth_token');
    if (!token) {
      setLoading(false);
      return;
    }

    fetchCurrentUser()
      .then(setUser)
      .catch(() => {
        window.localStorage.removeItem('auth_token');
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  async function authenticate(action, payload) {
    const response = action === 'login' ? await login(payload) : await register(payload);
    window.localStorage.setItem('auth_token', response.token);
    setUser(response.user);
    return response.user;
  }

  function logout() {
    window.localStorage.removeItem('auth_token');
    setUser(null);
  }

  return {
    user,
    loading,
    loginUser: (payload) => authenticate('login', payload),
    registerUser: (payload) => authenticate('register', payload),
    logout
  };
}

export default useAuth;
