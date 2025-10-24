import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import JobList from './components/JobList';
import JobForm from './components/JobForm';
import Stats from './components/Stats';
import { api } from './utils/api';
import { storage } from './utils/storage';
import './App.css';

function App() {
  // State management
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentSearch, setCurrentSearch] = useState({ category: 'all', search: '' });

  useEffect(() => {
    loadInitialData();
  }, []);

  // Load favorites
  useEffect(() => {
    setFavorites(storage.getFavorites());
    const lastSearch = storage.getLastSearch();
    setCurrentSearch(lastSearch);
  }, []);

  const loadInitialData = async () => {
    try {
      setLoading(true);
      const [jobsData, categoriesData] = await Promise.all([
        api.getJobs(),
        api.getCategories(),
      ]);
      setJobs(jobsData);
      setFilteredJobs(jobsData);
      setCategories(categoriesData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Search handler
  const handleSearch = async (category, searchText) => {
    try {
      setCurrentSearch({ category, search: searchText });
      storage.saveLastSearch(category, searchText);
      
      const jobsData = await api.getJobs(
        category !== 'all' ? category : null,
        searchText || null
      );
      setFilteredJobs(jobsData);
    } catch (error) {
      console.error('Error searching:', error);
    }
  };

  // Form handlers
  const handleShowForm = () => {
    setEditingJob(null);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingJob(null);
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingJob) {
        await api.updateJob(editingJob.id, formData);
      } else {
        await api.createJob(formData);
      }
      
      await loadInitialData();
      handleCloseForm();
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  const handleEdit = (job) => {
    setEditingJob(job);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Вы уверены, что хотите удалить эту вакансию?')) {
      return;
    }

    try {
      await api.deleteJob(id);
      await loadInitialData();
    } catch (error) {
      console.error('Error deleting job:', error);
    }
  };

  // Favorite handlers
  const handleToggleFavorite = (jobId) => {
    if (favorites.includes(jobId)) {
      storage.removeFavorite(jobId);
      setFavorites(favorites.filter(id => id !== jobId));
    } else {
      storage.addFavorite(jobId);
      setFavorites([...favorites, jobId]);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Загрузка...</p>
      </div>
    );
  }

  return (
    <div className="app">
      {/* Header component */}
      <Header onShowForm={handleShowForm} />

      <main className="main">
        <div className="container">
          {/* Stats component with props */}
          <Stats jobs={jobs} favorites={favorites} />

          {/* SearchBar component */}
          <SearchBar
            onSearch={handleSearch}
            categories={categories}
            initialCategory={currentSearch.category}
            initialSearch={currentSearch.search}
          />

          {/* JobList component */}
          <JobList
            jobs={filteredJobs}
            onEdit={handleEdit}
            onDelete={handleDelete}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
          />
        </div>
      </main>

      {/* JobForm modal */}
      {showForm && (
        <JobForm
          categories={categories}
          onSubmit={handleSubmit}
          onCancel={handleCloseForm}
          editingJob={editingJob}
        />
      )}
    </div>
  );
}

export default App;