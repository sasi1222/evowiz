import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1 } }
}

export default function ScrollRevealSection() {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: false
  })

  return (
    <section 
      ref={ref}
      className="relative w-full py-24 md:py-32 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #00FF41 0%, #9945FF 100%)',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute w-96 h-96 rounded-full blur-3xl"
          animate={inView ? { x: [0, 50, 0], y: [0, 30, 0] } : {}}
          transition={{ duration: 8, repeat: Infinity }}
          style={{ top: '10%', left: '5%', backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
        ></motion.div>
        <motion.div
          className="absolute w-96 h-96 rounded-full blur-3xl"
          animate={inView ? { x: [0, -50, 0], y: [0, -30, 0] } : {}}
          transition={{ duration: 10, repeat: Infinity }}
          style={{ bottom: '10%', right: '5%', backgroundColor: 'rgba(0, 0, 0, 0.1)' }}
        ></motion.div>
      </div>

      {/* Content */}
      <div className="relative z-10 container-wide px-6 text-center max-w-4xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Main Heading */}
          <motion.h2
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-purple-900 mb-6 leading-tight uppercase"
          >
            Say Hello to Banking First
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-2xl text-purple-900 mb-8 max-w-3xl mx-auto leading-relaxed font-medium"
          >
            Crafts high-converting websites and delivers powerful digital marketing and SEO campaigns that transform visitors into customers.
          </motion.p>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-md md:text-lg text-purple-800 max-w-2xl mx-auto leading-relaxed mb-10 opacity-90"
          >
            From strategic web design to data-driven marketing, we're the partners you need to elevate your business and achieve sustainable growth.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            variants={itemVariants}
          >
            <button className="px-10 py-4 bg-purple-900 text-lime-400 rounded-full font-bold text-lg hover:bg-purple-800 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
              Get Started Today
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
