import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/layout/Footer'
import Header from './components/layout/Header'
import FloatingChat from './components/ui/FloatingChat'
import AboutPage from './pages/About'
import ContactPage from './pages/Contact'
import HomePage from './pages/Home'
import IndustriesPage from './pages/Industries'
import PortfolioPage from './pages/Portfolio'
import ServicesPage from './pages/Services'
import SolutionsPage from './pages/Solutions'

function App() {
  return (
    <div className="site-shell">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/industries" element={<IndustriesPage />} />
        {/* <Route path="/blog" element={<BlogPage />} /> */}
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
      <FloatingChat />
    </div>
  )
}

export default App
