import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', description: '', priority: 'medium' });
  const [editingId, setEditingId] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [showForm, setShowForm] = useState(false);

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

  // Fetch all tasks
  const fetchTasks = async () => {
    setLoading(true);
    try {
      let url = `${API_URL}/api/tasks`;
      const params = [];
      if (filterStatus !== 'all') params.push(`status=${filterStatus}`);
      if (filterPriority !== 'all') params.push(`priority=${filterPriority}`);
      if (params.length) url += '?' + params.join('&');

      const response = await fetch(url);
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      alert('Failed to fetch tasks');
    }
    setLoading(false);
  };

  // Fetch statistics
  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_URL}/api/stats`);
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchStats();
  }, [filterStatus, filterPriority]);

  // Create or update task
  const handleSaveTask = async () => {
    if (!newTask.title.trim()) {
      alert('Title is required');
      return;
    }

    try {
      const method = editingId ? 'PUT' : 'POST';
      const url = editingId
        ? `${API_URL}/api/tasks/${editingId}`
        : `${API_URL}/api/tasks`;

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTask),
      });

      if (!response.ok) throw new Error('Failed to save task');

      setNewTask({ title: '', description: '', priority: 'medium' });
      setEditingId(null);
      setShowForm(false);
      fetchTasks();
      fetchStats();
    } catch (error) {
      console.error('Error saving task:', error);
      alert('Failed to save task');
    }
  };

  // Delete task
  const handleDeleteTask = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;

    try {
      const response = await fetch(`${API_URL}/api/tasks/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Failed to delete task');

      fetchTasks();
      fetchStats();
    } catch (error) {
      console.error('Error deleting task:', error);
      alert('Failed to delete task');
    }
  };

  // Update task status
  const handleUpdateStatus = async (id, newStatus) => {
    try {
      const response = await fetch(`${API_URL}/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) throw new Error('Failed to update task');

      fetchTasks();
      fetchStats();
    } catch (error) {
      console.error('Error updating task:', error);
      alert('Failed to update task');
    }
  };

  // Toggle completed
  const handleToggleCompleted = async (id, completed) => {
    try {
      const response = await fetch(`${API_URL}/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !completed }),
      });

      if (!response.ok) throw new Error('Failed to toggle task');

      fetchTasks();
      fetchStats();
    } catch (error) {
      console.error('Error toggling task:', error);
      alert('Failed to toggle task');
    }
  };

  // Start editing
  const handleEditTask = (task) => {
    setNewTask({
      title: task.title,
      description: task.description,
      priority: task.priority,
    });
    setEditingId(task.id);
    setShowForm(true);
  };

  // Cancel form
  const handleCancelForm = () => {
    setNewTask({ title: '', description: '', priority: 'medium' });
    setEditingId(null);
    setShowForm(false);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#ff4444';
      case 'medium':
        return '#ff9800';
      case 'low':
        return '#4caf50';
      default:
        return '#999';
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: { bg: '#e3f2fd', color: '#1976d2' },
      in_progress: { bg: '#fff3e0', color: '#f57c00' },
      completed: { bg: '#e8f5e9', color: '#388e3c' },
    };
    return badges[status] || badges.pending;
  };

  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <h1>📋 Task Management SaaS</h1>
          <p>Organize and track your tasks efficiently</p>
        </div>
      </header>

      <main className="container main">
        {/* Statistics Dashboard */}
        {stats && (
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{stats.total_tasks}</div>
              <div className="stat-label">Total Tasks</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.completed}</div>
              <div className="stat-label">Completed</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.in_progress}</div>
              <div className="stat-label">In Progress</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{stats.pending}</div>
              <div className="stat-label">Pending</div>
            </div>
            <div className="stat-card highlight">
              <div className="stat-number">{Math.round(stats.completion_rate)}%</div>
              <div className="stat-label">Completion Rate</div>
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="controls">
          <button
            className={`btn btn-primary ${showForm ? 'active' : ''}`}
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? '✕ Cancel' : '+ New Task'}
          </button>

          <div className="filters">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>

            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Priority</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        {/* New Task Form */}
        {showForm && (
          <div className="form-card">
            <h3>{editingId ? 'Edit Task' : 'Create New Task'}</h3>
            <div className="form-group">
              <label>Title *</label>
              <input
                type="text"
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                placeholder="Enter task title"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                value={newTask.description}
                onChange={(e) =>
                  setNewTask({ ...newTask, description: e.target.value })
                }
                placeholder="Enter task description"
                className="form-input"
                rows="3"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Priority</label>
                <select
                  value={newTask.priority}
                  onChange={(e) =>
                    setNewTask({ ...newTask, priority: e.target.value })
                  }
                  className="form-input"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            <div className="form-actions">
              <button className="btn btn-primary" onClick={handleSaveTask}>
                {editingId ? 'Update' : 'Create'} Task
              </button>
              <button className="btn btn-secondary" onClick={handleCancelForm}>
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Tasks List */}
        <div className="tasks-section">
          <h2>Tasks ({tasks.length})</h2>

          {loading && <p className="loading">Loading tasks...</p>}

          {!loading && tasks.length === 0 && (
            <p className="empty-state">No tasks found. Create one to get started!</p>
          )}

          <div className="tasks-list">
            {tasks.map((task) => (
              <div key={task.id} className="task-card">
                <div className="task-header">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => handleToggleCompleted(task.id, task.completed)}
                    className="task-checkbox"
                  />
                  <h3 className={task.completed ? 'completed' : ''}>
                    {task.title}
                  </h3>
                  <span
                    className="priority-badge"
                    style={{ backgroundColor: getPriorityColor(task.priority) }}
                  >
                    {task.priority}
                  </span>
                </div>

                {task.description && <p className="task-description">{task.description}</p>}

                <div className="task-footer">
                  <select
                    value={task.status}
                    onChange={(e) => handleUpdateStatus(task.id, e.target.value)}
                    className="status-select"
                  >
                    <option value="pending">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>

                  <span
                    className="status-badge"
                    style={getStatusBadge(task.status)}
                  >
                    {task.status.replace('_', ' ')}
                  </span>

                  <div className="task-actions">
                    <button
                      className="btn btn-small btn-edit"
                      onClick={() => handleEditTask(task)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-small btn-delete"
                      onClick={() => handleDeleteTask(task.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>&copy; 2024 Task Management SaaS. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
