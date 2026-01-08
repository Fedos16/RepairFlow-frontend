# RepairFlow - Модуль сметной документации (Frontend)

Современное SPA приложение на Vue 3 + TypeScript с использованием Feature-Sliced Design (FSD) архитектуры.

## Технологический стек

- **Build Tool**: Vite 5.x
- **Framework**: Vue 3.4+ (Composition API, script setup)
- **Language**: TypeScript 5.x
- **State Management**: Pinia
- **Routing**: Vue Router 4.x
- **Validation**: VeeValidate 4.x + Yup
- **UI Library**: Naive UI
- **Styling**: SCSS

## Установка

```bash
# Установка зависимостей
npm install

# Копирование .env файла
cp .env.example .env

# Настройка переменных окружения в .env
# VITE_API_BASE_URL=http://localhost:3000
```

## Запуск

```bash
# Development сервер (с hot-reload)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

Приложение будет доступно по адресу: http://localhost:5173

## Структура проекта (FSD)

```
src/
├── app/                    # Инициализация приложения
│   ├── providers/          # Router, Store
│   └── styles/             # Глобальные стили
├── pages/                  # Страницы приложения
│   ├── login/              # Страница входа
│   ├── register/           # Страница регистрации
│   ├── dashboard/          # Главная страница
│   └── not-found/          # 404
├── widgets/                # Композитные блоки (будут добавлены)
├── features/               # Пользовательские сценарии (будут добавлены)
├── entities/               # Бизнес-сущности (будут добавлены)
└── shared/                 # Переиспользуемый код
    ├── api/                # HTTP client
    ├── config/             # Конфигурация
    ├── lib/                # Re-exports библиотек
    └── utils/              # Утилиты
```

## Принцип FirstPage

Разработка ведется по принципу FirstPage:

1. **Фаза 1**: Создаем страницы со всем кодом внутри (✅ Выполнено)
2. **Фаза 2**: Выявляем переиспользуемый код и выносим в нижние слои
3. **Фаза 3**: Добавляем widgets, guards, error handling

## Текущий статус

### ✅ Реализовано

- Базовая структура Vite проекта
- Конфигурация TypeScript
- Vue Router с базовыми роутами
- Глобальные стили и CSS переменные
- Naive UI интеграция
- **LoginPage** - страница входа с валидацией
- **RegisterPage** - страница регистрации пользователя
- **DashboardPage** - главная страница
- **NotFoundPage** - 404

### 🚧 В разработке

- Рефакторинг: вынос API client в shared layer
- Рефакторинг: создание entities (session, user, company)
- Рефакторинг: выделение features (LoginForm, RegisterForm)
- Router guards для защиты роутов
- Централизованная обработка ошибок

## Интеграция с Backend

Backend API должен быть запущен на `http://localhost:3000` (или настроить в `.env`).

### Используемые endpoints:

- `POST /auth/login` - вход
- `POST /auth/register` - регистрация пользователя
- `POST /auth/refresh` - обновление токенов (будет добавлено)
- `POST /auth/logout` - выход (будет добавлено)

## Code Style

### Функции

- Используем обычные `function` вместо стрелочных
- Исключения: методы массивов, computed, watch, промисы

```typescript
// ✅ Правильно
function handleSubmit() {}
async function fetchData() {}

// ❌ Неправильно
const handleSubmit = () => {}
```

### Компоненты

- Используем PascalCase для всех Vue компонентов

```vue
<!-- ✅ Правильно -->
<NCard>
  <NButton>Click</NButton>
</NCard>

<!-- ❌ Неправильно -->
<n-card>
  <n-button>Click</n-button>
</n-card>
```

## Следующие шаги

1. Установить зависимости: `npm install`
2. Запустить backend на порту 3000
3. Запустить frontend: `npm run dev`
4. Открыть http://localhost:5173
5. Зарегистрироваться или войти

## Разработка

При разработке новых функций следуйте принципу FirstPage:

1. Создайте страницу со всем кодом внутри
2. Протестируйте функциональность
3. Выявите переиспользуемые части
4. Вынесите их в соответствующие слои FSD

---

**Статус**: ✅ Базовая версия готова к использованию
