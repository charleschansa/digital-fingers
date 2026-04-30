import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './reusables/layout/Header'
import Footer from './reusables/layout/Footer'
import Hero from './reusables/sections/Hero'
import Services from './components/sections/Services'
import Solutions from './components/sections/Solutions'
import Portfolio from './components/sections/Portfolio'
import FinalCta from './components/sections/FinalCta'
import ServicesPage from './pages/Services'
import SolutionsPage from './pages/Solutions'
import heroImage from './assets/hero.png'

function App() {
  const services = [
    {
      title: 'Software Development',
      description: 'Custom systems built around the way your team actually works.',
    },
    {
      title: 'AI Solutions',
      description: 'Practical AI assistants, workflows, and insights for daily operations.',
    },
    {
      title: 'Web Development',
      description: 'Fast, responsive websites and platforms that make your business easy to trust.',
    },
    {
      title: 'Automation',
      description: 'Repeatable processes that save time, reduce errors, and keep work moving.',
    },
    {
      title: 'Consulting',
      description: 'Clear technical guidance before you spend heavily on the wrong build.',
    },
    {
      title: 'Training',
      description: 'Hands-on enablement so your team can confidently use new tools.',
    },
  ]

  const values = [
    'Affordable pricing without disposable work',
    'Fast delivery with a clear project rhythm',
    'High-quality systems that can grow with you',
    'Real-world solutions shaped around business outcomes',
  ]

  const solutions = [
    {
      title: 'Pharmacy System',
      description: 'Inventory, sales, and reporting workflows for busy pharmacy teams.',
    },
    {
      title: 'Chatbot',
      description: 'Customer support and lead capture that responds instantly and consistently.',
    },
    {
      title: 'AI System',
      description: 'Smart internal tools for analysis, recommendations, and task support.',
    },
  ]

  const [activeSolution, setActiveSolution] = useState(0)

  // auto-rotate solutions
  useEffect(() => {
    const id = setInterval(() => {
      setActiveSolution((s) => (s + 1) % solutions.length)
    }, 3000)
    return () => clearInterval(id)
  }, [])

  // reveal on scroll
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('active')
        })
      },
      { threshold: 0.12 }
    )

    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={
          <main className="page">
            <Hero
              title={"Business systems, websites, and AI tools that move work forward."}
              subtitle={"Digital Fingers ZM builds practical software for growing teams, from polished web platforms to automation and AI systems that reduce manual work."}
              ctaPrimary={"Get Started"}
              ctaSecondary={"Explore Services"}
              images={{ illustration: heroImage }}
            />

            <Services services={services} />

            <section className="section alt">
              <div className="container reveal">
                <h2>Why Digital Fingers?</h2>
                <ul className="list">
                  {values.map((value, i) => (
                    <li key={value} className="reveal" style={{ transitionDelay: `${i * 60}ms` }}>{value}</li>
                  ))}
                </ul>
              </div>
            </section>

            <Solutions solutions={solutions} activeIndex={activeSolution} />

            <Portfolio />

            <FinalCta />
          </main>
        } />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/solutions" element={<SolutionsPage />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
