# Изменения для фронтенда - Модуль сметной документации

## 📋 Обзор изменений

Система переделана с CRM на модуль сметной документации. Основное изменение: **упрощенная регистрация** без обязательного создания компании.

## 🔄 Что изменилось

### Старый flow (CRM)
```
Регистрация → Создание компании → Работа в компании
```

### Новый flow (Модуль смет)
```
Регистрация → Индивидуальная работа
(Компания опциональна, можно добавить позже)
```

---

## 🆕 Новый API endpoint: Регистрация пользователя

### `POST /auth/register`

**Описание**: Регистрация нового пользователя с автоматическим входом.

#### Request

```typescript
interface RegisterRequest {
  email: string;          // Обязательно, валидный email
  password: string;       // Обязательно, минимум 6 символов
  firstName: string;      // Обязательно
  lastName?: string;      // Опционально
}
```

#### Response (201 Created)

```typescript
interface RegisterResponse {
  accessToken: string;    // JWT токен для авторизации
  refreshToken: string;   // Токен для обновления
  sessionId: string;      // ID сессии
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string | null;
  };
}
```

#### Ошибки

- **400 Bad Request**: Неверные данные (невалидный email, короткий пароль)
- **409 Conflict**: Пользователь с таким email уже существует

#### Пример запроса

```typescript
// TypeScript/JavaScript
const response = await fetch('http://localhost:3000/auth/register', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'user@example.com',
    password: 'mypass123',
    firstName: 'Иван',
    lastName: 'Иванов',
  }),
});

const data = await response.json();

if (response.ok) {
  // Сохранить токены
  localStorage.setItem('accessToken', data.accessToken);
  localStorage.setItem('refreshToken', data.refreshToken);
  localStorage.setItem('sessionId', data.sessionId);
  
  // Перенаправить на главную страницу
  router.push('/dashboard');
} else {
  // Обработать ошибку
  if (response.status === 409) {
    showError('Пользователь с таким email уже существует');
  }
}
```

---

## 🎨 Изменения в UI

### 1. Страница регистрации

**Было** (регистрация компании):
```
┌─────────────────────────────────┐
│  Регистрация компании           │
├─────────────────────────────────┤
│  Название компании: [_______]   │
│  Email администратора: [_____]  │
│  Пароль: [_______]              │
│  Имя: [_______]                 │
│  Фамилия: [_______]             │
│                                 │
│  [Зарегистрировать компанию]    │
└─────────────────────────────────┘
```

**Стало** (регистрация пользователя):
```
┌─────────────────────────────────┐
│  Регистрация                    │
├─────────────────────────────────┤
│  Email: [_______]               │
│  Пароль: [_______]              │
│  (минимум 6 символов)           │
│  Имя: [_______]                 │
│  Фамилия: [_______] (необяз.)   │
│                                 │
│  [Зарегистрироваться]           │
│                                 │
│  Уже есть аккаунт? [Войти]      │
└─────────────────────────────────┘
```

### 2. Валидация формы

```typescript
// Пример валидации (React Hook Form + Zod)
import { z } from 'zod';

const registerSchema = z.object({
  email: z
    .string()
    .email('Введите корректный email'),
  
  password: z
    .string()
    .min(6, 'Пароль должен содержать минимум 6 символов'),
  
  firstName: z
    .string()
    .min(1, 'Введите имя')
    .max(100, 'Имя слишком длинное'),
  
  lastName: z
    .string()
    .max(100, 'Фамилия слишком длинная')
    .optional(),
});

type RegisterFormData = z.infer<typeof registerSchema>;
```

### 3. Компонент формы регистрации (React)

```tsx
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

export function RegisterForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        
        if (response.status === 409) {
          setError('Пользователь с таким email уже существует');
        } else {
          setError(errorData.message || 'Ошибка регистрации');
        }
        return;
      }

      const result = await response.json();
      
      // Сохранить токены
      localStorage.setItem('accessToken', result.accessToken);
      localStorage.setItem('refreshToken', result.refreshToken);
      localStorage.setItem('sessionId', result.sessionId);
      
      // Перенаправить
      window.location.href = '/dashboard';
      
    } catch (err) {
      setError('Ошибка соединения с сервером');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          {...register('email')}
          placeholder="user@example.com"
        />
        {errors.email && (
          <p className="error">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="password">Пароль</label>
        <input
          id="password"
          type="password"
          {...register('password')}
          placeholder="Минимум 6 символов"
        />
        {errors.password && (
          <p className="error">{errors.password.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="firstName">Имя</label>
        <input
          id="firstName"
          type="text"
          {...register('firstName')}
          placeholder="Иван"
        />
        {errors.firstName && (
          <p className="error">{errors.firstName.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="lastName">Фамилия (необязательно)</label>
        <input
          id="lastName"
          type="text"
          {...register('lastName')}
          placeholder="Иванов"
        />
        {errors.lastName && (
          <p className="error">{errors.lastName.message}</p>
        )}
      </div>

      {error && (
        <div className="error-banner">{error}</div>
      )}

      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Регистрация...' : 'Зарегистрироваться'}
      </button>

      <p className="text-center">
        Уже есть аккаунт? <a href="/login">Войти</a>
      </p>
    </form>
  );
}
```

