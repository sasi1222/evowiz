import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const videos = [
  {
    id: 1,
    title: 'Digital Marketing Campaign',
    description: 'Showcase of our latest digital marketing strategies',
    thumbnail: 'https://via.placeholder.com/600x400?text=Video+1',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    duration: '3:45',
  },
  {
    id: 2,
    title: 'Web Development Showcase',
    description: 'Modern web development projects and technologies',
    thumbnail: 'https://via.placeholder.com/600x400?text=Video+2',
    videoUrl: 'https://www.youtube.com/embed/jNQXAC9IVRw',
    duration: '5:20',
  },
  {
    id: 3,
    title: 'Brand Strategy Session',
    description: 'How we develop powerful brand strategies',
    thumbnail: 'https://via.placeholder.com/600x400?text=Video+3',
    videoUrl: 'https://www.youtube.com/embed/9bZkp7q19f0',
    duration: '4:15',
  },
  {
    id: 4,
    title: 'Client Success Stories',
    description: 'Real results from our satisfied clients',
    thumbnail: 'https://via.placeholder.com/600x400?text=Video+4',
    videoUrl: 'https://www.youtube.com/embed/OPf0YbXqDm0',
    duration: '6:30',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
}

export default function VideoSlider() {
  const [current, setCurrent] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  useEffect(() => {
    if (!autoPlay) return

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % videos.length)
    }, 6000)

    return () => clearInterval(timer)
  }, [autoPlay])

  const next = () => {
    setCurrent((prev) => (prev + 1) % videos.length)
    setAutoPlay(false)
  }

  const prev = () => {
    setCurrent((prev) => (prev - 1 + videos.length) % videos.length)
    setAutoPlay(false)
  }

  const goToSlide = (index) => {
    setCurrent(index)
    setAutoPlay(false)
  }

  return (
    <section className="py-20 md:py-32 px-6 bg-gradient-to-b from-transparent via-primary/50 to-transparent">
      <div className="container-wide mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            See Our Work <span className="gradient-text">in Action</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Watch how we transform ideas into impactful digital solutions
          </p>
        </motion.div>

        {/* Main Slider */}
        <motion.div
          className="mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Main Video Player */}
          <div className="relative bg-black rounded-2xl overflow-hidden mb-8 shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="relative w-full aspect-video"
              >
                <img
                  src={videos[current].thumbnail}
                  alt={videos[current].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center hover:bg-black/40 transition-colors">
                  <button className="bg-brand text-white p-4 rounded-full hover:bg-red-600 transition-colors transform hover:scale-110">
                    <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Duration Badge */}
            <div className="absolute bottom-4 right-4 bg-black/80 text-white px-3 py-1 rounded-full text-sm font-semibold">
              {videos[current].duration}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-brand/80 hover:bg-brand text-white p-3 rounded-full transition-all duration-300 group z-10"
            >
              <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
            <button
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-brand/80 hover:bg-brand text-white p-3 rounded-full transition-all duration-300 group z-10"
            >
              <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Video Info */}
          <motion.div
            className="mb-8"
            variants={itemVariants}
          >
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
              {videos[current].title}
            </h3>
            <p className="text-gray-400 text-lg mb-4">
              {videos[current].description}
            </p>
            <a
              href={videos[current].videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-brand hover:text-red-400 font-semibold transition-colors group"
            >
              Watch Full Video
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </motion.div>

          {/* Thumbnail Grid */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            variants={containerVariants}
          >
            {videos.map((video, idx) => (
              <motion.button
                key={video.id}
                onClick={() => goToSlide(idx)}
                variants={itemVariants}
                className={`relative group rounded-lg overflow-hidden aspect-video transition-all duration-300 ${
                  idx === current ? 'ring-2 ring-brand scale-105' : 'hover:scale-105'
                }`}
              >
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className={`absolute inset-0 ${idx === current ? 'bg-brand/40' : 'bg-black/40 group-hover:bg-black/60'} transition-colors`} />
                
                {idx === current && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="bg-white text-brand p-2 rounded-full">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </motion.div>
                )}

                <div className="absolute bottom-2 left-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                  {video.duration}
                </div>
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        {/* Dot Indicators */}
        <motion.div
          className="flex items-center justify-center gap-3 mt-8"
          variants={itemVariants}
        >
          {videos.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              className={`transition-all duration-300 rounded-full ${
                idx === current
                  ? 'bg-brand w-3 h-3'
                  : 'bg-gray-600 w-2 h-2 hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </motion.div>

        {/* Auto-play Toggle */}
        <motion.div
          className="flex items-center justify-center mt-8"
          variants={itemVariants}
        >
          <button
            onClick={() => setAutoPlay(!autoPlay)}
            className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2"
          >
            <div className={`w-2 h-2 rounded-full ${autoPlay ? 'bg-brand' : 'bg-gray-600'}`} />
            {autoPlay ? 'Auto-playing' : 'Paused'}
          </button>
        </motion.div>
      </div>
    </section>
  )
}
