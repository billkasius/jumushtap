# 🎯 Job Board - Доска Объявлений о Вакансиях

Профессиональный веб-проект на React + FastAPI + SQLite для поиска и публикации вакансий.

## 📋 Выполнение всех требований проекта

### ✅ React Концепции

#### 1. Components & Web Structure (20%)
Приложение разделено на **7 логически значимых компонентов**:

- **Header** - Шапка с логотипом и кнопкой добавления вакансии
- **SearchBar** - Поиск и фильтрация по категориям
- **JobList** - Список вакансий
- **JobCard** - Карточка отдельной вакансии (child компонент)
- **JobForm** - Форма добавления/редактирования вакансии
- **Stats** - Статистика и аналитика
- **App** - Главный компонент с бизнес-логикой

#### 2. Forms & Input Handling (15%)
- Форма с **6 полями**: title, company, category, location, salary, description
- Все поля контролируемые через `useState`
- Валидация полей с отображением ошибок
- Обработка submit с preventDefault

```jsx
const [formData, setFormData] = useState({
  title: '', company: '', category: '', location: '', salary: '', description: ''
});
```

#### 3. List Rendering & Props (15%)
- Динамическое отображение вакансий через `.map()`
- Каждая вакансия - отдельный компонент `JobCard`
- Передача данных через props

```jsx
{jobs.map((job) => (
  <JobCard key={job.id} job={job} onEdit={onEdit} onDelete={onDelete} />
))}
```

#### 4. Parent-Child Communication (Встроено)
- **Parent → Child**: передача функций `onEdit`, `onDelete`, `onToggleFavorite` в `JobCard`
- **Child → Parent**: вызов коллбэков из дочерних компонентов
- Props для передачи данных между компонентами

```jsx
// Parent → Child
<SearchBar onSearch={handleSearch} categories={categories} />

// Child → Parent (в SearchBar)
useEffect(() => {
  onSearch(category, search);
}, [category, search]);
```

#### 5. State Management (20%)
Используется `useState` для управления:
- `jobs` - все вакансии
- `filteredJobs` - отфильтрованные вакансии
- `categories` - категории
- `favorites` - избранное
- `showForm` - показ/скрытие формы
- `editingJob` - редактируемая вакансия
- `loading` - состояние загрузки
- `currentSearch` - текущий поиск

#### 6. Local Storage (20%)
**Полная интеграция localStorage**:

```javascript
// utils/storage.js
- getFavorites() - получить избранное
- addFavorite(jobId) - добавить в избранное
- removeFavorite(jobId) - удалить из избранного
- isFavorite(jobId) - проверка на избранное
- getLastSearch() - последний поиск
- saveLastSearch() - сохранить поиск
```

Данные сохраняются между перезагрузками страницы!

#### 7. Design & Styling (10%)
- **Профессиональный CSS** с современным дизайном
- CSS переменные для цветов, отступов, теней
- Адаптивный дизайн (responsive)
- Анимации и transitions
- Gradient эффекты

### 🎨 Дополнительные функции (10%)

1. **Поиск** - реал-тайм поиск по названию, компании, описанию
2. **Фильтрация** - по категориям
3. **Избранное** - отметка вакансий звездочкой
4. **Редактирование** - редактирование вакансий
5. **Удаление** - удаление с подтверждением
6. **Аналитика** - статистика по вакансиям
7. **Адаптивный дизайн** - работает на мобильных
8. **Валидация форм** - с отображением ошибок
9. **Backend API** - полноценный FastAPI сервер
10. **База данных** - SQLite для хранения

## 🏗️ Архитектура проекта

```
job-board-app/
├── backend/
│   ├── main.py              # FastAPI сервер
│   ├── requirements.txt     # Python зависимости
│   └── jobs.db             # SQLite база данных
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Header.jsx
    │   │   ├── SearchBar.jsx
    │   │   ├── JobList.jsx
    │   │   ├── JobCard.jsx
    │   │   ├── JobForm.jsx
    │   │   └── Stats.jsx
    │   ├── utils/
    │   │   ├── api.js        # API вызовы
    │   │   └── storage.js    # localStorage
    │   ├── styles/
    │   │   └── App.css       # Стили
    │   ├── App.jsx           # Главный компонент
    │   └── main.jsx          # Entry point
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## 🚀 Как запустить проект

### Backend (FastAPI)

```bash
cd backend

