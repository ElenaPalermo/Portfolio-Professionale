import { useLanguage } from '../../context/languages.js'
import ProjectCard from '../ui/ProjectCard.jsx'
import Section from '../ui/Section.jsx'
import styles from './Projects.module.css'

/**
 * Featured Projects — сетка карточек проектов.
 * Проекты с visible: false (например, будущее Android-приложение) не показываются.
 */
function Projects() {
  const { projects, projectsSection } = useLanguage().content
  // Проекты с visible: false не показываем
  const visibleProjects = projects.filter((project) => project.visible)
  return (
    <Section id="projects" title={projectsSection.title}>
      <ul className={styles.grid} role="list">
        {visibleProjects.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} labels={projectsSection.labels} />
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default Projects
