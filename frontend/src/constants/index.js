// Категории вакансий с эмодзи
export const JOB_CATEGORIES = [
  { value: 'Разработка', label: 'Разработка', emoji: '💻' },
  { value: 'Дизайн', label: 'Дизайн', emoji: '🎨' },
  { value: 'Маркетинг', label: 'Маркетинг', emoji: '📈' },
  { value: 'Продажи', label: 'Продажи', emoji: '💼' },
  { value: 'HR', label: 'HR', emoji: '👥' },
  { value: 'Финансы', label: 'Финансы', emoji: '💰' },
  { value: 'Менеджмент', label: 'Менеджмент', emoji: '📊' },
  { value: 'Образование', label: 'Образование', emoji: '📚' },
  { value: 'Медицина', label: 'Медицина', emoji: '⚕️' },
  { value: 'Строительство', label: 'Строительство', emoji: '🏗️' },
  { value: 'Транспорт', label: 'Транспорт', emoji: '🚗' },
  { value: 'Другое', label: 'Другое', emoji: '📋' },
];

// Города Кыргызстана
export const KYRGYZ_CITIES = [
  { value: 'Бишкек', label: 'Бишкек 🏙️' },
  { value: 'Ош', label: 'Ош' },
  { value: 'Джалал-Абад', label: 'Джалал-Абад' },
  { value: 'Каракол', label: 'Каракол' },
  { value: 'Токмок', label: 'Токмок' },
  { value: 'Нарын', label: 'Нарын' },
  { value: 'Талас', label: 'Талас' },
  { value: 'Баткен', label: 'Баткен' },
  { value: 'Удаленно', label: 'Удаленно 🌍' },
  { value: 'Гибрид', label: 'Гибрид 🏠💼' },
];

// Типы занятости
export const EMPLOYMENT_TYPES = [
  { value: 'Полная занятость', label: 'Полная занятость', emoji: '⏰' },
  { value: 'Частичная занятость', label: 'Частичная занятость', emoji: '⏱️' },
  { value: 'Проектная работа', label: 'Проектная работа', emoji: '📝' },
  { value: 'Стажировка', label: 'Стажировка', emoji: '🎓' },
  { value: 'Фриланс', label: 'Фриланс', emoji: '💼' },
];

// Уровни опыта
export const EXPERIENCE_LEVELS = [
  { value: 'Без опыта', label: 'Без опыта', emoji: '🌱' },
  { value: '1-3 года', label: '1-3 года', emoji: '📈' },
  { value: '3-5 лет', label: '3-5 лет', emoji: '⭐' },
  { value: '5+ лет', label: '5+ лет', emoji: '🏆' },
];

// Валюты
export const CURRENCIES = [
  { value: 'сом', label: 'сом (KGS)', symbol: 'с' },
  { value: '$', label: 'доллар (USD)', symbol: '$' },
  { value: '₽', label: 'рубль (RUB)', symbol: '₽' },
];

// Периоды для статистики
export const STAT_PERIODS = {
  TODAY: 'today',
  WEEK: 'week',
  MONTH: 'month',
  ALL: 'all',
};

// Типы сортировки
export const SORT_OPTIONS = [
  { value: 'recent', label: 'Сначала новые', emoji: '🆕' },
  { value: 'salary_high', label: 'Высокая зарплата', emoji: '💰' },
  { value: 'salary_low', label: 'Низкая зарплата', emoji: '💵' },
  { value: 'favorites', label: 'Популярные', emoji: '⭐' },
];

// Уведомления
export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info',
};

// Время анимаций (ms)
export const ANIMATION_DURATION = {
  FAST: 150,
  BASE: 250,
  SLOW: 350,
};

// Breakpoints
export const BREAKPOINTS = {
  mobile: '480px',
  tablet: '768px',
  desktop: '1024px',
  wide: '1280px',
};

// Local storage keys
export const STORAGE_KEYS = {
  FAVORITES: 'jumushtap_favorites',
  LAST_SEARCH: 'jumushtap_last_search',
  THEME: 'jumushtap_theme',
  USER_PREFS: 'jumushtap_user_prefs',
};

// API базовый URL
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export default {
  JOB_CATEGORIES,
  KYRGYZ_CITIES,
  EMPLOYMENT_TYPES,
  EXPERIENCE_LEVELS,
  CURRENCIES,
  STAT_PERIODS,
  SORT_OPTIONS,
  NOTIFICATION_TYPES,
  ANIMATION_DURATION,
  BREAKPOINTS,
  STORAGE_KEYS,
  API_BASE_URL,
};