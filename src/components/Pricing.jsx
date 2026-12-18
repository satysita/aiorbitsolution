
import {
  Check,
  ArrowRight,
  Globe,
  BriefcaseBusiness,
  ShoppingCart,
  Sparkles
} from 'lucide-react'
import { motion } from 'framer-motion'

const plans = [
  {
    icon: Globe,
    name: 'Starter Website',
    subtitle: 'For individuals & small businesses',
    price: '₹4,999',
    period: 'Starting price · One-time',
    description: 'Get your business online with a clean and professional website.',
    features: [
      'Up to 5 Website Pages',
      'Modern Responsive Design',
      'Contact Form',
      'Basic SEO Setup',
      'Social Media Links',
      'Mobile & Tablet Friendly',
      'Basic Support'
    ],
    button: 'Start Your Website',
    style: 'starter'
  },
  {
    icon: BriefcaseBusiness,
    name: 'Professional Website',
    subtitle: 'For growing businesses',
    price: '₹9,999',
    period: 'Starting price · One-time',
    description: 'Build a strong digital presence with a premium business website.',
    features: [
      'Up to 10 Website Pages',
      'Premium UI/UX Design',
      'Advanced Contact Form',
      'SEO-Friendly Structure',
      'Speed Optimization',
      'Social Media Integration',
      'Priority Support'
    ],
    button: 'Choose Professional',
    popular: true,
    style: 'professional'
  },
  {
    icon: ShoppingCart,
    name: 'E-commerce Website',
    subtitle: 'For online stores & brands',
    price: '₹14,999',
    period: 'Starting price · One-time',
    description: 'Launch your online store and showcase your products to customers.',
    features: [
      'Product Catalog Setup',
      'Responsive Store Design',
      'Shopping Cart',
      'Product Detail Pages',
      'Order Management Setup',
      'Payment Gateway Integration*',
      'Basic SEO Setup'
    ],
    button: 'Build Your Store',
    style: 'ecommerce'
  }
]

function Pricing() {
  return (
    <section className="pricing-section pricing-creative" id="pricing">
      <div className="container">

        <motion.div
          className="section-heading text-center pricing-creative-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="pricing-eyebrow">
            <Sparkles size={15} /> PRICING & PACKAGES
          </span>

          <h2>
            The Right Website.
            <br />
            <strong>The Right Investment.</strong>
          </h2>

          <p>
            Affordable website packages designed to help your business
            build trust, attract customers and grow online.
          </p>
        </motion.div>

        <div className="pricing-creative-grid">
          {plans.map((plan, index) => {
            const Icon = plan.icon

            return (
              <motion.div
                key={plan.name}
                className={`pricing-creative-card ${plan.style} ${
                  plan.popular ? 'pricing-featured' : ''
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.15
                }}
              >
                {plan.popular && (
                  <div className="pricing-popular-badge">
                    <Sparkles size={14} />
                    MOST POPULAR
                  </div>
                )}

                <div className="pricing-card-icon">
                  <Icon size={25} strokeWidth={1.8} />
                </div>

                <div className="pricing-plan-subtitle">
                  {plan.subtitle}
                </div>

                <h3>{plan.name}</h3>

                <p className="pricing-creative-description">
                  {plan.description}
                </p>

                <div className="pricing-creative-price">
                  <strong>{plan.price}</strong>
                </div>

                <div className="pricing-creative-period">
                  {plan.period}
                </div>

                <div className="pricing-creative-divider"></div>

                <div className="pricing-feature-heading">
                  WHAT'S INCLUDED
                </div>

                <ul className="pricing-creative-features">
                  {plan.features.map(feature => (
                    <li key={feature}>
                      <span className="pricing-check">
                        <Check size={14} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="pricing-creative-button"
                >
                  {plan.button}
                  <ArrowRight size={17} />
                </a>

                <div className="pricing-card-footer">
                  AI ORBIT SOLUTION
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          className="pricing-custom-note"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="pricing-custom-note-icon">
            <Sparkles size={21} />
          </div>

          <div className="pricing-custom-note-content">
            <h4>Need a custom website solution?</h4>
            <p>
              Every business is unique. Let's discuss your requirements
              and create a package that fits your goals and budget.
            </p>
          </div>

          <a href="#contact" className="pricing-custom-link">
            Get Custom Quote <ArrowRight size={17} />
          </a>
        </motion.div>

        <p className="pricing-creative-note">
          *Prices are indicative starting prices. Domain, hosting,
          paid plugins, payment gateway charges and third-party services
          may be charged separately. Final pricing depends on project
          requirements and scope.
        </p>

      </div>
    </section>
  )
}

export default Pricing
