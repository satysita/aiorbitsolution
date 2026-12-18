
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Plus,
  MessageCircle,
  ArrowUpRight,
  Sparkles,
  Globe,
  Code2,
  CreditCard,
  Headphones
} from 'lucide-react'

const faqs = [
  {
    icon: Globe,
    question: 'How long does it take to build a website?',
    answer:
      'A basic business website usually takes around 5–7 working days. Larger websites, e-commerce stores and custom web applications may require more time depending on their features and requirements.'
  },
  {
    icon: Code2,
    question: 'Should I choose WordPress or React?',
    answer:
      'WordPress is ideal for content-focused websites that need easy editing. React is a great choice for modern, interactive and customized web applications. We help you select the right technology for your business goals.'
  },
  {
    icon: Globe,
    question: 'Do I need to purchase a domain and hosting?',
    answer:
      'Yes, a domain name and hosting are generally required to make your website live. These expenses are separate unless they are specifically included in your selected package.'
  },
  {
    icon: Sparkles,
    question: 'Do you provide AI-powered solutions?',
    answer:
      'Yes, we can explore AI chatbots, business automation, AI-powered tools and intelligent workflows according to your business requirements.'
  },
  {
    icon: CreditCard,
    question: 'What are your payment terms?',
    answer:
      'Payment milestones are discussed and mutually agreed upon before starting the project. The final quotation clearly explains the project scope and payment terms.'
  },
  {
    icon: Headphones,
    question: 'Can I request changes after website delivery?',
    answer:
      'Yes. Revisions included in your package will be handled as agreed. Additional changes, new features or major redesigns can be discussed separately.'
  }
]

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="faq-section faq-creative" id="faq">
      <div className="container">

        <motion.div
          className="faq-creative-heading text-center"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="faq-creative-tag">
            <Sparkles size={15} /> FREQUENTLY ASKED QUESTIONS
          </span>

          <h2>
            Got Questions?
            <br />
            <strong>We've Got Answers.</strong>
          </h2>

          <p>
            Everything you need to know about working with
            AI Orbit Solution.
          </p>
        </motion.div>

        <div className="row g-5 align-items-start">

          {/* LEFT HELP PANEL */}

          <div className="col-lg-5">
            <motion.div
              className="faq-creative-panel"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="faq-panel-glow"></div>

              <div className="faq-panel-icon">
                <MessageCircle size={30} />
              </div>

              <span className="faq-panel-label">
                NEED EXPERT HELP?
              </span>

              <h3>
                Let's Talk About
                <br />
                <span>Your Project.</span>
              </h3>

              <p>
                Can't find the answer you're looking for?
                Our team is ready to understand your needs
                and help you choose the right website solution.
              </p>

              <a href="#contact" className="faq-panel-button">
                Contact Our Team
                <ArrowUpRight size={18} />
              </a>

              <div className="faq-panel-bottom">
                <div className="faq-panel-mini-icon">
                  <Globe size={18} />
                </div>
                <span>WEB DEVELOPMENT · DIGITAL SOLUTIONS</span>
              </div>

              <div className="faq-panel-decoration">?</div>
            </motion.div>
          </div>

          {/* RIGHT FAQ ACCORDION */}

          <div className="col-lg-7">
            <div className="faq-creative-list">

              {faqs.map((faq, index) => {
                const Icon = faq.icon
                const isActive = activeIndex === index

                return (
                  <motion.div
                    className={`faq-creative-item ${
                      isActive ? 'faq-creative-active' : ''
                    }`}
                    key={faq.question}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                  >
                    <button
                      className="faq-creative-question"
                      onClick={() =>
                        setActiveIndex(isActive ? -1 : index)
                      }
                      aria-expanded={isActive}
                    >
                      <span className="faq-creative-number">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <span className="faq-creative-question-icon">
                        <Icon size={19} />
                      </span>

                      <span className="faq-creative-question-text">
                        {faq.question}
                      </span>

                      <span className="faq-creative-toggle">
                        <motion.span
                          animate={{ rotate: isActive ? 45 : 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <Plus size={20} />
                        </motion.span>
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          className="faq-creative-answer-wrap"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <p className="faq-creative-answer">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )
              })}

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default FAQ
