import Navbar from './components/layout/Navbar.jsx'
import Hero from './components/sections/Hero.jsx'

// App — корневой компонент: собирает страницу из секций.
// Порядок секций здесь = порядок на странице.
// На следующих этапах добавятся About, Skills, Projects, Education,
// GitHub, Resume, Contact и Footer (под <main>).

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
      </main>
    </>
  )
}

export default App
