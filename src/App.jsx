import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Work from './components/Work'
import Contact from './components/Contact'
import BackToTop from './components/BackToTop'
import Login from './components/Admin/Login'
import Admin from './components/Admin/Admin'
import RequireAuth from './components/Admin/RequireAuth'

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Work />
      <Contact />
      <BackToTop />
    </>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin/login" element={<Login />} />
      <Route path="/admin" element={<RequireAuth><Admin /></RequireAuth>} />
      <Route path="*" element={<Home />} />
    </Routes>
  )
}

export default App