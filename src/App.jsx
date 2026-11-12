import Hero from './components/sections/Hero.jsx'

// App — корневой компонент: собирает страницу из секций.
// Порядок секций здесь = порядок на странице.
// На следующих этапах добавятся Navbar (над <main>), About, Skills,
// Projects, Education, GitHub, Resume, Contact и Footer (под <main>).

function App() {
  return (
    <main>
      <Hero />
    </main>
  )
}

export default App
