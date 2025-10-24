# JumustTap - Доска Объявлений о Вакансиях

Профессиональный веб-проект на React + FastAPI + SQLite для поиска и публикации вакансий.

<img width="1899" height="1037" alt="image" src="https://github.com/user-attachments/assets/9ae8e2fa-8b6c-48c6-ae1e-94ceb7582664" />
<img width="1899" height="1037" alt="image" src="https://github.com/user-attachments/assets/62e1f308-917f-4e7c-9ae2-cd3a85810721" />


## Выполнение всех требований проекта

### React Концепции


#### 1. Components & Web Structure
Приложение разделено на **7 логически значимых компонентов**:

- **Header** - Шапка с логотипом и кнопкой добавления вакансии
- **SearchBar** - Поиск и фильтрация по категориям
- **JobList** - Список вакансий
- **JobCard** - Карточка отдельной вакансии (child компонент)
- **JobForm** - Форма добавления/редактирования вакансии
- **Stats** - Статистика и аналитика
- **App** - Главный компонент с бизнес-логикой

#### 2. Forms & Input Handling
- Форма с **6 полями**: title, company, category, location, salary, description
- Все поля контролируемые через `useState`
- Валидация полей с отображением ошибок
- Обработка submit с preventDefault

```jsx
const [formData, setFormData] = useState({
  title: '', company: '', category: '', location: '', salary: '', description: ''
});
```

#### 3. List Rendering & Props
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

#### 5. State Management
Используется `useState` для управления:
- `jobs` - все вакансии
- `filteredJobs` - отфильтрованные вакансии
- `categories` - категории
- `favorites` - избранное
- `showForm` - показ/скрытие формы
- `editingJob` - редактируемая вакансия
- `loading` - состояние загрузки
- `currentSearch` - текущий поиск

#### 6. Local Storage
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

#### 7. Design & Styling
- **Профессиональный CSS** с современным дизайном
- CSS переменные для цветов, отступов, теней
- Адаптивный дизайн (responsive)
- Анимации и transitions
- Gradient эффекты

### Дополнительные функции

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

## Архитектура проекта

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
    │   ├── App.css           # Стили
    │   ├── App.jsx           # Главный компонент
    │   └── main.jsx          # Entry point
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Как запустить проект

### Backend (FastAPI)

```bash
cd backend

# Создать и активировать venv
python3 -m venv venv

source venv/bin/activate

# Установить зависимости
pip install -r requirements.txt

# Запустить сервер
cd app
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

## API Endpoints

```
GET    /api/jobs              - Получить все вакансии
GET    /api/jobs/{id}         - Получить вакансию по ID
POST   /api/jobs              - Создать вакансию
PUT    /api/jobs/{id}         - Обновить вакансию
DELETE /api/jobs/{id}         - Удалить вакансию
GET    /api/categories        - Получить категории
```

## Для презентации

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

## Технологии

**Frontend:**
- React 18
- Vite
- Vanilla CSS (без библиотек!)

**Backend:**
- Python FastAPI
- SQLite
- CORS middleware
