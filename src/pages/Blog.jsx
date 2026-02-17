import { motion } from 'framer-motion'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const blogPosts = [
    {
      id: 1,
      title: '10 Essential SEO Strategies for 2024',
      category: 'SEO',
      date: 'Feb 15, 2024',
      author: 'Sarah Johnson',
      excerpt: 'Learn the most important SEO tactics that will dominate search rankings this year. From AI-powered content to core web vitals optimization.',
      image: '🔍',
      readTime: '8 min read'
    },
    {
      id: 2,
      title: 'Conversion Rate Optimization: A Complete Guide',
      category: 'CRO',
      date: 'Feb 12, 2024',
      author: 'Michael Chen',
      excerpt: 'Master the science of converting visitors into customers. Discover proven techniques to increase your conversion rates by up to 300%.',
      image: '📈',
      readTime: '12 min read'
    },
    {
      id: 3,
      title: 'Social Media Trends Reshaping Digital Marketing',
      category: 'Social Media',
      date: 'Feb 10, 2024',
      author: 'Emily Rodriguez',
      excerpt: 'Stay ahead of the curve with the latest social media trends. From TikTok to LinkedIn, learn what\'s working in 2024.',
      image: '📱',
      readTime: '10 min read'
    },
    {
      id: 4,
      title: 'Building High-Converting Landing Pages',
      category: 'Web Design',
      date: 'Feb 8, 2024',
      author: 'David Kumar',
      excerpt: 'Discover the psychology behind high-converting landing pages. Learn design principles that will boost your sales today.',
      image: '🎨',
      readTime: '9 min read'
    },
    {
      id: 5,
      title: 'Email Marketing Automation Best Practices',
      category: 'Email Marketing',
      date: 'Feb 5, 2024',
      author: 'Sarah Johnson',
      excerpt: 'Unlock the power of email automation. Create personalized customer journeys that drive engagement and revenue.',
      image: '✉️',
      readTime: '11 min read'
    },
    {
      id: 6,
      title: 'Google Analytics 4: Complete Setup & Tracking Guide',
      category: 'Analytics',
      date: 'Feb 1, 2024',
      author: 'Michael Chen',
      excerpt: 'Master GA4 with our comprehensive setup guide. Track what matters and make data-driven decisions with confidence.',
      image: '📊',
      readTime: '13 min read'
    },
  ]

  const categories = ['all', ...new Set(blogPosts.map(post => post.category))]
  const filteredPosts = selectedCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory)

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
            Our <span className="gradient-text">Blog</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-300 max-w-2xl mx-auto"
          >
            Insights, strategies, and stories about digital marketing and technology
          </motion.p>
        </div>
      </section>

      {/* Filter */}
      <section className="section-padding bg-secondary/30">
        <div className="container-wide">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-brand text-white'
                    : 'bg-white/10 border border-white/20 text-white hover:border-brand'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, idx) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group rounded-2xl overflow-hidden bg-gradient-to-br from-white/5 to-white/10 border border-white/10 hover:border-brand/50 transition-all card-hover flex flex-col"
              >
                {/* Image */}
                <div className="h-48 bg-gradient-to-br from-brand/20 to-blue-600/20 flex items-center justify-center relative overflow-hidden">
                  <div className="text-6xl group-hover:scale-110 transition-transform">
                    {post.image}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-brand font-semibold">
                      {post.category}
                    </span>
                    <span className="text-xs text-gray-400">{post.readTime}</span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-gray-400 text-sm mb-4 flex-1">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div className="text-sm">
                      <p className="text-gray-400">By {post.author}</p>
                      <p className="text-gray-500 text-xs">{post.date}</p>
                    </div>
                    <button className="text-brand hover:text-red-400 transition-colors font-semibold">
                      →
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">
                No posts found in this category. Check back soon!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-padding bg-secondary/50">
        <div className="container-wide max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Subscribe to Our Newsletter
            </h2>
            <p className="text-gray-400 mb-8">
              Get the latest insights and strategies delivered to your inbox every week.
            </p>

            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-brand transition-colors"
                required
              />
              <button type="submit" className="btn-primary">
                Subscribe
              </button>
            </form>
            <p className="text-xs text-gray-500 mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </motion.div>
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
              Ready to Apply These Insights?
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Let's work together to implement winning strategies for your business.
            </p>
            <Link to="/contact" className="inline-block px-8 py-4 bg-white text-brand font-bold rounded-lg hover:bg-gray-100 transition-all">
              Get Professional Help →
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
