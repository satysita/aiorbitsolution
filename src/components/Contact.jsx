
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Send,
  Mail,
  Phone,
  MessageCircle,
  ArrowUpRight,
  Globe,
  CheckCircle2
} from 'lucide-react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    budget: '',
    message: ''
  })

  const [status, setStatus] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setStatus('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setStatus('Please enter a valid email address.')
      return
    }

    if (!/^[0-9+\-\s()]{7,15}$/.test(formData.phone)) {
      setStatus('Please enter a valid phone number.')
      return
    }

    const whatsappMessage = `
Hello AI Orbit Solution!

I have a new project enquiry.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service Required: ${formData.service}
Project Budget: ${formData.budget || 'Not specified'}

Project Details:
${formData.message}

Thank you!
    `

    const whatsappURL = `https://wa.me/918512074075?text=${encodeURIComponent(whatsappMessage)}`

    window.open(whatsappURL, '_blank', 'noopener,noreferrer')

    setStatus(
      'WhatsApp is opening with your project enquiry. Please review your details and press Send.'
    )
  }

  return (
    <section className="contact-section" id="contact">
      <div className="container">

        <motion.div
          className="contact-heading text-center"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="contact-eyebrow">LET'S CREATE SOMETHING AMAZING</span>
          <h2>Have a Project in <strong>Mind?</strong></h2>
          <p>
            Let's turn your ideas into a powerful digital experience.
            Tell us what you need and let's get started.
          </p>
        </motion.div>

        <div className="row g-4 align-items-stretch">

          <div className="col-lg-5">
            <motion.div
              className="contact-info-card"
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="contact-card-top">
                <span className="contact-mini-label">CONTACT AI ORBIT</span>
                <div className="contact-decoration">✦</div>
              </div>

              <h3>Let's Build Your Next Big Idea!</h3>

              <p className="contact-info-description">
                Whether you need a business website, an online store
                or a custom web application, we are ready to help.
              </p>

              <div className="contact-info-list">

                <a href="mailto:aiorbitsolution@gmail.com" className="contact-info-item">
                  <div className="contact-info-icon"><Mail /></div>
                  <div>
                    <span>Email Us</span>
                    <strong>aiorbitsolution@gmail.com</strong>
                  </div>
                  <ArrowUpRight className="contact-item-arrow" size={18} />
                </a>

                <a href="tel:+918512074075" className="contact-info-item">
                  <div className="contact-info-icon"><Phone /></div>
                  <div>
                    <span>Call Us</span>
                    <strong>+91 85120 74075</strong>
                  </div>
                  <ArrowUpRight className="contact-item-arrow" size={18} />
                </a>

                <div className="contact-info-item">
                  <div className="contact-info-icon"><Globe /></div>
                  <div>
                    <span>Our Reach</span>
                    <strong>Serving Businesses Across India</strong>
                  </div>
                </div>

              </div>

              <div className="contact-whatsapp-box">
                <div className="contact-whatsapp-icon">
                  <MessageCircle size={23} />
                </div>
                <div>
                  <strong>Prefer WhatsApp?</strong>
                  <p>Let's discuss your project directly.</p>
                  <a
                    href="https://wa.me/918512074075?text=Hello%20AI%20Orbit%20Solution%2C%20I%20want%20to%20discuss%20a%20project."
                    target="_blank"
                    rel="noreferrer"
                  >
                    Chat With Us <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>

              <div className="contact-bottom-note">
                <CheckCircle2 size={17} />
                <span>Let's grow your business together.</span>
              </div>
            </motion.div>
          </div>

          <div className="col-lg-7">
            <motion.div
              className="contact-form-card"
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="contact-form-heading">
                <span>START A CONVERSATION</span>
                <h3>Tell Us About Your Project</h3>
                <p>Fill out the form and share your requirements with us.</p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="row g-3">

                  <div className="col-md-6">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label>Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 Your number"
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label>Service Required *</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Choose a service</option>
                      <option>Website Design & Development</option>
                      <option>E-commerce Development</option>
                      <option>Custom Web Application</option>
                      <option>UI/UX Design</option>
                      <option>Website Maintenance</option>
                      <option>AI Solutions</option>
                      <option>Digital Marketing</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label>Estimated Project Budget</label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                    >
                      <option value="">Select your budget</option>
                      <option>Below ₹5,000</option>
                      <option>₹5,000 – ₹10,000</option>
                      <option>₹10,000 – ₹25,000</option>
                      <option>₹25,000 – ₹50,000</option>
                      <option>Above ₹50,000</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label>Project Details *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe your project, goals and requirements..."
                      rows="5"
                      required
                    />
                  </div>

                  <div className="col-12">
                    <button type="submit" className="contact-submit-btn">
                      Send Project Enquiry <Send size={17} />
                    </button>
                  </div>

                </div>

                {status && (
                  <p className="contact-status" role="status">
                    {status}
                  </p>
                )}
              </form>

              <p className="demo-notice">
                <CheckCircle2 size={15} />
                Your enquiry will open in WhatsApp. Please review your details and press Send.
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact
