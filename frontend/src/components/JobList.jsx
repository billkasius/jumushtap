import React from 'react';
import JobCard from './JobCard';

const JobList = ({ jobs, onEdit, onDelete, favorites, onToggleFavorite }) => {
  if (jobs.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📭</div>
        <h3>Вакансии не найдены</h3>
        <p>Попробуйте изменить параметры поиска</p>
      </div>
    );
  }

  return (
    <div className="job-list">
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          onEdit={onEdit}
          onDelete={onDelete}
          isFavorite={favorites.includes(job.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
};

export default JobList;