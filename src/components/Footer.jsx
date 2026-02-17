import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-[#2b2b2b] text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* About */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">About Us</h3>
              <p className="text-gray-400 leading-relaxed">
                We are a global team of designers, engineers, and strategists, creating transformative digital
                experiences that drive sustainable growth. With a focus on innovation, collaboration, and
                transparency, we craft future-proof solutions that prioritize people and business success.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Office</h3>
              <p className="text-gray-400">
                Kondapur, Hyderabad, Telangana, India
              </p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-3 text-gray-400">
              <li>Digital Marketing Services</li>
              <li>Pay Per Click (PPC) Marketing</li>
              <li>Social Media Marketing</li>
              <li>Social Media Advertising</li>
              <li>Search Engine Optimization (SEO)</li>
              <li>Content Marketing</li>
              <li>Website Design</li>
              <li>Website Development</li>
              <li>Branding</li>
            </ul>
          </div>

          {/* Newsletter + Links */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-white mb-3">Stay Ahead with Evowiz</h3>
              <p className="text-gray-400 mb-4">
                Insights, trends, and strategies from India's leading digital agency—delivered to your inbox.
              </p>
              <div className="flex items-center bg-white rounded-full p-2">
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  className="flex-1 px-4 py-2 text-gray-700 outline-none rounded-full"
                />
                <button className="px-6 py-2 bg-[#2b2b2b] text-white font-semibold rounded-full">
                  Subscribe
                </button>
              </div>
              <p className="text-gray-400 text-sm mt-3">
                No Spam. Just Valuable Content to Elevate Your Brand.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8">
              {/* Quick Links */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-3">Quick Links</h4>
                <ul className="space-y-3 text-gray-400">
                  <li><Link to="/about" className="hover:text-white">Who We Are</Link></li>
                  <li><Link to="/careers" className="hover:text-white">Careers</Link></li>
                  <li><Link to="/testimonials" className="hover:text-white">Testimonials</Link></li>
                  <li><Link to="/blogs" className="hover:text-white">Blogs</Link></li>
                  <li><Link to="/service-areas" className="hover:text-white">Service Areas</Link></li>
                  <li><Link to="/privacy" className="hover:text-white">Privacy Policy</Link></li>
                </ul>
              </div>

              {/* Social + Contact */}
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-white mb-3">Social Media</h4>
                  <div className="flex items-center gap-4 text-white">
                    <span className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10">f</span>
                    <span className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10">in</span>
                    <span className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10">ig</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">Contact Us</h4>
                  <p className="text-gray-400 underline"> brands@evowiz.io</p>
                  <p className="text-gray-400 underline mt-2">+91 9000332032</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
