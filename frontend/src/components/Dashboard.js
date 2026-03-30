import React, { useEffect, useState } from 'react';
import {
  createProject,
  createTask,
  deleteProject,
  deleteTask,
  fetchProjects,
  fetchTasks,
  fetchUsers,
  updateProject,
  updateTask
} from '../api';

const EMPTY_PROJECT = { name: '', description: '', status: 'DISCOVERY' };
const EMPTY_TASK = {
  title: '',
  description: '',
  priority: 'MEDIUM',
  status: 'TODO',
  dueDate: '',
  projectId: '',
  assigneeId: ''
};

function Dashboard({ user, onLogout }) {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [projectForm, setProjectForm] = useState(EMPTY_PROJECT);
  const [taskForm, setTaskForm] = useState(EMPTY_TASK);
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const isAdmin = user.roles.includes('ROLE_ADMIN');

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setError('');
    try {
      const requests = [fetchProjects(), fetchTasks()];
      if (isAdmin) {
        requests.push(fetchUsers());
      }
      const [projectData, taskData, userData] = await Promise.all(requests);
      setProjects(projectData);
      setTasks(taskData);
      setUsers(isAdmin ? userData : [user]);
    } catch (apiError) {
      setError(apiError.message);
    }
  }

  async function handleProjectSubmit(event) {
    event.preventDefault();
    setError('');
    setNotice('');
    try {
      if (editingProjectId) {
        await updateProject(editingProjectId, projectForm);
        setNotice('Project updated.');
      } else {
        await createProject(projectForm);
        setNotice('Project created.');
      }
      setProjectForm(EMPTY_PROJECT);
      setEditingProjectId(null);
      await loadData();
    } catch (apiError) {
      setError(apiError.message);
    }
  }

  async function handleTaskSubmit(event) {
    event.preventDefault();
    setError('');
    setNotice('');
    try {
      const payload = {
        ...taskForm,
        projectId: Number(taskForm.projectId),
        assigneeId: Number(taskForm.assigneeId),
        dueDate: taskForm.dueDate || null
      };
      if (editingTaskId) {
        await updateTask(editingTaskId, payload);
        setNotice('Task updated.');
      } else {
        await createTask(payload);
        setNotice('Task created.');
      }
      setTaskForm(EMPTY_TASK);
      setEditingTaskId(null);
      await loadData();
    } catch (apiError) {
      setError(apiError.message);
    }
  }

  async function handleProjectDelete(projectId) {
    setError('');
    setNotice('');
    try {
      await deleteProject(projectId);
      setNotice('Project deleted.');
      await loadData();
    } catch (apiError) {
      setError(apiError.message);
    }
  }

  async function handleTaskDelete(taskId) {
    setError('');
    setNotice('');
    try {
      await deleteTask(taskId);
      setNotice('Task deleted.');
      await loadData();
    } catch (apiError) {
      setError(apiError.message);
    }
  }

  function beginProjectEdit(project) {
    setEditingProjectId(project.id);
    setProjectForm({
      name: project.name,
      description: project.description,
      status: project.status
    });
  }

  function beginTaskEdit(task) {
    setEditingTaskId(task.id);
    setTaskForm({
      title: task.title,
      description: task.description,
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate || '',
      projectId: String(task.project.id),
      assigneeId: String(task.assignee.id)
    });
  }

  return (
    <div className="page-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Project 2 | Auth</p>
          <h1>Freelance Auth Manager</h1>
          <p className="hero-copy">
            Logged in as {user.fullName} | {user.roles.join(', ')}
          </p>
        </div>
        <div className="hero-actions">
          <button type="button" className="secondary-button" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      {error ? <div className="alert">{error}</div> : null}
      {notice ? <div className="alert alert-success">{notice}</div> : null}

      <main className="dashboard">
        <section className="panel">
          <div className="panel-heading">
            <h2>{editingProjectId ? 'Edit Project' : 'Create Project'}</h2>
          </div>
          <form className="form-grid" onSubmit={handleProjectSubmit}>
            <label>
              Name
              <input
                value={projectForm.name}
                onChange={(event) => setProjectForm({ ...projectForm, name: event.target.value })}
                required
              />
            </label>
            <label>
              Description
              <textarea
                value={projectForm.description}
                onChange={(event) =>
                  setProjectForm({ ...projectForm, description: event.target.value })
                }
                required
              />
            </label>
            <label>
              Status
              <select
                value={projectForm.status}
                onChange={(event) => setProjectForm({ ...projectForm, status: event.target.value })}
              >
                <option value="DISCOVERY">DISCOVERY</option>
                <option value="ACTIVE">ACTIVE</option>
                <option value="COMPLETE">COMPLETE</option>
              </select>
            </label>
            <button type="submit">{editingProjectId ? 'Save Project' : 'Add Project'}</button>
          </form>
          <div className="list-block">
            {projects.map((project) => (
              <article key={project.id} className="item-card">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <span>{project.status}</span>
                <span>Owner: {project.owner.fullName}</span>
                <div className="button-row">
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => beginProjectEdit(project)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="danger-button"
                    onClick={() => handleProjectDelete(project.id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="panel panel-wide">
          <div className="panel-heading">
            <h2>{editingTaskId ? 'Edit Task' : 'Create Task'}</h2>
          </div>
          <form className="form-grid" onSubmit={handleTaskSubmit}>
            <div className="inline-fields">
              <label>
                Title
                <input
                  value={taskForm.title}
                  onChange={(event) => setTaskForm({ ...taskForm, title: event.target.value })}
                  required
                />
              </label>
              <label>
                Priority
                <select
                  value={taskForm.priority}
                  onChange={(event) => setTaskForm({ ...taskForm, priority: event.target.value })}
                >
                  <option value="LOW">LOW</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="HIGH">HIGH</option>
                </select>
              </label>
            </div>
            <label>
              Description
              <textarea
                value={taskForm.description}
                onChange={(event) =>
                  setTaskForm({ ...taskForm, description: event.target.value })
                }
                required
              />
            </label>
            <div className="inline-fields">
              <label>
                Status
                <select
                  value={taskForm.status}
                  onChange={(event) => setTaskForm({ ...taskForm, status: event.target.value })}
                >
                  <option value="TODO">TODO</option>
                  <option value="IN_PROGRESS">IN PROGRESS</option>
                  <option value="DONE">DONE</option>
                </select>
              </label>
              <label>
                Project
                <select
                  value={taskForm.projectId}
                  onChange={(event) => setTaskForm({ ...taskForm, projectId: event.target.value })}
                  required
                >
                  <option value="">Select project</option>
                  {projects.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Assignee
                <select
                  value={taskForm.assigneeId}
                  onChange={(event) => setTaskForm({ ...taskForm, assigneeId: event.target.value })}
                  required
                >
                  <option value="">Select user</option>
                  {users.map((entry) => (
                    <option key={entry.id} value={entry.id}>
                      {entry.fullName}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Due Date
                <input
                  type="date"
                  value={taskForm.dueDate}
                  onChange={(event) => setTaskForm({ ...taskForm, dueDate: event.target.value })}
                />
              </label>
            </div>
            <button type="submit">{editingTaskId ? 'Save Task' : 'Add Task'}</button>
          </form>
          <div className="task-grid">
            {tasks.map((task) => (
              <article key={task.id} className="task-card">
                <div className="task-meta">
                  <span className={`badge badge-${task.status.toLowerCase()}`}>
                    {task.status.replace('_', ' ')}
                  </span>
                  <span className="priority">{task.priority}</span>
                </div>
                <h3>{task.title}</h3>
                <p>{task.description}</p>
                <dl>
                  <div>
                    <dt>Project</dt>
                    <dd>{task.project.name}</dd>
                  </div>
                  <div>
                    <dt>Assignee</dt>
                    <dd>{task.assignee.fullName}</dd>
                  </div>
                  <div>
                    <dt>Due</dt>
                    <dd>{task.dueDate || 'Not set'}</dd>
                  </div>
                </dl>
                <div className="button-row">
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => beginTaskEdit(task)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="danger-button"
                    onClick={() => handleTaskDelete(task.id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
