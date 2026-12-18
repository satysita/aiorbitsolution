
import {
  ShoppingBag,
  Stethoscope,
  GraduationCap,
  Building2,
  ArrowUpRight
} from 'lucide-react'

import { motion } from 'framer-motion'

const projects = [
  {
    icon: ShoppingBag,
    category: 'E-COMMERCE WEBSITE',
    title: 'Online Shopping Experience',
    description:
      'A modern e-commerce website concept featuring attractive product layouts, intuitive navigation and a smooth shopping experience.',
    tags: ['React.js', 'E-Commerce'],
    style: 'portfolio-blue'
  },
  {
    icon: Stethoscope,
    category: 'HEALTHCARE WEBSITE',
    title: 'Healthcare & Clinic Website',
    description:
      'A clean and professional healthcare website concept designed to showcase medical services and make information accessible.',
    tags: ['Responsive Design', 'UI/UX'],
    style: 'portfolio-purple'
  },
  {
    icon: GraduationCap,
    category: 'EDUCATION WEBSITE',
    title: 'Education & Learning Platform',
    description:
      'An engaging education website concept for presenting courses, learning resources and student-focused information.',
    tags: ['Education', 'Modern UI'],
    style: 'portfolio-orange'
  },
  {
    icon: Building2,
    category: 'CORPORATE WEBSITE',
    title: 'Corporate Business Website',
    description:
      'A professional corporate website concept that highlights business services, builds brand credibility and encourages enquiries.',
    tags: ['Business Website', 'React.js'],
    style: 'portfolio-green'
  }
]

function Portfolio() {
  return (
    <section className="portfolio-section" id="portfolio">
      <div className="container">

        <div className="section-heading text-center">
          <span>OUR WORK & DEMO PROJECTS</span>

          <h2>
            Websites We <strong>Can Build</strong>
          </h2>

          <p>
            Explore our sample website concepts and discover
            how we combine creative design, modern technology
            and user-friendly experiences.
          </p>
        </div>

        <div className="row g-4">
          {projects.map((project, index) => {
            const Icon = project.icon

            return (
              <div className="col-lg-6 col-md-6" key={project.title}>
                <motion.div
                  className="portfolio-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1
                  }}
                >
                  <div className={`portfolio-preview ${project.style}`}>
                    <div className="demo-label">
                      DEMO PROJECT
                    </div>

                    <div className="preview-window">
                      <div className="preview-topbar">
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>

                      <div className="preview-content">
                        <div className="preview-icon">
                          <Icon size={38} />
                        </div>

                        <div className="preview-line"></div>
                        <div className="preview-line short"></div>
                        <div className="preview-button"></div>
                      </div>
                    </div>
                  </div>

                  <div className="portfolio-info">
                    <span className="portfolio-category">
                      {project.category}
                    </span>

                    <h3>{project.title}</h3>

                    <p>{project.description}</p>

                    <div className="portfolio-bottom">
                      <div className="portfolio-tags">
                        {project.tags.map(tag => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>

                      <a
                        href="#contact"
                        aria-label={`Enquire about ${project.title}`}
                      >
                        <ArrowUpRight size={21} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default Portfolio
