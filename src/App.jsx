import Assistant from './components/assistant/Assistant.jsx'
import Footer from './components/layout/Footer.jsx'
import Navbar from './components/layout/Navbar.jsx'
import About from './components/sections/About.jsx'
import Contact from './components/sections/Contact.jsx'
import Education from './components/sections/Education.jsx'
import Experience from './components/sections/Experience.jsx'
import GitHub from './components/sections/GitHub.jsx'
import Hero from './components/sections/Hero.jsx'
import Projects from './components/sections/Projects.jsx'
import Resume from './components/sections/Resume.jsx'
import Skills from './components/sections/Skills.jsx'
import { useLanguage } from './context/languages.js'

// App — корневой компонент: собирает страницу из секций.
// Порядок секций здесь = порядок на странице.

function App() {
  const { skipLink } = useLanguage().content

  return (
    <>
      {/* Первая остановка по Tab: позволяет пропустить меню */}
      <a href="#content" className="skip-link">
        {skipLink}
      </a>
      <Navbar />
      <main id="content" tabIndex={-1}>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <GitHub />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <Assistant />
    </>
  )
}

export default App
