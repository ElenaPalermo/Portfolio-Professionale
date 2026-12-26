import { useLanguage } from '../../context/languages.js'
import { FaGithub } from 'react-icons/fa6'
import { getExternalLinkProps } from '../../utils/links.js'
import Button from '../ui/Button.jsx'
import Section from '../ui/Section.jsx'
import styles from './GitHub.module.css'

/** GitHub — ссылка на профиль и (когда появятся) избранные репозитории. */
function GitHub() {
  const { github } = useLanguage().content
  const { title, username, profileUrl, description, buttonLabel, repositories } = github

  return (
    <Section id="github" title={title}>
      <div className={styles.intro}>
        <p className={styles.username}>@{username}</p>
        <p className={styles.description}>{description}</p>
        <Button href={profileUrl} icon={FaGithub}>
          {buttonLabel}
        </Button>
      </div>

      {repositories.length > 0 && (
        <ul className={styles.list} role="list">
          {repositories.map((repo) => (
            <li key={repo.name} className={styles.repo}>
              <h3>
                <a href={repo.url} {...getExternalLinkProps(repo.url)}>
                  {repo.name}
                </a>
              </h3>
              {repo.description && <p className={styles.description}>{repo.description}</p>}
            </li>
          ))}
        </ul>
      )}
    </Section>
  )
}

export default GitHub
