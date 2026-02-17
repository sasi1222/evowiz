import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Services() {
  const serviceCategories = [
    {
      category: 'Digital Marketing',
      icon: '📱',
      services: [
        {
          title: 'SEO Optimization',
          desc: 'Improve your search rankings with proven SEO strategies, technical optimization, and content excellence.',
          features: ['Keyword Research', 'On-page SEO', 'Link Building', 'Technical SEO']
        },
        {
          title: 'Google & Meta Ads',
          desc: 'Targeted advertising campaigns across Google and Meta platforms with optimized budgets.',
          features: ['Campaign Setup', 'Audience Targeting', 'Bid Optimization', 'Performance Tracking']
        },
        {
          title: 'Social Media Marketing',
          desc: 'Engage your audience and build community through strategic content and community management.',
          features: ['Content Creation', 'Community Management', 'Engagement Strategy', 'Growth Hacks']
        },
        {
          title: 'Email Marketing',
          desc: 'Build relationships with customers through strategic email campaigns and automation.',
          features: ['List Building', 'Automation', 'Segmentation', 'Personalization']
        },
      ]
    },
    {
      category: 'Technology',
      icon: '💻',
      services: [
        {
          title: 'Website Development',
          desc: 'Custom-built, fast, and modern websites that deliver exceptional user experiences.',
          features: ['Responsive Design', 'Performance Optimization', 'SEO-Ready', 'Mobile-First']
        },
        {
          title: 'E-commerce Solutions',
          desc: 'Complete online store setup with payment integration, inventory management, and scaling.',
          features: ['Store Setup', 'Product Management', 'Payment Gateway', 'Inventory System']
        },
        {
          title: 'Conversion Rate Optimization',
          desc: 'Increase conversions through A/B testing, user behavior analysis, and strategic improvements.',
          features: ['A/B Testing', 'Heatmaps', 'User Testing', 'Optimization']
        },
        {
          title: 'Analytics & Tracking',
          desc: 'Comprehensive analytics setup and reporting for data-driven decision making.',
          features: ['GA4 Setup', 'Custom Events', 'Reports', 'Data Analysis']
        },
      ]
    }
  ]

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="section-padding pt-32">
        <div className="container-wide text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-white mb-6"
          >
            Our <span className="gradient-text">Services</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-300 max-w-2xl mx-auto"
          >
            Comprehensive digital solutions designed to grow your business
          </motion.p>
        </div>
      </section>

      {/* Services */}
      {serviceCategories.map((category, catIdx) => (
        <section
          key={catIdx}
          className={`section-padding ${catIdx % 2 === 1 ? 'bg-secondary/30' : ''}`}
        >
          <div className="container-wide">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="text-5xl mb-4">{category.icon}</div>
              <h2 className="text-4xl font-bold text-white">
                {category.category}
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {category.services.map((service, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 hover:border-brand/50 transition-all card-hover"
                >
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 mb-6">{service.desc}</p>
                  <div className="space-y-2">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-400">
                        <span className="text-brand">✓</span>
                        {feature}
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Process */}
      <section className="section-padding">
        <div className="container-wide">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white text-center mb-16"
          >
            Our <span className="gradient-text">Process</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { step: '01', title: 'Discovery', desc: 'Understand your goals and challenges' },
              { step: '02', title: 'Strategy', desc: 'Develop comprehensive digital strategy' },
              { step: '03', title: 'Execution', desc: 'Implement with precision and care' },
              { step: '04', title: 'Optimization', desc: 'Continuously improve and scale' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center h-full flex flex-col justify-center">
                  <div className="text-4xl font-bold gradient-text mb-2">{item.step}</div>
                  <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
                {idx < 3 && (
                  <div className="hidden md:flex justify-center mt-4">
                    <div className="text-brand text-2xl">→</div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-brand to-red-600">
        <div className="container-wide text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Let's discuss how our services can transform your business.
            </p>
            <Link to="/contact" className="inline-block px-8 py-4 bg-white text-brand font-bold rounded-lg hover:bg-gray-100 transition-all">
              Schedule Consultation →
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
