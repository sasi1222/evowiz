import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function About() {
  const caseStudies = [
    {
      title: 'Interior Recipes',
      desc: 'Designing a website for elegant interior solutions.',
    },
    {
      title: 'Nuts For You',
      desc: 'Healthy living brand with strong social media.',
    },
    {
      title: 'FitTrip Bikes',
      desc: 'Planning a new brand identity for fitness.',
    },
  ]

  const timeline = [
    {
      year: 'Started in 2023',
      title: 'A Humble Beginning',
      desc: 'Our journey began with a simple project—designing a website for a local business. Honest assessment, no pitch. We started small but with big ambitions.',
    },
    {
      title: 'Upward Momentum',
      desc: 'From our success by having a simple project—designing a website for our first client. We expanded into advertising and brand development.',
    },
    {
      title: 'The Turning Point',
      desc: 'Brand Strategy and Development. Website Design, Website Development, Social Media Marketing, Content Creation and Conversion Rate Optimization transformed into a comprehensive digital agency.',
    },
  ]

  const coreValues = [
    {
      icon: '👥',
      title: 'Prioritizing People',
      desc: 'We focus on people. We prioritize the human experience, relationships and ensuring long-term success.',
    },
    {
      icon: '🎯',
      title: 'Honouring Transparency',
      desc: 'We maintain exceptional ethical communication and complete transparency in all relationships at every stage of the.',
    },
    {
      icon: '🚀',
      title: 'Designing for the Future',
      desc: 'We craft cutting-edge solutions that succeed in tomorrow\'s market, ensuring lasting competitive advantage.',
    },
  ]

  const stats = [
    { number: '25', label: 'Brand Identities Created' },
    { number: '45', label: 'Clients Served' },
    { number: '90+', label: 'Completed Projects' },
  ]

  const clients = [
    'PORTANZA', 'Core', 'EVAZION', 'CELLA', 'NextGen', 
    'KIA', 'Century', 'Minoritella', 'Radiant', 'Syrup'
  ]

  return (
    <div className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-black text-black leading-tight mb-4">
              Beyond Marketing-<br />We Fuel Brand<br />Transformations
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudies.map((study, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="aspect-video rounded-2xl bg-gradient-to-br from-gray-300 to-gray-400 overflow-hidden relative group cursor-pointer"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <p className="text-lg font-semibold">{study.title}</p>
                    <p className="text-sm opacity-90">{study.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="px-6 py-20 border-t border-gray-200">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-gray-500 text-sm font-semibold mb-12 border-b border-gray-300 pb-8"
          >
            {timeline[0].year}
          </motion.h2>

          <div className="space-y-12">
            {timeline.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="grid grid-cols-3 gap-8"
              >
                <div className="text-right">
                  <h3 className="font-bold text-black text-lg">{item.title}</h3>
                </div>
                <div className="flex justify-center">
                  <div className="w-px bg-gray-300"></div>
                </div>
                <div>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="px-6 py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-black text-center mb-12"
          >
            Our <span className="text-purple-600">Core Values</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreValues.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="p-8 bg-white border border-gray-300 rounded-2xl"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-black mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Evowiz */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <div className="w-64 h-64 rounded-full bg-gradient-to-br from-purple-600 to-yellow-400 flex items-center justify-center">
                <div className="w-60 h-60 rounded-full bg-white flex items-center justify-center text-center">
                  <div>
                    <p className="text-gray-600 text-sm">Your Digital</p>
                    <p className="text-2xl font-bold text-black">Transformation</p>
                    <p className="text-gray-600 text-sm">Experts</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-black text-black mb-6">
                We are <span className="text-purple-600">Evowiz</span>
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-black mb-2">Your Digital Transformation Experts</h3>
                  <p className="text-gray-600">We are a digital-first agency with 100+ staff experts helping businesses navigate the digital landscape.</p>
                </div>
                <div>
                  <h3 className="font-bold text-black mb-2">Crafting Compelling Brand Stories</h3>
                  <p className="text-gray-600">Your brand is our muse. We craft digital magic that makes your audience stop and listen.</p>
                </div>
                <div>
                  <h3 className="font-bold text-black mb-2">Building a Better Digital Future, Together</h3>
                  <p className="text-gray-600">We share a common vision of a better digital future. By collaborating closely, we create innovative solutions.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 py-16 bg-black">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <p className="text-5xl font-black text-white mb-2">{stat.number}</p>
                <p className="text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-black text-center mb-12"
          >
            Our <span className="text-purple-600">Clients</span>
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {clients.map((client, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                viewport={{ once: true }}
                className="flex items-center justify-center p-6 bg-gray-100 rounded-lg"
              >
                <p className="text-gray-400 font-semibold text-sm text-center">{client}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
