// App — корневой компонент. Позже здесь будут Navbar, секции и Footer.
// Сейчас это ВРЕМЕННОЕ превью дизайн-системы (этап 2), чтобы увидеть
// цвета, шрифт и градиент. Заменим его на этапе 4.

// Импорт CSS Module: styles — это объект, где ключи — имена классов из файла,
// а значения — уникальные имена, которые сгенерировал Vite (например "_card_x7f2a").
import styles from './App.module.css'

// Список цветов для образцов. Это обычный массив JS — React умеет
// превращать массивы в разметку через .map() (подробно разберём на этапе 7).
const swatches = [
  'var(--color-bg)',
  'var(--color-surface)',
  'var(--color-accent-blue-strong)',
  'var(--color-accent-violet-strong)',
  'var(--color-accent-blue)',
  'var(--color-accent-violet)',
]

function App() {
  return (
    <main className={styles.preview}>
      <h1 className={styles.gradientText}>Hello, I&apos;m Elena.</h1>

      <p className={styles.muted}>
        Design system preview: dark theme, Inter font and blue-to-violet accent
        gradient.
      </p>

      <div className={styles.card}>
        <h2>Card on surface</h2>
        <p className={styles.muted}>Hover over this card to see the glow effect.</p>
        <p className={styles.mono}>font-family: var(--font-mono)</p>

        <div className={styles.swatches}>
          {swatches.map((color) => (
            <div
              key={color}
              className={styles.swatch}
              style={{ background: color }}
              title={color}
            />
          ))}
        </div>
      </div>

      <button type="button" className={styles.sampleButton}>
        Sample gradient button
      </button>
    </main>
  )
}

export default App
