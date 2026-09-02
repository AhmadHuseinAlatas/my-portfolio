import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import Home from './pages/Home'
import Skills from './pages/Skills'
import Experience from './pages/Experience'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-qa-bg text-qa-light relative overflow-hidden">
      <div className="ambient-grid fixed inset-0 pointer-events-none opacity-35" />
      <Navbar />
      <main className="flex-1 relative z-10">
        {children}
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  )
}

function MainPage() {
  return (
    <Layout>
      <section id="home" className="scroll-mt-20 pt-20">
        <Home />
      </section>
      <section id="skills" className="scroll-mt-20 pt-10">
        <Skills />
      </section>
      <section id="experience" className="scroll-mt-20 pt-10">
        <Experience />
      </section>
      <section id="projects" className="scroll-mt-20 pt-10">
        <Projects />
      </section>
      <section id="contact" className="scroll-mt-20 pt-10 pb-20">
        <Contact />
      </section>
    </Layout>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/home" element={<MainPage />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
