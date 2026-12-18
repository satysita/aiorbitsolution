
import { MonitorSmartphone, BrainCircuit, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'

const features = [
  {
    icon: MonitorSmartphone,
    title: 'Modern Web Experiences',
    description:
      'Beautiful, responsive and high-performance websites designed to create a powerful online presence.',
  },
  {
    icon: BrainCircuit,
    title: 'Intelligent AI Solutions',
    description:
      'Smart AI integrations and automation workflows that help simplify everyday business operations.',
  },
  {
    icon: TrendingUp,
    title: 'Digital Business Growth',
    description:
      'Creative digital strategies that help businesses build visibility and connect with their audience.',
  },
]

function ValueHighlights() {
  return (
    <section className="value-section">
      <div className="container">
        <div className="row g-4">
          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <div className="col-lg-4 col-md-6" key={feature.title}>
                <motion.div
                  className="value-card"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                >
                  <div className="value-icon">
                    <Icon size={30} />
                  </div>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ValueHighlights
