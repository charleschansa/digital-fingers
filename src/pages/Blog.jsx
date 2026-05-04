import { motion } from 'framer-motion'
import PageHero from '../components/ui/PageHero'
import SectionIntro from '../components/ui/SectionIntro'
import { blogPosts } from '../content/siteContent'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function BlogPage() {
  return (
    <main className="page">
      <PageHero
        eyebrow="Insights"
        title="Useful content that demonstrates thinking, not just activity"
        description="A blog should strengthen authority, answer prospect questions, and make your expertise easier to trust before the first call."
        primaryLabel="Ask us a question"
        primaryTo="/contact"
        secondaryLabel="View portfolio"
        secondaryTo="/portfolio"
        panelEyebrow="Authority building"
        panelTitle="Thoughtful insights help prospects trust your process before they buy."
        panelText="This page is designed to turn expertise into a trust asset by answering practical questions around business operations, BizOps, websites, AI, and automation."
        highlights={['Practical advice', 'Growth insights', 'Technology strategy']}
      />

      <motion.section
        className="section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
      >
        <div className="container">
          <SectionIntro
            title="Editorial directions for authority building"
            text="These sample posts are framed around business education and practical decision support."
          />
          <div className="card-grid card-grid-3">
            {blogPosts.map((post) => (
              <motion.article
                key={post.title}
                className="feature-card insight-card"
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
              >
                <p className="status-pill">{post.meta}</p>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        className="section section-alt"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
      >
        <div className="container">
          <SectionIntro
            eyebrow="Lead capture"
            title="Free consultation and demo requests"
            text="Give visitors an easy way to engage while they are reading your insights."
          />
          <div className="card-grid card-grid-3 lead-grid">
            <motion.article className="glass-card lead-card" whileHover={{ y: -6 }}>
              <h3>Free consultation</h3>
              <p>Tell us what you need and we will help you map the fastest next step.</p>
              <form
                className="lead-form"
                action="https://formspree.io/f/xbjnzpwj"
                method="POST"
              >
                <label>
                  Name
                  <input type="text" name="name" required />
                </label>
                <label>
                  Email
                  <input type="email" name="email" required />
                </label>
                <label>
                  Phone
                  <input type="tel" name="phone" />
                </label>
                <label className="lead-form-full">
                  What do you need?
                  <textarea name="needs" rows="3" required />
                </label>
                <button type="submit" className="btn btn-primary">
                  Request Consultation
                </button>
              </form>
            </motion.article>

            <motion.article className="glass-card lead-card" whileHover={{ y: -6 }}>
              <h3>Request a demo</h3>
              <p>See a tailored walkthrough of the solution you care about most.</p>
              <form
                className="lead-form"
                action="https://formspree.io/f/xbjnzpwj"
                method="POST"
              >
                <label>
                  Name
                  <input type="text" name="name" required />
                </label>
                <label>
                  Business name
                  <input type="text" name="business" />
                </label>
                <label>
                  Email
                  <input type="email" name="email" required />
                </label>
                <label className="lead-form-full">
                  What demo do you need?
                  <textarea name="demo" rows="3" required />
                </label>
                <button type="submit" className="btn btn-secondary">
                  Request Demo
                </button>
              </form>
            </motion.article>

            <motion.article className="glass-card lead-card" whileHover={{ y: -6 }}>
              <h3>Newsletter</h3>
              <p>Get fresh insights and conversion tips once or twice a month.</p>
              <form
                className="lead-form"
                action="https://formspree.io/f/xbjnzpwj"
                method="POST"
              >
                <label className="lead-form-full">
                  Email address
                  <input type="email" name="email" required />
                </label>
                <button type="submit" className="btn btn-primary">
                  Join Newsletter
                </button>
              </form>
            </motion.article>
          </div>
        </div>
      </motion.section>
    </main>
  )
}
