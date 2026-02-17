import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import patternBg from '../assets/images/pattern-scale-at-speed.svg'

export default function BlogsSection() {
  const blogs = [
    {
      id: 1,
      title: 'Digital Marketing Is What: Guide to Modern Strategies',
      category: 'Search Engine Optimization',
      date: '10 Dec 2025',
      image: '/src/assets/images/digital-marketing-is-what-guide-to-modern-strategies-2026.jpg',
      excerpt: 'Discover the fundamentals of digital marketing and how modern strategies can transform your business in 2026.',
      link: '/blog/digital-marketing-guide'
    },
    {
      id: 2,
      title: 'Advertising and Design Agency Guide: Your 2026 Roadmap',
      category: 'Brand Strategy',
      date: '09 Dec 2025',
      image: '/src/assets/images/advertising-and-design-agency-guide-your-2026-success-blueprint.jpg',
      excerpt: '2026, the advertising and design agency landscape is evolving faster than ever—are you ready to lead the change?',
      link: '/blog/advertising-design-agency-guide'
    },
    {
      id: 3,
      title: 'Ads Agency Guide: Your Essential Handbook for Success',
      category: 'PPC & GOOGLE ADS',
      date: '08 Dec 2025',
      image: '/src/assets/images/ads-agency-guide-your-essential-handbook-for-2026.jpg',
      excerpt: 'Navigate the complex world of advertising agencies with our comprehensive handbook for 2026.',
      link: '/blog/ads-agency-guide'
    }
  ]

  return (
    <section 
      className="relative w-full py-20 overflow-hidden"
      style={{
        backgroundColor: '#f6f2ea',
        backgroundImage: `url(${patternBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Container */}
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4 md:mb-0">
            Articles And Blogs
          </h2>
          <Link 
            to="/blogs"
            className="text-lg font-semibold text-black hover:text-purple-600 transition-colors duration-300"
          >
            Read our blogs →
          </Link>
        </motion.div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true, margin: '-100px' }}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <Link to={blog.link} className="block">
                {/* Image Container */}
                <motion.div 
                  className="relative w-full h-64 mb-6 rounded-2xl overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Blog Image */}
                  <img 
                    src={blog.image} 
                    alt={blog.title}
                    className="absolute inset-0 w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.nextElementSibling.style.display = 'flex'
                    }}
                  />
                  
                  {/* Fallback Placeholder */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900" style={{ display: 'none' }}>
                    <div className="absolute inset-0 flex items-center justify-center text-white text-6xl font-bold opacity-20">
                      {blog.category.includes('SEO') ? '?' : blog.category.includes('Brand') ? '💡' : '📈'}
                    </div>
                  </div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white font-semibold text-lg">Read Article →</span>
                  </div>
                </motion.div>

                {/* Content */}
                <div className="space-y-3">
                  {/* Category Tag */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.15 + 0.1 }}
                    viewport={{ once: true }}
                  >
                    <span className="inline-block px-4 py-1.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-full border border-gray-200">
                      {blog.category}
                    </span>
                  </motion.div>

                  {/* Title */}
                  <motion.h3
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.15 + 0.15 }}
                    viewport={{ once: true }}
                    className="text-xl md:text-2xl font-bold text-black group-hover:text-purple-600 transition-colors duration-300 line-clamp-2"
                  >
                    {blog.title}
                  </motion.h3>

                  {/* Date */}
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.15 + 0.2 }}
                    viewport={{ once: true }}
                    className="text-gray-500 text-sm"
                  >
                    {blog.date}
                  </motion.p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to="/blogs"
            className="inline-block px-10 py-4 bg-black text-white font-semibold text-base rounded-full hover:bg-gray-900 transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105"
          >
            View All Articles
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
