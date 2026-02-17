import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false)
  const [showSettings, setShowSettings] = useState(false)

  useEffect(() => {
    const cookieConsent = localStorage.getItem('cookieConsent')
    if (!cookieConsent) {
      setShowBanner(true)
    }
  }, [])

  const handleAcceptAll = () => {
    localStorage.setItem('cookieConsent', 'accepted')
    setShowBanner(false)
  }

  const handleReject = () => {
    localStorage.setItem('cookieConsent', 'rejected')
    setShowBanner(false)
  }

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-800"
          style={{ backgroundColor: 'rgb(11 31 58 / 0.95)' }}
        >
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              {/* Text Content */}
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="text-white text-sm md:text-base leading-relaxed flex-1"
              >
                This website uses cookies to enhance your digital experience. For additional details please visit{' '}
                <a
                  href="/privacy-policy"
                  className="text-white hover:text-gray-300 font-semibold transition-colors underline"
                >
                  Privacy Policy
                </a>
                {' '}and{' '}
                <a
                  href="/cookie-policy"
                  className="text-white hover:text-gray-300 font-semibold transition-colors underline"
                >
                  Cookie Policy
                </a>
              </motion.p>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex flex-col sm:flex-row items-center gap-4 whitespace-nowrap"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAcceptAll}
                  className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-sm transition-all shadow-lg hover:shadow-xl uppercase text-sm tracking-wider"
                >
                  Accept All Cookies
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowSettings(!showSettings)}
                  className="text-white hover:text-gray-300 font-semibold text-sm underline transition-colors"
                >
                  Cookies Settings
                </motion.button>
              </motion.div>
            </div>

            {/* Settings Panel */}
            <AnimatePresence>
              {showSettings && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-6 pt-6 border-t border-gray-800"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    {[
                      { name: 'Essential Cookies', desc: 'Required for site functionality', checked: true, disabled: true },
                      { name: 'Analytics', desc: 'Help us improve your experience', checked: false },
                      { name: 'Marketing', desc: 'Personalized content & ads', checked: false },
                      { name: 'Performance', desc: 'Optimize website speed', checked: false },
                    ].map((cookie, idx) => (
                      <motion.label
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="flex items-start gap-3 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          defaultChecked={cookie.checked}
                          disabled={cookie.disabled}
                          className="w-5 h-5 mt-1 accent-red-600 cursor-pointer"
                        />
                        <div className="flex-1">
                          <p className="text-white font-semibold text-sm">{cookie.name}</p>
                          <p className="text-gray-400 text-xs">{cookie.desc}</p>
                        </div>
                      </motion.label>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleReject}
                      className="px-6 py-2 border-2 border-gray-600 text-white font-semibold rounded-sm hover:border-gray-500 transition-all text-sm"
                    >
                      Reject All
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleAcceptAll}
                      className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-sm transition-all text-sm"
                    >
                      Accept Selected
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
