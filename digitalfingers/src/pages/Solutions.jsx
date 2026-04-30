import Header from '../reusables/layout/Header'
import Footer from '../reusables/layout/Footer'
import SolutionSection from '../reusables/sections/SolutionSection'

const solutions = [
  {
    name: 'Pharmacy System',
    description: 'A comprehensive platform for managing pharmacy operations, inventory, and patient prescriptions.',
    features: ['Prescription management', 'Inventory tracking', 'Patient records', 'Automated billing', 'Multi-location support'],
    problemSolved: 'Streamline pharmacy workflows, reduce manual errors, and improve patient experience with real-time inventory and prescription tracking.',
  },
  {
    name: 'Chatbot',
    description: 'AI-powered conversational agent for customer support and engagement across multiple channels.',
    features: ['24/7 availability', 'Multi-language support', 'Context awareness', 'Escalation to humans', 'Analytics & insights'],
    problemSolved: 'Reduce support costs while improving response times. Handle routine inquiries instantly and escalate complex issues seamlessly.',
  },
  {
    name: 'AI System',
    description: 'Custom AI solutions tailored to your business needs, from predictive analytics to automation.',
    features: ['Predictive modeling', 'Data analysis', 'Automated decision-making', 'Integration-ready', 'Continuous learning'],
    problemSolved: 'Unlock actionable insights from your data, automate complex processes, and make smarter business decisions faster.',
  },
]

export default function Solutions() {
  return (
    <main className="page">
      <Header />

      {solutions.map((sol) => (
        <SolutionSection
          key={sol.name}
          name={sol.name}
          description={sol.description}
          features={sol.features}
          problemSolved={sol.problemSolved}
          ctaText="Request Demo"
        />
      ))}

      <Footer />
    </main>
  )
}
