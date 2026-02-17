import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import bigThinkerPattern from '../assets/images/big-thinker-pattern.png'

export default function CoreServicesSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const [offsetY, setOffsetY] = useState(0)
  const sectionRef = useRef(null)

  const services = [
    {
      id: 1,
      title: 'Digital Marketing Services',
      description: 'Integrated strategies to enhance online presence and drive conversions.',
      image: '/src/assets/images/seo.svg',
      icon: '/src/assets/images/seo.svg',
    },
    {
      id: 2,
      title: 'Pay Per Click (PPC) Marketing',
      description: 'Targeted campaigns for instant traffic and maximum ROI.',
      image: '/src/assets/images/service-2.jpg',
       icon: '/src/assets/images/ppc.svg',
    },
    {
      id: 3,
      title: 'Social Media Marketing',
      description: 'Engagement-driven strategies to build brand loyalty online.',
      image: '/src/assets/images/service-3.jpg',
      icon: '/src/assets/images/smm.svg',
    },
    {
      id: 4,
      title: 'Social Media Advertising',
      description: 'Compelling ads that reach specific audiences and generate leads.',
      image: '/src/assets/images/service-4.jpg',
      icon: '/src/assets/images/sma.svg',
    },
    {
      id: 5,
      title: 'SEO Services',
      description: 'Optimize your website for search engines and drive organic traffic.',
      image: '/src/assets/images/service-5.jpg',
      icon: '/src/assets/images/seo.svg',
    },
    {
      id: 6,
      title: 'Content Marketing',
      description: 'Create engaging content that resonates with your target audience.',
      image: '/src/assets/images/service-6.jpg',
      icon: '/src/assets/images/content-marketing.svg',
    },
    {
      id: 7,
      title: 'Email Marketing',
      description: 'Build relationships and drive conversions through email campaigns.',
      image: '/src/assets/images/service-7.jpg',
      icon: '/src/assets/images/web-design.svg',
    },
  ]

  const cardsPerView = 4
  const totalSlides = Math.ceil(services.length / cardsPerView)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      const scrolled = window.scrollY - (rect.top + window.scrollY)
      setOffsetY(scrolled * 0.3) // Parallax effect
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Auto-scroll interval
  useEffect(() => {
    const autoScrollInterval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides)
      setDirection(1)
    }, 5000) // Auto-scroll every 5 seconds

    return () => clearInterval(autoScrollInterval)
  }, [totalSlides])

  const nextSlide = () => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % totalSlides)
  }

  const prevSlide = () => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  const goToSlide = (index) => {
    setDirection(index > currentIndex ? 1 : -1)
    setCurrentIndex(index)
  }

  const getCurrentCards = () => {
    const start = currentIndex * cardsPerView
    return services.slice(start, start + cardsPerView)
  }

  return (
    <section 
      ref={sectionRef}
      className="relative w-full py-20 overflow-hidden"
      style={{
        backgroundColor: '#5f0229',
      }}
    >
      {/* Parallax Background Pattern */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${bigThinkerPattern})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.15,
          transform: `translateY(${offsetY}px)`,
          transition: 'transform 0.1s ease-out',
        }}
      />

      {/* Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Our <span className="text-purple-400"> Core Services</span>
          </h2>
        </motion.div>

        {/* Slider Container */}
        <div className="relative overflow-hidden mb-12">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 1000 : -1000 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -1000 : 1000 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {getCurrentCards().map((service, index) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.12 }}
                  viewport={{ once: false, margin: '-100px' }}
                  whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(168, 85, 247, 0.3)' }}
                  className="group relative bg-white rounded-3xl p-6 hover:shadow-2xl transition-all duration-300 cursor-pointer"
                >
                  {/* Image Container */}
                  <motion.div 
                    className="relative w-full mb-6 rounded-2xl overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Placeholder with Icon */}
                    <div className="">
                     <img src={`${service.icon}`} style={{width: "100%"}}/> 
                    </div>
                    
                    {/* Hover Overlay */}
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-t from-purple-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    />
                  </motion.div>

                  {/* Content */}
                  <div className="space-y-4">
                    <motion.h3 
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.12 + 0.1 }}
                      viewport={{ once: false }}
                      className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors duration-300 min-h-[56px]"
                    >
                      {service.title}
                    </motion.h3>
                    
                    <motion.p 
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.12 + 0.15 }}
                      viewport={{ once: false }}
                      className="text-gray-600 text-sm leading-relaxed min-h-[60px]"
                    >
                      {service.description}
                    </motion.p>

                    {/* Read More Button */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.12 + 0.2 }}
                      viewport={{ once: false }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <Link
                        to="/services"
                        className="inline-block w-full px-6 py-3 border-2 border-gray-900 text-gray-900 font-semibold text-center rounded-full hover:bg-gray-900 hover:text-white transition-all duration-300"
                      >
                        Read More
                      </Link>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-center items-center gap-4">
          {/* Dots Indicator */}
          <div className="flex gap-2">
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? 'bg-white w-8' : 'bg-white/40 w-2'
                }`}
              />
            ))}
          </div>

          {/* Arrow Buttons */}
          <div className="flex gap-2 ml-4">
            <button 
              onClick={prevSlide}
              className="w-10 h-10 rounded-full border-2 border-white text-white flex items-center justify-center hover:bg-white hover:text-[#5f0229] transition-all duration-300"
            >
              ←
            </button>
            <button 
              onClick={nextSlide}
              className="w-10 h-10 rounded-full border-2 border-white text-white flex items-center justify-center hover:bg-white hover:text-[#5f0229] transition-all duration-300"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
