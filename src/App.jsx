import Navbar from './components/layout/Navbar.jsx'
import About from './components/sections/About.jsx'
import Hero from './components/sections/Hero.jsx'
import Skills from './components/sections/Skills.jsx'

// App — корневой компонент: собирает страницу из секций.
// Порядок секций здесь = порядок на странице.
// На следующих этапах добавятся Projects, Education, GitHub,
// Resume, Contact и Footer (под <main>).

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
      </main>
    </>
  )
}

export default App
