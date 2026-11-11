// App — корневой компонент. Позже здесь будут Navbar, секции и Footer.
// Сейчас это ВРЕМЕННОЕ превью UI-компонентов (этап 3). Заменим его на этапе 4.

import { FaArrowRight, FaDownload } from 'react-icons/fa6'
import Button from './components/ui/Button.jsx'
import Section from './components/ui/Section.jsx'
import SocialLinks from './components/ui/SocialLinks.jsx'
import styles from './App.module.css'

// ВРЕМЕННЫЕ тестовые ссылки — только для проверки компонента.
// Настоящие ссылки появятся в src/data/profile.js на этапе 4.
const demoLinks = [
  { type: 'github', label: 'GitHub', url: 'https://github.com' },
  { type: 'linkedin', label: 'LinkedIn', url: null }, // нет адреса → не отображается
  { type: 'email', label: 'Email', url: 'mailto:test@example.com' },
]

function App() {
  return (
    <main>
      <Section id="buttons" title="Buttons">
        <div className={styles.row}>
          <Button href="#social" icon={FaArrowRight}>
            Primary link
          </Button>
          <Button variant="outline" icon={FaDownload}>
            Outline button
          </Button>
          <Button disabled>Disabled</Button>
        </div>
      </Section>

      <Section id="social" title="Social links">
        <p className={styles.muted}>Icons only (LinkedIn has no URL, so it is hidden):</p>
        <SocialLinks links={demoLinks} />

        <p className={styles.muted}>With labels:</p>
        <SocialLinks links={demoLinks} showLabels />
      </Section>
    </main>
  )
}

export default App
