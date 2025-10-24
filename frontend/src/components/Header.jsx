import React from 'react';

const Header = ({ onShowForm }) => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">💼</span>
            <h1>JumushTap</h1>
          </div>
          <button className="btn btn-primary" onClick={onShowForm}>
            + Добавить вакансию
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;