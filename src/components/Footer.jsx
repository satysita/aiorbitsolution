
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  ArrowUp,
  Mail,
  Phone,
  Globe,
  MessageCircle
} from 'lucide-react'

const currentYear = new Date().getFullYear()

function Footer() {
  const links = [
    ['Home', '#home'],
    ['About Us', '#about'],
    ['Services', '#services'],
    ['Portfolio', '#portfolio'],
    ['Pricing', '#pricing'],
    ['Contact', '#contact']
  ]

  const services = [
    'Website Development',
    'E-commerce Websites',
    'Custom Web Applications',
    'UI/UX Design',
    'Website Maintenance',
    'AI Solutions'
  ]

  return (
    <footer className="orbit-footer">

      {/* CTA Section */}
      <div className="container">
        <motion.div
          className="orbit-footer-cta"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <span className="orbit-footer-tag">LET'S BUILD SOMETHING GREAT</span>
            <h2>Ready to Grow Your Business?</h2>
            <p>
              Let's create a website that makes your business stand out.
            </p>
          </div>

          <a href="#contact" className="orbit-footer-cta-btn">
            Start Your Project <ArrowUpRight size={19} />
          </a>
        </motion.div>

        {/* Main Footer */}
        <div className="orbit-footer-main">
          <div className="row g-5">

            <div className="col-lg-4 col-md-6">
              <a href="#home" className="orbit-footer-logo">
                <img src="/ai-orbit-logo.webp" alt="AI Orbit Solution" />
              </a>

              <p className="orbit-footer-about">
                We help businesses build a powerful online presence
                with modern websites, creative design and reliable
                web development solutions.
              </p>

              <div className="orbit-footer-socials">
                <a href="https://www.facebook.com/people/UiUX-Designer/100079912610596/" target="_blank" rel="noreferrer">f</a>
                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">ig</a>
                <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">in</a>
                <a href="https://wa.me/918512074075" target="_blank" rel="noreferrer">wa</a>
              </div>
            </div>

            <div className="col-lg-2 col-md-6">
              <h4 className="orbit-footer-heading">Explore</h4>
              <ul className="orbit-footer-links">
                {links.map(([name, link]) => (
                  <li key={name}>
                    <a href={link}>{name}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-lg-3 col-md-6">
              <h4 className="orbit-footer-heading">Our Expertise</h4>
              <ul className="orbit-footer-links">
                {services.map((service) => (
                  <li key={service}>
                    <a href="#services">{service}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-lg-3 col-md-6">
              <h4 className="orbit-footer-heading">Get In Touch</h4>

              <p className="orbit-footer-contact-intro">
                Have an idea? We would love to hear from you.
              </p>

              <a href="mailto:aiorbitsolution@gmail.com" className="orbit-footer-contact">
                <Mail size={18} />
                <span>aiorbitsolution@gmail.com</span>
              </a>

              <a href="tel:+918512074075" className="orbit-footer-contact">
                <Phone size={18} />
                <span>+91 85120 74075</span>
              </a>

              <div className="orbit-footer-contact">
                <Globe size={18} />
                <span>Serving Across India</span>
              </div>

              <a
                href="https://wa.me/918512074075?text=Hello%20AI%20Orbit%20Solution"
                target="_blank"
                rel="noreferrer"
                className="orbit-footer-whatsapp"
              >
                <MessageCircle size={18} />
                Chat on WhatsApp
                <ArrowUpRight size={16} />
              </a>
            </div>

          </div>
        </div>

        {/* Bottom Bar */}
        <div className="orbit-footer-bottom">
          <p>
            © {currentYear} <strong>AI Orbit Solution</strong>. All rights reserved.
          </p>

          <span>Designed to help your business grow.</span>

          <button
            type="button"
            className="orbit-footer-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>

      </div>
    </footer>
  )
}

export default Footer
