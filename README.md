# EvoDigital - Digital Marketing & Technology Agency Website

A modern, responsive React JS website for a Digital Marketing & Technology Agency with advanced features, smooth animations, and a professional design.

## 🌟 Features

### ✨ Frontend
- **React 18** with Functional Components & Hooks
- **React Router DOM** for client-side routing
- **Tailwind CSS** for responsive styling
- **Framer Motion** for smooth animations and transitions
- **Responsive Design** - Mobile, Tablet, Desktop
- **Dark/Light Modern UI** with glassmorphism effects

### 📄 Pages Included
- **Home** - Hero section with animated background, stats counter, services preview
- **About Us** - Company story, mission/vision, team profiles, why choose us
- **Digital Services** - Detailed service sections with mega dropdown integration
- **Case Studies** - Real-world projects with results showcase
- **Blog** - Blog listing with category filtering and newsletter signup
- **Let's Connect (Contact)** - Contact form, contact methods, social links

### 🧭 Navigation Features
- **Sticky Header** - Transparent to solid on scroll with smooth transitions
- **Mega Dropdown Menu** - 2-3 column layout with service details (like ecompapi.com.au)
- **Mobile Responsive** - Hamburger menu with click-based dropdown on mobile
- **Smooth Hover Animations** - Interactive service items with icons and descriptions

### 🎨 Key Components
- Header with Navigation & Mega Dropdown
- Footer with Links & Social Icons
- Service Cards with Icons & Descriptions
- Case Study Cards with Results Showcase
- Blog Cards with Category Filtering
- Contact Form with Validation
- Animated Stats Counter
- Responsive Grid Layouts

### 🔧 Tech Stack
```
Frontend:
- React 18.2.0
- React Router DOM 6.20.0
- Tailwind CSS 3.3.6
- Framer Motion 10.16.0
- Vite 5.0.8

Development:
- PostCSS
- Autoprefixer
```

## 📦 Project Structure

```
├── src/
│   ├── components/
│   │   ├── Header.jsx           # Navigation with mega dropdown
│   │   ├── Footer.jsx           # Footer with links
│   │   ├── Layout.jsx           # Main layout wrapper
│   │   └── MegaDropdown.jsx     # Services mega dropdown
│   ├── pages/
│   │   ├── Home.jsx             # Home page with hero & stats
│   │   ├── About.jsx            # About company page
│   │   ├── Services.jsx         # Detailed services page
│   │   ├── CaseStudies.jsx      # Case studies showcase
│   │   ├── Blog.jsx             # Blog listing with filters
│   │   └── Contact.jsx          # Contact & lead capture form
│   ├── styles/
│   │   └── index.css            # Global styles & animations
│   ├── App.jsx                  # Main app with routing
│   └── main.jsx                 # React entry point
├── index.html                   # HTML template
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS config
├── postcss.config.js           # PostCSS config
├── package.json                # Dependencies
└── README.md                   # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ 
- npm or yarn

### Installation

1. **Install Dependencies**
```bash
npm install
```

2. **Start Development Server**
```bash
npm run dev
```
The site will open at `http://localhost:3000`

3. **Build for Production**
```bash
npm run build
```

4. **Preview Production Build**
```bash
npm run preview
```

## 📋 Features Breakdown

### Home Page
- **Hero Section** - Animated background gradient with headline and CTA buttons
- **Stats Section** - Animated counters showing key metrics
- **Services Preview** - 6 service cards linking to services dropdown
- **Call-to-Action** - Conversion-focused CTA section

### About Us Page
- **Company Story** - Origin and evolution narrative
- **Mission & Vision** - Purpose-driven messaging
- **Why Choose Us** - 6 key differentiators
- **Team Profiles** - Team member showcase with roles

### Services Page
- **Digital Marketing Services**
  - SEO Optimization
  - Google & Meta Ads
  - Social Media Marketing
  - Email Marketing
- **Technology Services**
  - Website Development
  - E-commerce Solutions
  - Conversion Rate Optimization
  - Analytics & Tracking
- **4-Step Process** - Discovery → Strategy → Execution → Optimization

### Case Studies Page
- **6 Case Studies** with real industry examples
- Client name, industry, challenge, solution
- Quantified results (ROI, conversion lift, traffic growth)
- Hover animations with results showcase

