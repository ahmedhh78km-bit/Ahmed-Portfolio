import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/sections/Hero/Hero'
import About from './components/sections/About/About'
import Skills from './components/sections/Skills/Skills'
import Services from './components/sections/Services/Services'
import Projects from './components/sections/Projects/Projects'
import Experience from './components/sections/Experience/Experience'
import Contact from './components/sections/Contact/Contact'
import Footer from './components/sections/Footer/Footer'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Services />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
