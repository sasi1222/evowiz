import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function DigitalMarketing() {
  const [expandedService, setExpandedService] = useState(null)
  const [expandedReason, setExpandedReason] = useState(null)
  const [expandedFaq, setExpandedFaq] = useState(null)

  const brandingWork = [
    {
      title: 'Brand Identity Design',
      desc: 'Creating cohesive visual identities that resonate with your target audience',
      image: '🎨'
    },
    {
      title: 'Logo & Graphics',
      desc: 'Custom logos and graphics that make your brand instantly recognizable',
      image: '✨'
    },
    {
      title: 'Marketing Collateral',
      desc: 'Professional materials that effectively communicate your brand message',
      image: '📱'
    }
  ]

  const services = [
    {
      title: 'Search Engine Optimization (SEO)',
      desc: 'Boost your visibility on search engines with our comprehensive SEO strategies. We optimize on-page elements, build quality backlinks, and improve technical SEO to drive organic traffic.'
    },
    {
      title: 'Lead Gen',
      desc: 'Generate high-quality leads through targeted campaigns, landing page optimization, and conversion-focused strategies that turn visitors into customers.'
    },
    {
      title: 'Technical SEO',
      desc: 'Improve your website\'s technical foundation with site speed optimization, mobile responsiveness, schema markup, and crawlability enhancements.'
    },
    {
      title: 'Link Building',
      desc: 'Build authoritative backlinks from high-quality sources to increase domain authority and improve search rankings through ethical link building strategies.'
    },
    {
      title: 'Social Media Marketing',
      desc: 'Engage your audience across all major social platforms with content strategies, community management, and paid social campaigns that drive results.'
    },
    {
      title: 'Google Ads (PPC)',
      desc: 'Maximize ROI with targeted Google Ads campaigns. We handle keyword research, ad creation, bid management, and continuous optimization for best results.'
    },
    {
      title: 'Social Media Advertising',
      desc: 'Reach your ideal customers with precision-targeted ads on Facebook, Instagram, LinkedIn, and other platforms. Drive conversions with compelling ad creative.'
    },
    {
      title: 'Web Design/ Development',
      desc: 'Create stunning, high-performing websites that convert visitors into customers. Our designs are responsive, user-friendly, and optimized for conversions.'
    }
  ]

  const reasons = [
    {
      title: 'Unlimited Online Scalability',
      desc: 'Digital marketing allows your business to scale infinitely online. Reach global audiences, expand market presence, and grow revenue without traditional limitations.'
    },
    {
      title: 'Significant Return on Investment',
      desc: 'Digital marketing delivers measurable ROI through data-driven strategies. Track every dollar spent and optimize campaigns for maximum profitability and business growth.'
    },
    {
      title: 'Cost-Effectiveness',
      desc: 'More affordable than traditional marketing, digital channels offer better targeting and tracking. Get more value from your marketing budget with precise audience reach.'
    },
    {
      title: 'Measurable Results',
      desc: 'Track every metric that matters. From impressions to conversions, digital marketing provides real-time analytics and insights for informed decision-making.'
    },
    {
      title: 'Building Customer Relationships',
      desc: 'Engage directly with customers through social media, email, and content. Build lasting relationships, foster loyalty, and create brand advocates.'
    },
    {
      title: 'Exploit Growth',
      desc: 'Identify and capitalize on growth opportunities quickly. Digital marketing enables rapid testing, iteration, and scaling of successful strategies.'
    }
  ]

  const whyTrustUs = [
    {
      title: 'Innovative Strategy Development',
      desc: 'We craft cutting-edge digital marketing strategies tailored to your unique business goals and target audience.'
    },
    {
      title: 'Personalized Digital Marketing Services',
      desc: 'Every business is different. We create customized solutions that align with your specific needs and objectives.'
    },
    {
      title: 'Strategic Marketing Planning',
      desc: 'Data-driven planning ensures your marketing efforts are focused, efficient, and deliver maximum ROI.'
    },
    {
      title: 'Team of Experts',
      desc: 'Our experienced team brings diverse expertise in SEO, PPC, social media, content marketing, and web development.'
    }
  ]

  const testimonials = [
    {
      name: 'Sarah Johnson',
      company: 'TechStart Inc',
      rating: 5,
      text: 'Outstanding results! Our organic traffic increased by 320% within 6 months. The team is professional, responsive, and truly understands digital marketing.',
      designation: 'CEO'
    },
    {
      name: 'Michael Chen',
      company: 'EcomHub',
      rating: 5,
      text: 'The ROI we\'ve seen from our Google Ads campaigns has been phenomenal. Highly recommend their PPC management services.',
      designation: 'Marketing Director'
    },
    {
      name: 'Emily Rodriguez',
      company: 'Local Services Co',
      rating: 5,
      text: 'Professional, knowledgeable, and results-driven. Our leads have tripled since working with them. Best investment we\'ve made!',
      designation: 'Owner'
    }
  ]

  const faqs = [
    {
      q: 'What digital marketing services do you offer?',
      a: 'We offer comprehensive digital marketing services including SEO, PPC advertising, social media marketing, content marketing, email marketing, web design and development, and conversion rate optimization.'
    },
    {
      q: 'How long does it take to see results?',
      a: 'Results vary by service. PPC campaigns can show results within days, while SEO typically takes 3-6 months for significant organic growth. We provide regular reports to track progress.'
    },
    {
      q: 'What industries do you work with?',
      a: 'We work with businesses across all industries including e-commerce, SaaS, healthcare, finance, real estate, professional services, and more. Our strategies are customized for each industry.'
    },
    {
      q: 'How do you measure success?',
      a: 'We track KPIs specific to your goals including traffic, leads, conversions, ROI, engagement rates, and revenue growth. You\'ll receive detailed monthly reports showing performance metrics.'
    },
    {
      q: 'What makes your agency different?',
      a: 'We combine data-driven strategies with creative excellence. Our transparent approach, dedicated account management, and proven track record of delivering measurable results set us apart.'
    }
  ]

  return (
    <div className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 bg-gradient-to-br from-purple-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-6xl font-black leading-tight mb-6">
                <span className="text-orange-500">Digital Marketing</span><br />
                <span className="text-black">Agency</span><br />
                <span className="text-black">Strategies for Growth<br />in 2025</span>
              </h1>

              <div className="flex gap-8 mb-6">
                <div>
                  <p className="text-4xl font-black text-black">400+</p>
                  <p className="text-gray-600 text-sm">Happy Clients</p>
                </div>
                <div>
                  <p className="text-4xl font-black text-black">50+</p>
                  <p className="text-gray-600 text-sm">Team Members</p>
                </div>
              </div>

              <div className="flex gap-1 mb-8">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-2xl">★</span>
                ))}
                <span className="text-gray-300 text-2xl">★</span>
                {[...Array(3)].map((_, i) => (
                  <span key={i} className="text-black text-2xl">★</span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-video rounded-3xl overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300">
                <div className="w-full h-full flex items-center justify-center text-6xl">
                  👥
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How Digital Marketing Services Section */}
      <section className="px-6 py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-4"
          >
            How <span className="text-orange-500">Digital Marketing Services</span> Drive Business Growth?
          </motion.h2>
          <p className="text-gray-600 text-center max-w-4xl mx-auto leading-relaxed">
            Digital marketing transforms how businesses connect with their audience. Through strategic SEO, targeted advertising, engaging social media campaigns, and compelling content, we help businesses increase visibility, generate quality leads, and drive sustainable growth. Our data-driven approach ensures every marketing dollar delivers maximum ROI while building long-term brand equity.
          </p>
        </div>
      </section>

      {/* Branding Work Section */}
      <section className="px-6 py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-12"
          >
            Some of our <span className="text-orange-500">Branding Work</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {brandingWork.map((work, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg"
              >
                <div className="aspect-video bg-gradient-to-br from-purple-100 to-orange-100 flex items-center justify-center text-6xl">
                  {work.image}
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg mb-2">{work.title}</h3>
                  <p className="text-gray-600 text-sm">{work.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/case-studies" className="inline-block px-6 py-3 border-2 border-black text-black font-semibold rounded-lg hover:bg-black hover:text-white transition-all">
              View All
            </Link>
          </div>
        </div>
      </section>

      {/* Leading the Digital Charge Section */}
      <section className="px-6 py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white text-center mb-12"
          >
            Leading the Digital Charge <span className="text-orange-500">Worldwide</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/10 border border-orange-500 rounded-xl p-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded flex items-center justify-center text-2xl">
                  ⭐
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-2">Clutch</h3>
                  <p className="text-gray-300 text-sm">Top-rated digital marketing agency with 5-star reviews from satisfied clients worldwide.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white/10 border border-purple-500 rounded-xl p-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-500 rounded flex items-center justify-center text-2xl">
                  🏆
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-2">Designrush</h3>
                  <p className="text-gray-300 text-sm">Recognized as a leading digital marketing and design agency for exceptional results.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Digital Marketing Solutions Section */}
      <section className="px-6 py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Ecompapi's <span className="text-purple-600">Digital Marketing Solutions</span>
          </motion.h2>
          <p className="text-gray-600 mb-12">
            Choose The Best Digital Marketing Program
          </p>

          <div className="space-y-4">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="border border-gray-300 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setExpandedService(expandedService === idx ? null : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-left">{service.title}</span>
                  <span className="text-2xl">{expandedService === idx ? '−' : '+'}</span>
                </button>
                {expandedService === idx && (
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-300">
                    <p className="text-gray-700">{service.desc}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Eco-logical Section */}
      <section className="px-6 py-20 bg-purple-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="text-purple-600">Eco</span>-logical
              </h2>
              <h3 className="text-2xl font-bold mb-6">
                Need to Integrate Marketing Services?
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our integrated marketing approach combines multiple channels and strategies to create a cohesive, powerful marketing ecosystem. From SEO to social media, PPC to content marketing, we ensure all your marketing efforts work together seamlessly for maximum impact.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {['📊', '🎯', '📱', '💡', '🚀', '⚡'].map((icon, i) => (
                <div key={i} className="bg-white rounded-xl p-8 text-center shadow-lg">
                  <span className="text-5xl">{icon}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Top Reasons Section */}
      <section className="px-6 py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-12"
          >
            Top Reasons Why Your Business Needs <span className="text-orange-500">Digital Marketing</span> for Growth
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reasons.map((reason, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white border border-gray-300 rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <h3 className="font-bold text-lg mb-3">{reason.title}</h3>
                <p className="text-gray-600 text-sm">{reason.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Mockup Section */}
      <section className="px-6 py-20 bg-purple-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-white rounded-3xl shadow-2xl p-8 aspect-[9/16] max-w-sm mx-auto">
                <div className="text-center text-6xl mt-20">📱</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Mobile-First <span className="text-purple-600">Marketing</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                With over 60% of web traffic coming from mobile devices, your marketing must be mobile-optimized. We create responsive campaigns, mobile-friendly websites, and app-based marketing strategies that engage users wherever they are.
              </p>
              <div className="space-y-3">
                {['Responsive Design', 'Mobile SEO', 'App Marketing', 'SMS Campaigns'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-purple-600 text-xl">✓</span>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Trust Us Section */}
      <section className="px-6 py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-12"
          >
            Why <span className="text-orange-500">Leading Entrepreneurs</span> Trust <span className="text-purple-600">ecompapi</span> for Exceptional Digital Marketing
          </motion.h2>

          <div className="space-y-4">
            {whyTrustUs.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="border border-gray-300 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setExpandedReason(expandedReason === idx ? null : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-left">{item.title}</span>
                  <span className="text-2xl">{expandedReason === idx ? '−' : '+'}</span>
                </button>
                {expandedReason === idx && (
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-300">
                    <p className="text-gray-700">{item.desc}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="px-6 py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-12"
          >
            <span className="text-purple-600">Real Reviews</span> from <span className="text-orange-500">Real Clients</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <div className="border-t pt-4">
                  <p className="font-bold text-black">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.designation}</p>
                  <p className="text-sm text-gray-500">{testimonial.company}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Collaborating with companies committed to <span className="text-purple-400">making a<br />real difference</span> in people's lives
            </h2>
            <Link
              to="/contact"
              className="inline-block mt-8 px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-gray-100 transition-all"
            >
              LET'S GET STARTED
            </Link>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-6 py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            <span className="text-orange-500">Digital Marketing</span><br />
            Frequently Asked <span className="text-purple-600">Questions</span>
          </motion.h2>
          <p className="text-gray-600 mb-12">Got Questions?</p>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="border border-gray-300 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-left">{faq.q}</span>
                  <span className="text-2xl">{expandedFaq === idx ? '−' : '+'}</span>
                </button>
                {expandedFaq === idx && (
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-300">
                    <p className="text-gray-700">{faq.a}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