### Blog Page
- **6 Sample Blog Posts** across multiple categories
- Category filtering system
- Newsletter subscription form
- Post metadata (author, date, read time)

### Contact Page
- **Lead Capture Form** with validation
  - Name, Email, Company, Service Selection, Message
- **Contact Methods** - Email, Phone, Office, Hours
- **Map Placeholder** - Ready for Google Maps integration
- **What to Expect** - Process timeline with icons

## 🎨 Design Features

### Color Palette
- **Primary**: #1a1a2e (Dark Blue)
- **Secondary**: #16213e (Darker Blue)
- **Accent**: #0f3460 (Navy)
- **Brand**: #e94560 (Red/Pink)
- **Light**: #f5f5f5

### Animations
- Fade-in transitions on scroll
- Slide-up animations for content
- Hover effects on buttons and cards
- Smooth page transitions
- Animated stats counters
- Floating element animations
- Glassmorphism effects

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔧 Customization Guide

### Changing Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#your-color',
  brand: '#your-brand-color',
  // ...
}
```

### Adding New Services
Edit `src/components/MegaDropdown.jsx`:
```javascript
const services = [
  {
    category: 'Your Category',
    items: [
      { title: 'Service Name', desc: 'Description', icon: '📱' },
      // ...
    ]
  },
  // ...
]
```

### Updating Content
- **Home Page**: Edit `src/pages/Home.jsx`
- **About Page**: Edit `src/pages/About.jsx`
- **Blog Posts**: Edit `src/pages/Blog.jsx` (blogPosts array)
- **Case Studies**: Edit `src/pages/CaseStudies.jsx` (caseStudies array)

### Adding New Routes
Edit `src/App.jsx`:
```javascript
<Route path="/your-page" element={<YourComponent />} />
```

## 📱 Mobile Responsiveness

The website is fully responsive with:
- Mobile hamburger menu (< 1024px)
- Touch-friendly interactive elements
- Optimized layouts for all screen sizes
- Flexible grid systems
- Responsive typography

## 🔗 External Integrations (Ready)

The following integrations are structured but require setup:

1. **Google Maps** - Contact page map placeholder
2. **Google Analytics 4** - Add GA4 tracking ID
3. **Contact Form Backend** - Connect to email service (EmailJS, Formspree, etc.)
4. **Newsletter Service** - Connect to Mailchimp, ConvertKit, etc.

### Email Service Integration Example (Contact Form)
```javascript
// Use services like EmailJS or Formspree
// Example with EmailJS:
import emailjs from '@emailjs/browser';

emailjs.send('service_id', 'template_id', formData)
  .then(response => console.log('Success!'))
  .catch(error => console.error('Error!', error));
```

## 📊 SEO Optimization

To enhance SEO:

1. **Add Meta Tags**
```javascript
// Add react-helmet-async for managing document head
import { Helmet } from 'react-helmet-async';

<Helmet>
  <title>Your Page Title</title>
  <meta name="description" content="Page description" />
</Helmet>
```

2. **Structured Data**
Add JSON-LD schema markup for rich snippets

3. **Sitemap & Robots**
Add `public/sitemap.xml` and `public/robots.txt`

## 🚀 Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Drag and drop 'dist' folder to Netlify
```

### Deploy to GitHub Pages
```bash
npm install gh-pages --save-dev
# Add to package.json:
"homepage": "https://yourusername.github.io/repo-name",
"deploy": "npm run build && gh-pages -d dist"
```

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
npm run dev -- --port 3001
```

### Tailwind Classes Not Appearing
- Clear cache: `rm -rf .vite`
- Rebuild: `npm run build`
- Check file paths in `tailwind.config.js`

### Animations Stuttering
- Check browser GPU acceleration
- Optimize Framer Motion components
- Use `will-change` CSS property sparingly

## 📚 Resources

- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Framer Motion Documentation](https://www.framer.com/motion)
- [Vite Documentation](https://vitejs.dev)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Support

For issues, feature requests, or contributions, please create an issue or pull request.

---

**Built with ❤️ using React, Tailwind CSS, and Framer Motion**

Happy coding! 🚀
