import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import patternBg from '../assets/images/pattern-scale-at-speed.svg'

export default function BlogsSectionDark() {
  const [offsetY, setOffsetY] = useState(0)
  const [activeStep, setActiveStep] = useState(0)
  const sectionRef = useRef(null)

  const steps = [
    {
      id: 1,
      title: '15-minute fit check',
      description:
        'A senior strategist evaluates whether Revenue Marketing is right for your business. Honest assessment, no pitch.',
    },
    {
      id: 2,
      title: 'Custom growth audit',
      description:
        'Your market, competitors, and opportunity map. Built from your actual data. Yours to keep regardless.',
    },
    {
      id: 3,
      title: 'Projected ROI model',
      description:
        "What success looks like in pipeline dollars, not impressions. We show you the math before you commit.",
    },
  ]

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      const scrolled = window.scrollY - (rect.top + window.scrollY)
      setOffsetY(scrolled * 0.2)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const intervalId = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length)
    }, 1000)

    return () => clearInterval(intervalId)
  }, [steps.length])

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 overflow-hidden bg-black"
    >
      {/* Parallax Background Pattern */}
      <div
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: `url(${patternBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          transform: `translateY(${offsetY}px)`,
          transition: 'transform 0.1s ease-out',
        }}
      />

      {/* Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8">
        <div className="bg-white rounded-3xl shadow-2xl px-6 md:px-12 py-12 md:py-16">
          {/* Top Link */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: '-100px' }}
            className="flex items-center justify-center text-orange-500 text-sm font-semibold uppercase tracking-wide mb-6"
          >
            <span className="mr-2">↪</span> How It Works
          </motion.div>

          {/* Headings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-5xl font-medium text-gray-700">
              Zero Risk. Absolute Clarity.
            </h2>
            <h3 className="text-4xl md:text-6xl font-bold text-gray-900 mt-2">
              Before You Spend a Rupee.
            </h3>
            <p className="mt-6 text-gray-500 max-w-3xl mx-auto leading-relaxed">
              We don't lock you into annual contracts. We don't charge setup fees. And we don't take clients we can't help —
              that's why we declined 60% of inquiries last year.
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-center text-gray-700 font-semibold mt-10"
          >
            Here's what you get before investing a rupee:
          </motion.p>

          {/* Steps */}
          <div className="relative mt-10">
            <div className="absolute left-6 right-6 top-6 h-px bg-orange-300" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {steps.map((step, index) => {
                const isActive = index === activeStep
                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true, margin: '-100px' }}
                    className="text-center"
                  >
                    <div
                      className={`mx-auto mb-6 w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                        isActive ? 'border-orange-500 text-orange-500' : 'border-gray-300 text-gray-400'
                      } bg-white`}
                    >
                      {step.id}
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      {step.title}
                    </h4>
                    <p className="text-gray-500 leading-relaxed max-w-xs mx-auto">
                      {step.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-gray-200">
            <p className="text-center text-gray-500 max-w-3xl mx-auto">
              If we can't show a clear path to 3x+ ROI, we'll say so. We'd rather lose a deal than damage the
              reputation we've spent 12 years building.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
