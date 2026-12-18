
import { motion } from 'framer-motion'
import {
  Target,
  Lightbulb,
  Rocket,
  ShieldCheck
} from 'lucide-react'

function About() {
  const features = [
    {
      icon: Target,
      title: 'Our Mission',
      text: 'To help businesses establish a strong online presence through professional, user-friendly and high-quality website solutions.'
    },
    {
      icon: Lightbulb,
      title: 'Our Vision',
      text: 'To become a trusted web development partner for businesses by making modern digital technology accessible and effective.'
    },
    {
      icon: Rocket,
      title: 'What We Do',
      text: 'We design and develop business websites, e-commerce stores and custom web applications tailored to business needs.'
    },
    {
      icon: ShieldCheck,
      title: 'Our Approach',
      text: 'We believe in clean design, reliable development, transparent communication and customer-focused support.'
    }
  ]

  return (
    <section className="about-section" id="about">
      <div className="container">

        <div className="row align-items-center g-5">

          <motion.div
            className="col-lg-5"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="about-tag">WHO WE ARE</span>

            <h2>
              About <strong>AI Orbit Solution</strong>
            </h2>

            <p>
              AI Orbit Solution is a web development agency
              dedicated to helping businesses build a powerful
              and professional online presence.
            </p>

            <p>
              We specialize in modern website design,
              responsive web development, e-commerce
              solutions and custom web applications.
              Our focus is on creating digital experiences
              that are visually appealing, user-friendly
              and aligned with your business goals.
            </p>

            <a href="#contact" className="about-btn">
              Let's Work Together
            </a>
          </motion.div>

          <div className="col-lg-7">
            <div className="about-features">
              {features.map((item, index) => {
                const Icon = item.icon

                return (
                  <motion.div
                    className="about-feature-card"
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="about-icon">
                      <Icon size={23} />
                    </div>

                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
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

export default About
