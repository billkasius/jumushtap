import React, { useState, useEffect } from 'react';

const Header = ({ onShowForm, stats }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">💼</span>
            <div>
              <h1>JumushTap</h1>
              <p className="logo-subtitle">Жумуш издөө жеңилдейт 🇰🇬</p>
            </div>
          </div>

          <div className="header-actions">
            {stats && (
              <div className="header-stats">
                <div className="header-stat">
                  <span className="header-stat-value">{stats.total}</span>
                  <span className="header-stat-label">Вакансий</span>
                </div>
                <div className="header-stat">
                  <span className="header-stat-value">{stats.favorites}</span>
                  <span className="header-stat-label">Избранное</span>
                </div>
              </div>
            )}

            <button className="btn btn-primary" onClick={onShowForm}>
              <span>✨</span>
              <span>Добавить вакансию</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;