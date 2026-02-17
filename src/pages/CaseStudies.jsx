import { motion } from 'framer-motion'
import { useState } from 'react'

export default function CaseStudies() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filters = [
    'All',
    'Digital Marketing Services',
    'Pay Per Click/PPC Marketing',
    'Social Media Marketing',
    'Social Media Advertising',
    'Content Marketing',
    'Search Engine Optimization/SEO',
    'Web Design',
    'Web Development',
    'Brand Identity',
    'Strategic Consultancy',
    'App Development',
    'Custom Software'
  ]

  const caseStudies = [
    {
      id: 1,
      name: 'Rigged & Ready',
      tags: ['Content Marketing', 'Pay Per Click/PPC Marketing'],
      stats: [
        { value: '143%', label: 'Increase in Total Sales' },
        { value: '7659%', label: 'ROAS Improvement in 6 Months' },
        { value: '88+', label: 'Keywords Ranked in Top 3 Months' }
      ],
      bgColor: 'from-teal-600 to-teal-700'
    },
    {
      id: 2,
      name: 'Ethos Migration Lawyers',
      tags: ['SEO', 'Pay Per Click/PPC Marketing'],
      stats: [
        { value: '123%', label: 'Increase in Avg Page Keywords Ranking' },
        { value: '50,000', label: 'Impression In Google Ad Overview' },
        { value: '51%', label: 'Increase In Leads' }
      ],
      bgColor: 'from-yellow-600 to-orange-500'
    },
    {
      id: 3,
      name: 'Instantemp',
      tags: ['Strategic Consultancy', 'Brand Identity'],
      stats: [
        { value: '1.2s', label: 'Blazing Fast Load Time' },
        { value: '10+', label: 'Integration Stands Features Delivered' },
        { value: '100%', label: 'Cross Platform Compatibility' }
      ],
      bgColor: 'from-green-600 to-green-700'
    },
    {
      id: 4,
      name: 'D2V Immigration',
      tags: ['SEO', 'Pay Per Click/PPC Marketing'],
      stats: [
        { value: '700+', label: 'High Quality Leads Generated' },
        { value: '57%', label: 'Reduction in Cost Per Lead' },
        { value: '220K', label: 'Page Engagements' }
      ],
      bgColor: 'from-blue-900 to-purple-900'
    },
    {
      id: 5,
      name: 'Beekay Associates',
      tags: ['Lead Qualified', 'Web Design'],
      stats: [
        { value: '41%', label: 'Reduced Bounce Rate' },
        { value: '3x', label: 'Growth Page Views' },
        { value: '75%', label: 'Reduced Load Speed' }
      ],
      bgColor: 'from-gray-800 to-black'
    },
    {
      id: 6,
      name: 'Radiant Industry',
      tags: ['Web Design', 'SEO Optimization'],
      stats: [
        { value: '25+', label: 'SEO Pages Created' },
        { value: '70+', label: 'Increase in Organic Traffic Within 90 Days' },
        { value: '35%', label: 'Increase In Leads Conversion Rate' }
      ],
      bgColor: 'from-gray-700 to-gray-900'
    },
    {
      id: 7,
      name: 'FitTrip',
      tags: ['Web Design Development', 'Speed/Load Checkout'],
      stats: [
        { value: '66%', label: 'Improvement on Delivery Time' },
        { value: '218%', label: 'Increase In Online Orders' },
        { value: '1100%', label: 'Increase In Organic Traffic' }
      ],
      bgColor: 'from-gray-800 to-gray-900'
    },
    {
      id: 8,
      name: 'NoshSpice',
      tags: ['Web Design', 'SEO Content Writing Services'],
      stats: [
        { value: '20', label: 'Keywords Ranked In Top 10' },
        { value: '150%', label: 'Increase In Online Orders' },
        { value: '2.8 sec', label: 'Page Load Time' }
      ],
      bgColor: 'from-orange-500 to-orange-600'
    },
    {
      id: 9,
      name: 'Semeion Consulting',
      tags: ['Digital Marketing Services', 'SEO Application'],
      stats: [
        { value: '15+', label: 'SEO Pages Created' },
        { value: '95%', label: 'Increase In Organic Monthly Traffic' },
        { value: 'Top 10', label: 'Keywords Ranked Page 1' }
      ],
      bgColor: 'from-red-600 to-red-700'
    },
    {
      id: 10,
      name: 'Delibom',
      tags: ['Social Media Marketing', 'Branding'],
      stats: [
        { value: '1.3M', label: 'Impressions' },
        { value: '280K', label: 'Page Engagements' },
        { value: '16K', label: 'Loyalty Members' }
      ],
      bgColor: 'from-orange-400 to-yellow-500'
    }
  ]

  const filteredStudies = activeFilter === 'All' 
    ? caseStudies 
    : caseStudies.filter(study => study.tags.some(tag => tag.includes(activeFilter)))

  return (
    <div className="overflow-hidden bg-gray-900">
      {/* Hero Section */}
      <section className="bg-gray-800 pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-gray-300 mb-4"
          >
            Read About Our Clients
          </motion.h1>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="bg-white rounded-t-3xl px-6 py-16">
        <div className="max-w-7xl mx-auto">
          {/* Title */}
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-4xl font-bold mb-8"
          >
            <span className="text-purple-600">Case </span>
            <span className="text-orange-500">Studies</span>
          </motion.h2>

          {/* Filter Tags */}
          <div className="flex flex-wrap gap-3 mb-12">
            {filters.map((filter, idx) => (
              <button
                key={idx}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === filter
                    ? 'bg-black text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Case Studies Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredStudies.map((study, idx) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
              >
                {/* Image Placeholder */}
                <div className={`h-64 bg-gradient-to-br ${study.bgColor} relative`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 w-4/5 h-3/5 flex items-center justify-center">
                      <p className="text-white text-2xl font-bold text-center">{study.name}</p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {study.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full border border-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                    <button className="px-2 py-1 bg-gray-100 text-gray-500 text-xs rounded-full border border-gray-300 hover:bg-gray-200">
                      + {study.tags.length}
                    </button>
                  </div>

                  {/* Project Name */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">{study.name}</h3>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    {study.stats.map((stat, i) => (
                      <div key={i} className="text-center">
                        <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                        <p className="text-xs text-gray-600 leading-tight">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
