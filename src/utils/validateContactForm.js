// Проверка формы — обычная функция без React: получает значения полей,
// возвращает коды ошибок (ключи из contact.errors). Пустой объект означает «всё верно».

// Простая проверка формата: что-то@что-то.что-то, без пробелов
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContactForm(values, minMessageLength) {
  const errors = {}

  Object.entries(values).forEach(([field, value]) => {
    if (!value.trim()) errors[field] = 'required'
  })

  if (!errors.email && !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'email'
  }

  if (!errors.message && values.message.trim().length < minMessageLength) {
    errors.message = 'messageTooShort'
  }

  return errors
}
