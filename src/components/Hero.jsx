
import { motion } from 'framer-motion'
import {
  ArrowRight, Sparkles, Code2, BrainCircuit, TrendingUp,
  ShieldCheck, Zap, Orbit
} from 'lucide-react'

const orbitItems = [
  { icon: Code2, label: 'Web Development', className: 'orbit-chip chip-web' },
  { icon: BrainCircuit, label: 'Smart Web Apps', className: 'orbit-chip chip-ai' },
  { icon: TrendingUp, label: 'Business Growth', className: 'orbit-chip chip-growth' },
]

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-grid-pattern" />

      <div className="container hero-container">
        <div className="row align-items-center g-5">

          <motion.div
            className="col-lg-6 hero-content"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
          >
            <div className="hero-badge">
              <span className="badge-pulse" />
              <Sparkles size={15} />
              YOUR TRUSTED WEB DEVELOPMENT PARTNER
            </div>

            <h1>
              We Build Websites
              <span> That Grow Your Business.</span>
            </h1>

            <p className="hero-lead">
              We design and develop modern, responsive and
              high-performing websites that help businesses
              build their online presence, attract customers
              and grow with confidence.
            </p>

            <div className="hero-buttons">
              <a href="#contact" className="hero-btn-primary">
                Start a Project <ArrowRight size={18} />
              </a>

              <a href="#portfolio" className="hero-btn-secondary">
                Explore Our Work
              </a>
            </div>

            <div className="hero-proof">
              <div className="proof-icon">
                <ShieldCheck size={18} />
              </div>
              <span>Quality Web Development</span>
              <i />
              <span>Creative Design</span>
              <i />
              <span>Reliable Support</span>
            </div>
          </motion.div>

          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
          >
            <div className="hero-visual">
              <div className="visual-glow" />
              <div className="orbit-ring ring-outer" />
              <div className="orbit-ring ring-inner" />

              <motion.div
                className="orbit-center"
                animate={{ y: [0, -10, 0], rotate: [0, 3, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              >
                <div className="orbit-center-mark">
                  <Orbit size={34} />
                </div>
                <span>AI ORBIT</span>
                <strong>Ideas into impact.</strong>
                <div className="center-spark">
                  <Sparkles size={16} />
                </div>
              </motion.div>

              {orbitItems.map((item, index) => {
                const Icon = item.icon

                return (
                  <motion.div
                    className={item.className}
                    key={item.label}
                    animate={{ y: [0, index % 2 ? 9 : -9, 0] }}
                    transition={{
                      duration: 4 + index,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                  >
                    <span><Icon size={18} /></span>
                    {item.label}
                  </motion.div>
                )
              })}

              <motion.div
                className="visual-stat stat-top"
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.5, repeat: Infinity }}
              >
                <Zap size={17} />
                <div>
                  <strong>Built to perform</strong>
                  <small>Modern websites that work</small>
                </div>
              </motion.div>

              <motion.div
                className="visual-stat stat-bottom"
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                <span className="stat-dot" />
                <div>
                  <strong>Your Digital Growth Partner</strong>
                  <small>Design · Development · Growth</small>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

      <div className="hero-bottom-line" />
    </section>
  )
}

export default Hero
