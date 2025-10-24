import React from 'react';

const JobCard = ({ job, onEdit, onDelete, isFavorite, onToggleFavorite }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', { 
      day: 'numeric', 
      month: 'short' 
    });
  };

  return (
    <div className="job-card">
      <div className="job-card-header">
        <div>
          <h3 className="job-title">{job.title}</h3>
          <p className="job-company">{job.company}</p>
        </div>
        <button 
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={() => onToggleFavorite(job.id)}
          title={isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
        >
          {isFavorite ? '⭐' : '☆'}
        </button>
      </div>

      <div className="job-meta">
        <span className="job-badge">{job.category}</span>
        <span className="job-location">📍 {job.location}</span>
        {job.salary && <span className="job-salary">💰 {job.salary}</span>}
      </div>

      <p className="job-description">{job.description}</p>

      <div className="job-card-footer">
        <span className="job-date">{formatDate(job.created_at)}</span>
        <div className="job-actions">
          <button className="btn-icon" onClick={() => onEdit(job)} title="Редактировать">
            ✏️
          </button>
          <button className="btn-icon btn-danger" onClick={() => onDelete(job.id)} title="Удалить">
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobCard;