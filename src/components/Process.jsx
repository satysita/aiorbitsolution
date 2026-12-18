
import {
  MessageSquare,
  Palette,
  Code2,
  Rocket,
  ArrowUpRight,
  Sparkles
} from 'lucide-react'
import { motion } from 'framer-motion'

const steps = [
  {
    icon: MessageSquare,
    number: '01',
    label: 'STEP ONE',
    title: 'Discovery & Strategy',
    description:
      'We understand your business, goals and audience to plan a website that delivers real value.',
    points: ['Business Requirements', 'Project Planning']
  },
  {
    icon: Palette,
    number: '02',
    label: 'STEP TWO',
    title: 'Creative UI/UX Design',
    description:
      'We transform your ideas into beautiful, modern and user-friendly website designs.',
    points: ['Modern Layout', 'User Experience']
  },
  {
    icon: Code2,
    number: '03',
    label: 'STEP THREE',
    title: 'Development & Testing',
    description:
      'We build responsive, fast and functional websites with quality testing across devices.',
    points: ['Responsive Coding', 'Quality Testing']
  },
  {
    icon: Rocket,
    number: '04',
    label: 'STEP FOUR',
    title: 'Launch & Growth',
    description:
      'We launch your website and help you maintain a strong and professional online presence.',
    points: ['Website Launch', 'Ongoing Support']
  }
]

function Process() {
  return (
    <section className="process-section process-creative" id="process">
      <div className="container">

        <motion.div
          className="section-heading text-center process-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="process-eyebrow">
            <Sparkles size={15} /> OUR WORKFLOW
          </span>

          <h2>
            From Idea to <strong>Launch</strong>
          </h2>

          <p>
            A creative and transparent journey to build a website
            that takes your business forward.
          </p>
        </motion.div>

        <div className="process-journey">

          {steps.map((step, index) => {
            const Icon = step.icon

            return (
              <motion.div
                className="process-journey-item"
                key={step.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.15
                }}
              >
                <div className="process-journey-card">

                  <div className="process-card-top">
                    <span className="process-step-label">
                      {step.label}
                    </span>
                    <span className="process-step-number">
                      {step.number}
                    </span>
                  </div>

                  <div className="process-creative-icon">
                    <Icon size={29} strokeWidth={1.8} />
                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                  <div className="process-points">
                    {step.points.map((point) => (
                      <span key={point}>
                        <span className="process-point-dot"></span>
                        {point}
                      </span>
                    ))}
                  </div>

                  <div className="process-card-bottom">
                    <span>AI ORBIT SOLUTION</span>
                    <ArrowUpRight size={19} />
                  </div>

                </div>
              </motion.div>
            )
          })}

        </div>

        <motion.div
          className="process-bottom-note"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="process-note-icon">
            <Sparkles size={21} />
          </div>

          <div>
            <h4>Have a website idea in mind?</h4>
            <p>Let's turn your vision into a powerful online experience.</p>
          </div>

          <a href="#contact" className="process-note-button">
            Let's Talk <ArrowUpRight size={17} />
          </a>
        </motion.div>

      </div>
    </section>
  )
}

export default Process
