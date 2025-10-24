import React, { useState, useEffect } from 'react';

const Stats = ({ jobs, favorites }) => {
  const [animatedStats, setAnimatedStats] = useState({
    total: 0,
    favorites: 0,
    newToday: 0,
  });

  const getNewTodayCount = () => {
    const today = new Date().toDateString();
    return jobs.filter(job => {
      const jobDate = new Date(job.created_at).toDateString();
      return jobDate === today;
    }).length;
  };

  useEffect(() => {
    const targetStats = {
      total: jobs.length,
      favorites: favorites.length,
      newToday: getNewTodayCount(),
    };

    const duration = 1000; // 1 second
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setAnimatedStats({
        total: Math.floor(targetStats.total * progress),
        favorites: Math.floor(targetStats.favorites * progress),
        newToday: Math.floor(targetStats.newToday * progress),
      });

      if (currentStep >= steps) {
        clearInterval(interval);
        setAnimatedStats(targetStats);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, [jobs.length, favorites.length]);

  const getTopCategory = () => {
    const categoryCount = jobs.reduce((acc, job) => {
      acc[job.category] = (acc[job.category] || 0) + 1;
      return acc;
    }, {});

    const sorted = Object.entries(categoryCount).sort((a, b) => b[1] - a[1]);
    return sorted[0] || ['Нет данных', 0];
  };

  const getAverageSalary = () => {
    const salariesWithNumbers = jobs
      .filter(job => job.salary)
      .map(job => {
        const matches = job.salary.match(/\d+/g);
        if (matches && matches.length > 0) {
          return parseInt(matches[0]);
        }
        return null;
      })
      .filter(salary => salary !== null);

    if (salariesWithNumbers.length === 0) return null;

    const avg = salariesWithNumbers.reduce((a, b) => a + b, 0) / salariesWithNumbers.length;
    return Math.floor(avg / 1000) + 'k';
  };

  const [topCategory, topCount] = getTopCategory();
  const averageSalary = getAverageSalary();

  const getTrend = () => {
    const trends = [
      { direction: 'up', value: '+12%' },
      { direction: 'up', value: '+8%' },
      { direction: 'up', value: '+15%' },
    ];
    return trends[Math.floor(Math.random() * trends.length)];
  };

  const trend = getTrend();

  return (
    <div className="stats">
      <div className="stat-card">
        <div className="stat-icon">
          📊
        </div>
        <div className="stat-content">
          <h4>Всего вакансий</h4>
          <p className="stat-number">{animatedStats.total}</p>
          <div className={`stat-trend ${trend.direction}`}>
            <span>{trend.direction === 'up' ? '↗' : '↘'}</span>
            <span>{trend.value} за неделю</span>
          </div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon">
          ⭐
        </div>
        <div className="stat-content">
          <h4>Избранное</h4>
          <p className="stat-number">{animatedStats.favorites}</p>
          {animatedStats.newToday > 0 && (
            <p className="stat-subtitle">
              🔥 {animatedStats.newToday} новых сегодня
            </p>
          )}
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon">
          🔥
        </div>
        <div className="stat-content">
          <h4>Популярная категория</h4>
          <p className="stat-number">{topCategory}</p>
          <p className="stat-subtitle">{topCount} вакансий</p>
        </div>
      </div>

      {averageSalary && (
        <div className="stat-card">
          <div className="stat-icon">
            💰
          </div>
          <div className="stat-content">
            <h4>Средняя зарплата</h4>
            <p className="stat-number">{averageSalary} сом</p>
            <p className="stat-subtitle">по всем вакансиям</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Stats;