import { string } from 'yup'

// Email validation
export const emailSchema = string()
  .required('Email обязателен')
  .email('Неверный формат email')

// Password validation
export const passwordSchema = string()
  .required('Пароль обязателен')
  .min(8, 'Минимум 8 символов')

// Strong password validation
export const strongPasswordSchema = string()
  .required('Пароль обязателен')
  .min(8, 'Минимум 8 символов')
  .matches(/[A-Z]/, 'Должна быть хотя бы одна заглавная буква')
  .matches(/[0-9]/, 'Должна быть хотя бы одна цифра')

// Required string validation
export const requiredString = (fieldName: string) =>
  string().required(`${fieldName} обязательно`)

// Name validation
export const nameSchema = string()
  .required('Обязательное поле')
  .min(2, 'Минимум 2 символа')
  .max(50, 'Максимум 50 символов')
