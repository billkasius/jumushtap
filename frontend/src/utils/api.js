const API_URL = 'http://localhost:8000/api';

export const api = {
  async getJobs(category = null, search = null) {
    const params = new URLSearchParams();
    if (category && category !== 'all') params.append('category', category);
    if (search) params.append('search', search);
    
    const url = `${API_URL}/jobs${params.toString() ? '?' + params.toString() : ''}`;
    const response = await fetch(url);
    return response.json();
  },

  async getJob(id) {
    const response = await fetch(`${API_URL}/jobs/${id}`);
    return response.json();
  },

  async createJob(job) {
    const response = await fetch(`${API_URL}/jobs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(job),
    });
    return response.json();
  },

  async updateJob(id, job) {
    const response = await fetch(`${API_URL}/jobs/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(job),
    });
    return response.json();
  },

  async deleteJob(id) {
    const response = await fetch(`${API_URL}/jobs/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  },

  async getCategories() {
    const response = await fetch(`${API_URL}/categories`);
    return response.json();
  },
};