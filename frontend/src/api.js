const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8081/api';

async function request(path, options) {
  const token = window.localStorage.getItem('auth_token');
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    ...options
  });

  if (!response.ok) {
    let message = 'Request failed';
    try {
      const data = await response.json();
      message = data.message || message;
    } catch (error) {
      message = response.statusText || message;
    }
    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export function register(payload) {
  return request('/auth/register', { method: 'POST', body: JSON.stringify(payload) });
}

export function login(payload) {
  return request('/auth/login', { method: 'POST', body: JSON.stringify(payload) });
}

export function fetchCurrentUser() {
  return request('/users/me');
}

export function fetchUsers() {
  return request('/users');
}

export function fetchProjects() {
  return request('/projects');
}

export function createProject(payload) {
  return request('/projects', { method: 'POST', body: JSON.stringify(payload) });
}

export function updateProject(id, payload) {
  return request(`/projects/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
}

export function deleteProject(id) {
  return request(`/projects/${id}`, { method: 'DELETE' });
}

export function fetchTasks() {
  return request('/tasks');
}

export function createTask(payload) {
  return request('/tasks', { method: 'POST', body: JSON.stringify(payload) });
}

export function updateTask(id, payload) {
  return request(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
}

export function deleteTask(id) {
  return request(`/tasks/${id}`, { method: 'DELETE' });
}
