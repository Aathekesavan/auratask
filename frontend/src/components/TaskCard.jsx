import React from 'react';
import { Calendar, Trash2, Edit3, User, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

const TaskCard = ({ task, onEdit, onDelete, currentUser }) => {
  const isOwner = task.createdBy?._id === currentUser?.id || task.createdBy === currentUser?.id;
  const isAdmin = currentUser?.role === 'admin';

  // Format creation date
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'completed': return 'badge-completed';
      case 'in-progress': return 'badge-progress';
      default: return 'badge-pending';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle2 size={12} style={{ marginRight: '4px' }} />;
      case 'in-progress': return <Clock size={12} style={{ marginRight: '4px' }} />;
      default: return <AlertCircle size={12} style={{ marginRight: '4px' }} />;
    }
  };

  // Check if task author is populated as object (for admins) or just an ID
  const authorName = task.createdBy && typeof task.createdBy === 'object' ? task.createdBy.name : 'You';
  const authorEmail = task.createdBy && typeof task.createdBy === 'object' ? task.createdBy.email : '';

  return (
    <div className="glass-card animate-fade-in-up" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
        <span className={`badge ${getStatusBadgeClass(task.status)}`} style={{ display: 'flex', alignItems: 'center' }}>
          {getStatusIcon(task.status)}
          {task.status}
        </span>
        
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <Calendar size={12} />
          {formatDate(task.createdAt)}
        </span>
      </div>

      <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
        {task.title}
      </h3>
      
      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', flexGrow: 1, marginBottom: '1.25rem', whiteSpace: 'pre-wrap' }}>
        {task.description}
      </p>

      {/* Admin meta information if viewing other's tasks */}
      {isAdmin && !isOwner && (
        <div style={{
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid var(--border-glass)',
          borderRadius: 'var(--radius-sm)',
          padding: '0.5rem 0.75rem',
          marginBottom: '1rem',
          fontSize: '0.8rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.35rem'
        }}>
          <User size={12} color="var(--color-neon-purple)" />
          <span style={{ color: 'var(--text-muted)' }}>Created by:</span>
          <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{authorName}</span>
          {authorEmail && <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>({authorEmail})</span>}
        </div>
      )}

      {/* Task Controls */}
      <div style={{
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '0.75rem',
        borderTop: '1px solid var(--border-glass)',
        paddingTop: '0.75rem',
        marginTop: 'auto'
      }}>
        {isOwner && (
          <button
            onClick={() => onEdit(task)}
            className="btn-outline"
            style={{
              padding: '0.4rem 0.75rem',
              fontSize: '0.8rem',
              borderRadius: 'var(--radius-sm)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem'
            }}
          >
            <Edit3 size={12} />
            Edit
          </button>
        )}
        
        {(isOwner || isAdmin) && (
          <button
            onClick={() => onDelete(task._id)}
            className="btn-danger"
            style={{
              padding: '0.4rem 0.75rem',
              fontSize: '0.8rem',
              borderRadius: 'var(--radius-sm)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem'
            }}
          >
            <Trash2 size={12} />
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
