import React from 'react'
import Header from '../reusables/layout/Header'
import Footer from '../reusables/layout/Footer'
import ServiceSection from '../reusables/sections/ServiceSection'

const services = [
  {
    title: 'Software Development',
    subtitle: 'End-to-end product engineering tailored to your business.',
    features: ['Custom web & mobile apps', 'Scalable architecture', 'Maintenance & support'],
  },
  {
    title: 'AI Solutions',
    subtitle: 'AI-powered features that add measurable value.',
    features: ['Predictive models', 'NLP/chatbots', 'Automation & insights'],
  },
  {
    title: 'Web Development',
    subtitle: 'Modern, performant websites and web apps.',
    features: ['Responsive UI', 'Accessibility-first', 'SEO & performance'],
  },
  {
    title: 'Automation',
    subtitle: 'Reduce manual work with smart automation.',
    features: ['Workflow automation', 'RPA integrations', 'Monitoring & alerts'],
  },
  {
    title: 'Consulting',
    subtitle: 'Strategic guidance to align tech with business goals.',
    features: ['Technology audits', 'Roadmapping', 'MVP planning'],
  },
  {
    title: 'Training',
    subtitle: 'Upskill your team to operate and extend solutions.',
    features: ['Workshops', 'Documentation & guides', 'On-site training'],
  },
]

export default function Services() {
  return (
    <main className="page">
      <Header />

      {services.map((s) => (
        <ServiceSection
          key={s.title}
          title={s.title}
          subtitle={s.subtitle}
          features={s.features}
          cta="Request Demo"
        />
      ))}

      <Footer />
    </main>
  )
}
