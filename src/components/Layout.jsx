import Header from './Header'
import Footer from './Footer'
import CookieBanner from './CookieBanner'
import { motion } from 'framer-motion'

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-primary flex flex-col">
      <Header />
      <motion.main
        className="flex-1 mt-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {children}
      </motion.main>
      <Footer />
      <CookieBanner />
    </div>
  )
}
