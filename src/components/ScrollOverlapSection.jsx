import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import patternBg from '../assets/images/blue-bg-pattern.svg'

export default function ScrollOverlapSection() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const sectionRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return

      const element = sectionRef.current
      const rect = element.getBoundingClientRect()
      const elementTop = rect.top
      const elementBottom = rect.bottom
      const windowHeight = window.innerHeight

      // Calculate progress: 0 = section below viewport, 1 = section fully above viewport
      let progress = 0

      if (elementTop < windowHeight && elementBottom > 0) {
        // Element is in viewport
        progress = (windowHeight - elementTop) / (windowHeight + rect.height)
        progress = Math.max(0, Math.min(1, progress))
      } else if (elementTop < 0) {
        // Element has passed above viewport
        progress = 1
      }

      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Calculate transform for boxes (start closed, open on scroll)
  // 0 = closed (covering entire screen), 1 = open (moved to sides)
  const boxTransform = Math.min(1, scrollProgress * 1.5)
  
  // Content visibility fades in, but brightness stays full
  const contentOpacity = Math.min(1, scrollProgress * 2)
  const contentBrightness = 1

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen overflow-hidden flex items-center justify-center"
      style={{
        backgroundImage: `url(${patternBg})`,
        backgroundColor: 'rgba(10, 8, 56, 1)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
      }}
    >
      {/* Content Layer - Hidden at start, visible after scroll */}
      <div 
        className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none px-4"
        style={{
          opacity: contentOpacity,
          filter: `brightness(${contentBrightness})`,
          transition: 'all 0.4s ease-out',
        }}
      >
        <div className="text-center w-full max-w-7xl pointer-events-auto">
          {/* Heading - Smaller font, full width */}
          <h2 className="text-3xl md:text-6xl lg:text-5xl font-bold mb-4 leading-tight uppercase text-slate-100 tracking-wider">
            <span className="block mb-1">PERFORMANCE</span>
            <span className="">MARKETING</span>
            <span className="">THAT DELIVERS</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-blue-400">
              RESULTS
            </span>
          </h2>

          {/* Subtitle - Smaller font */}
          <p className="text-xs md:text-sm lg:text-base mb-6 max-w-4xl mx-auto leading-relaxed text-slate-300">
            It's not just about visibility—it's about results.<br className="hidden md:block" />
            Performance marketing drives measurable outcomes,<br className="hidden md:block" />
            ensuring every action contributes to your business growth.
          </p>

          {/* CTA Button */}
          <Link
            to="/contact"
            className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold text-sm hover:bg-blue-500 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            Get Started Now
          </Link>

          {/* Scroll Indicator */}
          {/* <div 
            className="mt-12 flex flex-col items-center gap-2"
            style={{
              opacity: 1 - scrollProgress,
              transition: 'opacity 0.3s ease-out',
            }}
          >
            <span className="text-gray-400 text-xs uppercase tracking-wider">Scroll Down</span>
            <div className="text-brand text-xl animate-bounce">↓</div>
          </div> */}
        </div>
      </div>

      {/* Left Box - Blue - Starts covering screen, moves left on scroll */}
      <div 
        className="absolute inset-y-0 left-0 z-30 w-1/2 bg-blue-600"
        style={{
          transform: `translateX(-${boxTransform * 100}%)`,
          transition: 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          pointerEvents: 'none',
        }}
      />

      {/* Right Box - Blue - Starts covering screen, moves right on scroll */}
      <div 
        className="absolute inset-y-0 right-0 z-30 w-1/2 bg-blue-600"
        style={{
          transform: `translateX(${boxTransform * 100}%)`,
          transition: 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          pointerEvents: 'none',
        }}
      />

      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div 
          className="absolute w-96 h-96 bg-brand/10 rounded-full blur-3xl animate-pulse"
          style={{ 
            top: '20%', 
            left: '10%',
            animationDuration: '8s'
          }}
        />
        <div 
          className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"
          style={{ 
            bottom: '20%', 
            right: '10%',
            animationDuration: '10s',
            animationDelay: '2s'
          }}
        />
      </div>
    </section>
  )
}
