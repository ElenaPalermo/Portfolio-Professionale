import { projects, projectsSection } from '../../data/projects.js'
import ProjectCard from '../ui/ProjectCard.jsx'
import Section from '../ui/Section.jsx'
import styles from './Projects.module.css'

// Фильтруем один раз при загрузке модуля: данные статичны и не меняются
// во время работы страницы, поэтому пересчитывать при каждой отрисовке незачем.
const visibleProjects = projects.filter((project) => project.visible)

/**
 * Featured Projects — сетка карточек проектов.
 * Проекты с visible: false (например, будущее Android-приложение) не показываются.
 */
function Projects() {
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