# Установить зависимости
pip install -r requirements.txt --break-system-packages

# Запустить сервер
python main.py
```

Сервер запустится на `http://localhost:8000`

### Frontend (React)

```bash
cd frontend

# Установить зависимости
npm install

# Запустить dev server
npm run dev
```

Приложение откроется на `http://localhost:5173`

## 📚 API Endpoints

```
GET    /api/jobs              - Получить все вакансии
GET    /api/jobs/{id}         - Получить вакансию по ID
POST   /api/jobs              - Создать вакансию
PUT    /api/jobs/{id}         - Обновить вакансию
DELETE /api/jobs/{id}         - Удалить вакансию
GET    /api/categories        - Получить категории
```

## 🎯 Для презентации (10%)

### Демонстрация работы
1. Показать добавление вакансии через форму
2. Показать поиск и фильтрацию
3. Показать редактирование и удаление
4. Показать избранное
5. Перезагрузить страницу - данные сохраняются!

### Объяснение структуры

**Компоненты:**
- **Header** - навигация и кнопка добавления
- **SearchBar** - поиск с фильтрами (controlled component)
- **JobList** - список вакансий (list rendering с .map)
- **JobCard** - отдельная карточка (child component)
- **JobForm** - форма (controlled inputs + validation)
- **Stats** - аналитика

**Parent-Child коммуникация:**
```jsx
// App передает функцию в SearchBar
<SearchBar onSearch={handleSearch} />

// SearchBar вызывает функцию родителя
const handleSearch = (category, search) => {
  onSearch(category, search); // передача данных вверх
}
```

**State Management:**
- `useState` для всех динамических данных
- Управление формой, списками, фильтрами
- Loading состояния

**Local Storage:**
- Избранное сохраняется в localStorage
- Последний поиск сохраняется
- Данные восстанавливаются при загрузке

### Креативные фичи
✨ Анимации и transitions
✨ Gradient эффекты
✨ Emoji иконки
✨ Адаптивный дизайн
✨ Статистика
✨ Backend с базой данных

## 🎨 Дизайн

**Цветовая палитра:**
- Primary: #6366f1 (Indigo)
- Secondary: #8b5cf6 (Purple)
- Система нейтральных цветов

**Особенности:**
- Современный минималистичный дизайн
- Плавные анимации
- Box shadows для глубины
- Hover эффекты
- Responsive design

## 💡 Технологии

**Frontend:**
- React 18
- Vite
- Vanilla CSS (без библиотек!)

**Backend:**
- Python FastAPI
- SQLite
- CORS middleware

## 🏆 Соответствие KISS принципу

✅ Простая структура компонентов
✅ Понятные названия переменных
✅ Минимум сложности
✅ Чистый читаемый код
✅ Нет избыточных зависимостей

## 📊 Оценка по критериям

| Критерий | Вес | Выполнение |
|----------|-----|------------|
| Компоненты и структура | 20% | ✅ 7 компонентов |
| Формы и обработка ввода | 15% | ✅ Controlled + validation |
| Отображение списка и props | 15% | ✅ .map() + child components |
| State и localStorage | 20% | ✅ useState + полная интеграция |
| Дизайн и стилизация | 10% | ✅ Профессиональный CSS |
| Креативность | 10% | ✅ 10+ дополнительных фич |
| Презентация | 10% | ✅ Готов к демонстрации |

## 🎓 Команда

**Максимум 3 участника**

**Распределение ролей:**
1. **Frontend Developer** - React компоненты, формы, стили
2. **Backend Developer** - FastAPI, база данных, API
3. **Designer/QA** - дизайн, тестирование, localStorage

## 📝 Для встреч команды

**Meeting 1:**
- Обсудить структуру проекта
- Распределить задачи
- Установить дедлайны

**Meeting 2:**
- Показать прогресс
- Решить проблемы
- Подготовиться к презентации

---

Сделано с ❤️ для вашего проекта!