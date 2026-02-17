import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import MegaDropdown from './MegaDropdown'
import Logo from './Logo'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Services', href: '#', isDropdown: true },
    { label: 'Case Studies', href: '/case-studies' },
    { label: 'Blog', href: '/blog' },
  ]

  const ctaButtons = [
    { label: 'Let\'s Talk', href: '/contact', variant: 'primary' },
    { label: 'Start a Project', href: '/contact', variant: 'secondary' },
  ]

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-white'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container-wide px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-5">
          {navItems.map((item, idx) => (
            <div key={idx} className={item.isDropdown ? 'mega-dropdown-container' : 'relative group'}>
              {item.isDropdown ? (
                <div
                  onMouseEnter={() => setActiveDropdown('services')}
                  onMouseLeave={() => setActiveDropdown(null)}
                  className="relative"
                >
                  <button className="text-black hover:text-brand transition-colors duration-300 font-medium flex items-center gap-1 text-sm group">
                    {item.label}
                    <svg className="w-3 h-3 group-hover:text-brand transition-colors" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                  <AnimatePresence>
                    {activeDropdown === 'services' && <MegaDropdown />}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  to={item.href}
                  className="text-black hover:text-brand transition-colors duration-300 font-medium text-sm"
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          {ctaButtons.map((btn, idx) => (
            <Link
              key={idx}
              to={btn.href}
              className={`header-btn-compact ${btn.variant}`}
            >
              {btn.label}
              {btn.variant === 'secondary' && <span className="ml-1">→</span>}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden flex flex-col gap-1.5"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className={`w-6 h-0.5 bg-black transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-black transition-all ${isOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-black transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="lg:hidden bg-secondary/95 backdrop-blur-md border-t border-white/10"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="container-wide px-6 py-6 flex flex-col gap-4">
              {navItems.map((item, idx) => (
                <div key={idx}>
                  {item.isDropdown ? (
                    <button
                      className="text-white hover:text-brand transition-colors w-full text-left font-medium"
                      onClick={() => setActiveDropdown(activeDropdown === 'services' ? null : 'services')}
                    >
                      {item.label}
                    </button>
                  ) : item.cta ? (
                    <Link
                      to={item.href}
                      className="btn-primary block text-center"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <Link
                      to={item.href}
                      className="text-white hover:text-brand transition-colors font-medium block"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                  {item.isDropdown && activeDropdown === 'services' && (
                    <div className="mt-4 ml-4 space-y-3">
                      <a href="#" className="block text-sm text-gray-300 hover:text-brand">Digital Marketing</a>
                      <a href="#" className="block text-sm text-gray-300 hover:text-brand">Website Development</a>
                      <a href="#" className="block text-sm text-gray-300 hover:text-brand">SEO Optimization</a>
                      <a href="#" className="block text-sm text-gray-300 hover:text-brand">E-commerce Solutions</a>
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