---

## 🔧 Изменения в API-клиенте

### Добавить метод регистрации

```typescript
// api/auth.ts
export interface RegisterDto {
  email: string;
  password: string;
  firstName: string;
  lastName?: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  sessionId: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string | null;
  };
}

export class AuthApi {
  private baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

  /**
   * Регистрация нового пользователя
   */
  async register(data: RegisterDto): Promise<AuthResponse> {
    const response = await fetch(`${this.baseUrl}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Registration failed');
    }

    return response.json();
  }

  /**
   * Вход в систему (без изменений)
   */
  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await fetch(`${this.baseUrl}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      throw new Error('Invalid credentials');
    }

    return response.json();
  }

  // ... остальные методы
}
```

---

## 🗺️ Изменения в роутинге

### Обновить маршруты

**Было**:
```
/register → Регистрация компании
/login → Вход
```

**Стало**:
```
/register → Регистрация пользователя (новая форма)
/login → Вход (без изменений)
/company/create → Создание компании (опционально, для будущего)
```

### Пример (Next.js App Router)

```
app/
├── (auth)/
│   ├── register/
│   │   └── page.tsx          # Новая форма регистрации пользователя
│   ├── login/
│   │   └── page.tsx          # Вход (без изменений)
│   └── layout.tsx
├── dashboard/
│   └── page.tsx              # Главная страница после входа
└── company/
    └── create/
        └── page.tsx          # Создание компании (опционально)
```

---

## 📱 Изменения в состоянии приложения

### Context / Store для пользователя

```typescript
// context/AuthContext.tsx
interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string | null;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// После регистрации/входа
const authState: AuthState = {
  user: {
    id: response.user.id,
    email: response.user.email,
    firstName: response.user.firstName,
    lastName: response.user.lastName,
  },
  isAuthenticated: true,
  isLoading: false,
};
```

---

## ✅ Чек-лист изменений

### Обязательные изменения:

- [ ] Создать новую страницу регистрации `/register`
- [ ] Обновить форму регистрации (убрать поле "Название компании")
- [ ] Добавить валидацию пароля (минимум 6 символов)
- [ ] Добавить метод `register()` в API-клиент
- [ ] Обновить типы TypeScript (добавить `RegisterDto`, `AuthResponse`)
- [ ] Обработать ошибку 409 (пользователь уже существует)
- [ ] Сохранять токены после успешной регистрации
- [ ] Перенаправлять на `/dashboard` после регистрации

### Опциональные изменения:

- [ ] Убрать упоминания "компания" из UI регистрации
- [ ] Обновить тексты: "CRM" → "Модуль сметной документации"
- [ ] Добавить страницу создания компании `/company/create` (для будущего)
- [ ] Обновить onboarding flow (убрать шаг создания компании)

---

## 🧪 Тестирование

### Сценарии для тестирования:

1. **Успешная регистрация**
   - Ввести валидные данные
   - Проверить, что токены сохранены
   - Проверить перенаправление на `/dashboard`

2. **Дублирование email**
   - Зарегистрировать пользователя
   - Попытаться зарегистрироваться с тем же email
   - Проверить ошибку "Пользователь с таким email уже существует"

3. **Валидация**
   - Невалидный email → ошибка
   - Пароль < 6 символов → ошибка
   - Пустое имя → ошибка
   - Пустая фамилия → OK (необязательное поле)

4. **Автоматический вход**
   - После регистрации пользователь должен быть авторизован
   - Проверить наличие токенов в localStorage
   - Проверить состояние `isAuthenticated: true`

---

## 🔗 Полезные ссылки

- **Backend API**: `http://localhost:3000`
- **Swagger документация**: `http://localhost:3000/api` (если настроено)
- **Endpoint регистрации**: `POST /auth/register`
- **Endpoint входа**: `POST /auth/login` (без изменений)

---

## 💡 Примечания

1. **Пароль**: Минимум 6 символов (любые символы: буквы, цифры, знаки)
2. **Email**: Регистронезависимый (сохраняется в lowercase)
3. **Фамилия**: Необязательное поле
4. **Компании**: Функционал остался, но стал опциональным
5. **Токены**: Механизм аутентификации не изменился (JWT + refresh tokens)

---

## ❓ FAQ

**Q: Что делать со старой страницей регистрации компании?**  
A: Можно оставить как `/company/create` для будущего функционала создания компаний.

**Q: Нужно ли изменять страницу входа?**  
A: Нет, страница входа остается без изменений.

**Q: Как обрабатывать существующих пользователей?**  
A: Они могут продолжать входить через `/auth/login`. Ничего не меняется.

**Q: Можно ли создать компанию после регистрации?**  
A: Да, функционал компаний остался. Можно добавить кнопку "Создать компанию" в профиле.

---

**Дата обновления**: 9 января 2026  
**Версия API**: 1.0.0
