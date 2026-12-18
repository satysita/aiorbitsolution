
import {
  Code2,
  ShoppingCart,
  MonitorSmartphone,
  Palette,
  ArrowUpRight
} from 'lucide-react'

import { motion } from 'framer-motion'

const services = [
  {
    icon: Code2,
    title: 'Website Design & Development',
    description:
      'Get a professional, responsive and user-friendly website that showcases your business, builds trust and helps you reach more customers.',
    tags: ['Business Websites', 'React.js', 'Responsive Design']
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce Development',
    description:
      'Launch your online store with a modern shopping experience, product management and user-friendly features designed to support your sales.',
    tags: ['Online Stores', 'Product Catalog', 'Shopping Experience']
  },
  {
    icon: MonitorSmartphone,
    title: 'Custom Web Applications',
    description:
      'Turn your business ideas into powerful web applications with custom features, modern interfaces and scalable technology.',
    tags: ['React Applications', 'Web Portals', 'Custom Solutions']
  },
  {
    icon: Palette,
    title: 'UI/UX Design & Website Maintenance',
    description:
      'Create better digital experiences with clean interface design, ongoing website updates, performance improvements and reliable maintenance.',
    tags: ['UI/UX Design', 'Website Redesign', 'Maintenance']
  }
]

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="container">

        <div className="section-heading text-center">
          <span>WHAT WE OFFER</span>
          <h2>
            Our Web Development <strong>Services</strong>
          </h2>
          <p>
            From business websites to custom web applications,
            we create digital solutions that help your business
            build, grow and succeed online.
          </p>
        </div>

        <div className="row g-4">
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <div className="col-lg-6 col-md-6" key={service.title}>
                <motion.div
                  className="service-card"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1
                  }}
                >
                  <div className="service-icon">
                    <Icon size={30} />
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <div className="service-tags">
                    {service.tags.map(tag => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <a href="#contact" className="service-link">
                    Get a Quote <ArrowUpRight size={17} />
                  </a>
                </motion.div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default Services
