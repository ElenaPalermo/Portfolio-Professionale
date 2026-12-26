import { useLanguage } from '../../context/languages.js'
import { useState } from 'react'
import { FaPaperPlane } from 'react-icons/fa6'
import { validateContactForm } from '../../utils/validateContactForm.js'
import Button from './Button.jsx'
import styles from './ContactForm.module.css'

const EMPTY_VALUES = { name: '', email: '', subject: '', message: '' }

/**
 * Форма обратной связи. Поля «контролируемые»: их значения хранятся
 * в состоянии React, а input только показывает то, что лежит в state.
 */
function ContactForm() {
  const { contact, profile } = useLanguage().content
  const [values, setValues] = useState(EMPTY_VALUES)
  const [errors, setErrors] = useState({})
  // Одно состояние вместо нескольких флагов: 'idle' | 'sending' | 'success' | 'error'
  const [status, setStatus] = useState('idle')

  const { fields, submit, sending, success, failure } = contact.form
  const isSending = status === 'sending'

  // Один обработчик на все поля: имя поля берём из атрибута name
  function handleChange(event) {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
    // Как только пользователь исправляет поле, убираем его ошибку
    setErrors((previous) => ({ ...previous, [name]: undefined }))
  }

  async function handleSubmit(event) {
    event.preventDefault() // не даём браузеру перезагрузить страницу
    const form = event.currentTarget

    const newErrors = validateContactForm(values, contact.minMessageLength)
    setErrors(newErrors)
    const firstInvalid = Object.keys(newErrors)[0]
    if (firstInvalid) {
      setStatus('idle')
      form.elements[firstInvalid].focus()
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(profile.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      // fetch не считает ошибкой ответы 4xx/5xx — проверяем сами
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      setValues(EMPTY_VALUES)
      setStatus('success')
    } catch {
      // Сюда попадаем и при обрыве сети. Введённый текст не стираем.
      setStatus('error')
    }
  }

  // Общие атрибуты поля — чтобы не повторять их четыре раза
  function fieldProps(name) {
    return {
      id: `contact-${name}`,
      name,
      value: values[name],
      onChange: handleChange,
      readOnly: isSending,
      required: true,
      className: styles.input,
      'aria-invalid': errors[name] ? 'true' : undefined,
      'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
    }
  }

  function renderField(name, control) {
    return (
      <div className={styles.field}>
        <label htmlFor={`contact-${name}`}>{fields[name]}</label>
        {control}
        {errors[name] && (
          <p id={`contact-${name}-error`} className={styles.error}>
            {contact.errors[errors[name]].replace('{min}', contact.minMessageLength)}
          </p>
        )}
      </div>
    )
  }

  return (
    // noValidate отключает всплывающие подсказки браузера — показываем свои ошибки
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {renderField('name', <input type="text" autoComplete="name" {...fieldProps('name')} />)}
      {renderField('email', <input type="email" autoComplete="email" {...fieldProps('email')} />)}
      {renderField('subject', <input type="text" {...fieldProps('subject')} />)}
      {renderField('message', <textarea rows="6" {...fieldProps('message')} />)}

      <Button type="submit" icon={FaPaperPlane} disabled={isSending}>
        {isSending ? sending : submit}
      </Button>

      {/* Блок всегда на странице, чтобы скринридер прочитал появившийся в нём текст */}
      <p role="status" className={status === 'error' ? styles.error : styles.success}>
        {status === 'success' && success}
        {status === 'error' && failure}
      </p>
    </form>
  )
}

export default ContactForm
