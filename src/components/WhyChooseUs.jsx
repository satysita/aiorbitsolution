
import {
  Target,
  Cpu,
  Smartphone,
  BadgeIndianRupee,
  Headset,
  ShieldCheck
} from 'lucide-react'

import { motion } from 'framer-motion'

const reasons = [
  {
    icon: Target,
    title: 'Business-Focused Solutions',
    description:
      'We understand your business requirements and build websites designed around your goals and target audience.'
  },
  {
    icon: Cpu,
    title: 'Modern Web Technologies',
    description:
      'We use modern technologies like React.js and WordPress to create reliable, scalable and feature-rich websites.'
  },
  {
    icon: Smartphone,
    title: 'Mobile-Friendly Design',
    description:
      'We create responsive websites that provide a smooth browsing experience across mobiles, tablets and desktops.'
  },
  {
    icon: BadgeIndianRupee,
    title: 'Affordable & Transparent Pricing',
    description:
      'Get practical website solutions with clear pricing, flexible packages and no hidden charges.'
  },
  {
    icon: Headset,
    title: 'Dedicated Customer Support',
    description:
      'We value communication and provide project updates, guidance and support throughout the development process.'
  },
  {
    icon: ShieldCheck,
    title: 'Quality & Performance',
    description:
      'We focus on clean coding, user-friendly design and website performance to deliver a dependable digital experience.'
  }
]

function WhyChooseUs() {
  return (
    <section className="why-section" id="why-us">
      <div className="container">

        <div className="section-heading text-center">
          <span>WHY AI ORBIT SOLUTION</span>

          <h2>
            Why Choose <strong>Us?</strong>
          </h2>

          <p>
            Your business deserves more than just a website.
            We combine creative design, modern technology
            and reliable support to build your digital success.
          </p>
        </div>

        <div className="row g-4">
          {reasons.map((reason, index) => {
            const Icon = reason.icon

            return (
              <div className="col-lg-4 col-md-6" key={reason.title}>
                <motion.div
                  className="why-card"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1
                  }}
                >
                  <div className="why-icon">
                    <Icon size={27} />
                  </div>

                  <h3>{reason.title}</h3>

                  <p>{reason.description}</p>
                </motion.div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default WhyChooseUs
