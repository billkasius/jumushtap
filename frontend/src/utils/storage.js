const FAVORITES_KEY = 'job_board_favorites';
const LAST_SEARCH_KEY = 'job_board_last_search';

export const storage = {
  // Favorites
  getFavorites() {
    const data = localStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
  },

  addFavorite(jobId) {
    const favorites = this.getFavorites();
    if (!favorites.includes(jobId)) {
      favorites.push(jobId);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    }
  },

  removeFavorite(jobId) {
    const favorites = this.getFavorites();
    const filtered = favorites.filter(id => id !== jobId);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(filtered));
  },

  isFavorite(jobId) {
    return this.getFavorites().includes(jobId);
  },

  // Last search
  getLastSearch() {
    const data = localStorage.getItem(LAST_SEARCH_KEY);
    return data ? JSON.parse(data) : { category: 'all', search: '' };
  },

  saveLastSearch(category, search) {
    localStorage.setItem(LAST_SEARCH_KEY, JSON.stringify({ category, search }));
  },
};