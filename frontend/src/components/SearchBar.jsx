import React, { useState, useEffect } from 'react';

const SearchBar = ({ onSearch, categories, initialCategory, initialSearch }) => {
  const [search, setSearch] = useState(initialSearch || '');
  const [category, setCategory] = useState(initialCategory || 'all');

  useEffect(() => {
    onSearch(category, search);
  }, [category, search]);

  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="search-input"
          placeholder="Поиск вакансий..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      
      <select
        className="category-select"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="all">Все категории</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SearchBar;