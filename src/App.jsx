import Navbar from './components/layout/Navbar.jsx'
import About from './components/sections/About.jsx'
import Contact from './components/sections/Contact.jsx'
import Education from './components/sections/Education.jsx'
import GitHub from './components/sections/GitHub.jsx'
import Hero from './components/sections/Hero.jsx'
import Projects from './components/sections/Projects.jsx'
import Resume from './components/sections/Resume.jsx'
import Skills from './components/sections/Skills.jsx'

// App — корневой компонент: собирает страницу из секций.
// Порядок секций здесь = порядок на странице.
// На следующем этапе добавится Footer (под <main>).

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <GitHub />
        <Resume />
        <Contact />
      </main>
    </>
  )
}

export default App
