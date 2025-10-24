import React from 'react';

const Stats = ({ jobs, favorites }) => {
  const categoryCount = jobs.reduce((acc, job) => {
    acc[job.category] = (acc[job.category] || 0) + 1;
    return acc;
  }, {});

  const topCategory = Object.entries(categoryCount).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="stats">
      <div className="stat-card">
        <div className="stat-icon">📊</div>
        <div className="stat-content">
          <h4>Всего вакансий</h4>
          <p className="stat-number">{jobs.length}</p>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon">⭐</div>
        <div className="stat-content">
          <h4>Избранное</h4>
          <p className="stat-number">{favorites.length}</p>
        </div>
      </div>

      {topCategory && (
        <div className="stat-card">
          <div className="stat-icon">🔥</div>
          <div className="stat-content">
            <h4>Популярная категория</h4>
            <p className="stat-number">{topCategory[0]}</p>
            <span className="stat-subtitle">{topCategory[1]} вакансий</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Stats;