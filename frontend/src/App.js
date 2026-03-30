import React from 'react';
import AuthScreen from './components/AuthScreen';
import Dashboard from './components/Dashboard';
import useAuth from './hooks/useAuth';

function App() {
  const { user, loading, loginUser, registerUser, logout } = useAuth();

  if (loading) {
    return <div className="loading-screen">Loading authentication state...</div>;
  }

  if (!user) {
    return <AuthScreen onLogin={loginUser} onRegister={registerUser} />;
  }

  return <Dashboard user={user} onLogout={logout} />;
}

export default App;
