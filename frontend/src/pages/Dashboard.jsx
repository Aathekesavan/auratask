import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import TaskCard from '../components/TaskCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { 
  Plus, Search, Filter, AlertCircle, FileText, CheckCircle2, 
  Sparkles, Clock, AlertTriangle, ClipboardList, CheckSquare 
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('pending');
  const [editingTask, setEditingTask] = useState(null); // Holds the task being edited
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Filters State
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch all tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await api.get('/tasks');
      if (response.data?.success) {
        setTasks(response.data.tasks);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch tasks.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Handle task create or update
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setSubmitting(true);

    if (!title || !description) {
      setFormError('Title and description are required.');
      setSubmitting(false);
      return;
    }

    try {
      if (editingTask) {
        // Edit Mode
        const response = await api.put(`/tasks/${editingTask._id}`, {
          title,
          description,
          status,
        });
        if (response.data?.success) {
          // Update local tasks state
          setTasks(tasks.map(t => t._id === editingTask._id ? response.data.task : t));
          resetForm();
        }
      } else {
        // Create Mode
        const response = await api.post('/tasks', {
          title,
          description,
          status,
        });
        if (response.data?.success) {
          // Re-fetch to guarantee populated creators for admins or insert to front
          await fetchTasks();
          resetForm();
        }
      }
    } catch (err) {
      const errMsg = err.response?.data?.error || 
                     err.response?.data?.errors?.[0]?.message || 
                     'Failed to save task.';
      setFormError(errMsg);
    } finally {
      setSubmitting(false);
    }
  };

  // Trigger edit mode
  const handleEditClick = (task) => {
    setEditingTask(task);
    setTitle(task.title);
    setDescription(task.description);
    setStatus(task.status);
    setFormError('');
    // Scroll form into view on mobile
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle task delete
  const handleDeleteClick = async (taskId) => {
    if (!window.confirm('Are you sure you want to permanently delete this task?')) return;
    try {
      const response = await api.delete(`/tasks/${taskId}`);
      if (response.data?.success) {
        setTasks(tasks.filter(t => t._id !== taskId));
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete task.');
    }
  };

  const resetForm = () => {
    setEditingTask(null);
    setTitle('');
    setDescription('');
    setStatus('pending');
    setFormError('');
  };

  // Metrics calculation
  const totalTasks = tasks.length;
  const pendingCount = tasks.filter(t => t.status === 'pending').length;
  const inProgressCount = tasks.filter(t => t.status === 'in-progress').length;
  const completedCount = tasks.filter(t => t.status === 'completed').length;

  // Filter tasks based on status and search query
  const filteredTasks = tasks.filter(task => {
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          task.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div style={{ padding: '2rem', maxWidth: '1440px', margin: '0 auto' }} className="animate-fade-in">
      
      {/* Welcome Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.5px', marginBottom: '0.25rem' }}>
            Workspace <span className="text-gradient">Dashboard</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Welcome back, <strong style={{ color: 'var(--text-primary)' }}>{user?.name}</strong>. Here's a breakdown of your items.
          </p>
        </div>
        {user?.role === 'admin' && (
          <span className="badge badge-admin" style={{ display: 'flex', alignItems: 'center', padding: '0.4rem 0.85rem', gap: '0.25rem', fontSize: '0.8rem' }}>
            <Sparkles size={12} /> Admin Mode
          </span>
        )}
      </div>

      {/* Analytics Statistics Panel */}
      <div className="grid-container grid-2 grid-3 grid-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', marginBottom: '2.5rem' }}>
        
        {/* Total Metric */}
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem 1.5rem' }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: '44px', height: '44px', borderRadius: 'var(--radius-md)',
            background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-glass)'
          }}>
            <ClipboardList size={20} color="var(--text-primary)" />
          </div>
          <div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Tasks</p>
            <h4 style={{ fontSize: '1.75rem', fontWeight: 800 }}>{totalTasks}</h4>
          </div>
        </div>

        {/* Pending Metric */}
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem 1.5rem' }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: '44px', height: '44px', borderRadius: 'var(--radius-md)',
            background: 'rgba(245, 158, 11, 0.08)', border: '1px solid rgba(245, 158, 11, 0.2)'
          }}>
            <AlertTriangle size={20} color="var(--status-pending)" />
          </div>
          <div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Pending</p>
            <h4 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--status-pending)' }}>{pendingCount}</h4>
          </div>
        </div>

        {/* In-Progress Metric */}
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem 1.5rem' }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: '44px', height: '44px', borderRadius: 'var(--radius-md)',
            background: 'rgba(59, 130, 246, 0.08)', border: '1px solid rgba(59, 130, 246, 0.2)'
          }}>
            <Clock size={20} color="var(--status-progress)" />
          </div>
          <div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>In Progress</p>
            <h4 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--status-progress)' }}>{inProgressCount}</h4>
          </div>
        </div>

        {/* Completed Metric */}
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem 1.5rem' }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: '44px', height: '44px', borderRadius: 'var(--radius-md)',
            background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.2)'
          }}>
            <CheckCircle2 size={20} color="var(--status-completed)" />
          </div>
          <div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Completed</p>
            <h4 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--status-completed)' }}>{completedCount}</h4>
          </div>
        </div>

      </div>

      {/* Main Panel grid (Form + List) */}
      <div className="grid-container grid-dashboard">
        
        {/* Left Side: Create / Edit Panel Form */}
        <div style={{ height: 'fit-content', position: 'sticky', top: '92px' }}>
          <div className="glass-card">
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckSquare size={18} color="var(--color-neon-blue)" />
              {editingTask ? 'Edit Task Details' : 'Create New Task'}
            </h3>

            {formError && (
              <div style={{
                display: 'flex', alignItems: 'flex-start', gap: '0.5rem',
                background: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.2)',
                borderRadius: 'var(--radius-md)', padding: '0.75rem 1rem', marginBottom: '1rem',
                color: '#f43f5e', fontSize: '0.85rem'
              }}>
                <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2.2px' }} />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleFormSubmit}>
              {/* Task Title */}
              <div className="form-group">
                <label className="form-label" htmlFor="title">Task Title</label>
                <input
                  id="title"
                  type="text"
                  placeholder="e.g. Write backend endpoints"
                  className="form-input"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              {/* Task Description */}
              <div className="form-group">
                <label className="form-label" htmlFor="description">Description</label>
                <textarea
                  id="description"
                  placeholder="Provide structured details of this task..."
                  className="form-input"
                  style={{ minHeight: '120px', resize: 'vertical' }}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              {/* Task Status (Only editable or relevant) */}
              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label className="form-label" htmlFor="status">Task Status</label>
                <select
                  id="status"
                  className="form-select"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="pending">Pending (Not Started)</option>
                  <option value="in-progress">In Progress (Active)</option>
                  <option value="completed">Completed (Done)</option>
                </select>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button 
                  type="submit" 
                  className="btn-gradient" 
                  style={{ flexGrow: 1, padding: '0.7rem' }}
                  disabled={submitting}
                >
                  {submitting ? 'Saving...' : editingTask ? 'Update Task' : 'Add Task'}
                </button>
                {editingTask && (
                  <button 
                    type="button" 
                    className="btn-outline" 
                    style={{ padding: '0.7rem 1.25rem' }} 
                    onClick={resetForm}
                  >
                    Cancel
                  </button>
                )}
              </div>

            </form>
          </div>
        </div>

        {/* Right Side: Filters and Task Listings */}
        <div>
          {/* Search and Status Filters Dashboard */}
          <div className="glass-card" style={{ 
            display: 'flex', flexDirection: 'row', flexWrap: 'wrap', 
            gap: '1rem', alignItems: 'center', marginBottom: '1.5rem', padding: '1rem' 
          }}>
            
            {/* Search Input */}
            <div style={{ position: 'relative', flexGrow: 1, minWidth: '220px' }}>
              <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                placeholder="Search tasks by title or content..."
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Filter Selector */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: '180px' }}>
              <Filter size={16} color="var(--text-secondary)" />
              <select
                className="form-select"
                style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">Show All Tasks</option>
                <option value="pending">Show Pending</option>
                <option value="in-progress">Show In Progress</option>
                <option value="completed">Show Completed</option>
              </select>
            </div>

          </div>

          {/* Task Grid / Content */}
          {error && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              background: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.2)',
              borderRadius: 'var(--radius-md)', padding: '1rem', color: '#f43f5e', marginBottom: '1.5rem'
            }}>
              <AlertCircle size={20} />
              <span>{error}</span>
            </div>
          )}

          {loading && tasks.length === 0 ? (
            <LoadingSpinner size="large" />
          ) : filteredTasks.length === 0 ? (
            /* Empty State Container */
            <div className="glass-card animate-fade-in" style={{
              textAlign: 'center', padding: '4rem 2rem', 
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
            }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                width: '64px', height: '64px', borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--border-glass)',
                marginBottom: '1.5rem'
              }}>
                <FileText size={28} color="var(--text-muted)" />
              </div>
              <h4 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>No Tasks Found</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '360px', marginBottom: '1.5rem' }}>
                {searchQuery || statusFilter !== 'all' 
                  ? "We couldn't find any tasks matching your filters. Try clearing your search query or selecting all status levels."
                  : user?.role === 'admin' 
                    ? "No tasks have been registered in this workspace yet. Create the very first task to populate the dashboard!"
                    : "You haven't registered any tasks yet. Write a title and description on the left form to schedule your first item!"
                }
              </p>
            </div>
          ) : (
            /* Task Cards Grid */
            <div className="grid-container grid-2" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))' }}>
              {filteredTasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onEdit={handleEditClick}
                  onDelete={handleDeleteClick}
                  currentUser={user}
                />
              ))}
            </div>
          )}

        </div>

      </div>

    </div>
  );
};

export default Dashboard;
