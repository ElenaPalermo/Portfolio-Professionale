import { languages, useLanguage } from '../../context/languages.js'
import styles from './LanguageSwitcher.module.css'

/** Кнопки EN / IT. aria-pressed сообщает скринридеру, какой язык выбран. */
function LanguageSwitcher() {
  const { language, setLanguage, content } = useLanguage()

  return (
    <div className={styles.switcher} role="group" aria-label={content.navigationLabels.language}>
      {Object.keys(languages).map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          className={styles.option}
          aria-pressed={code === language}
          onClick={() => setLanguage(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

export default LanguageSwitcher
