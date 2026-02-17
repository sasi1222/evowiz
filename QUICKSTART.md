# 🚀 Quick Start Guide - EvoDigital Website

## Installation & Setup (2 minutes)

### Step 1: Install Dependencies
```bash
cd c:\evo-project
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

The website will automatically open at `http://localhost:3000`

## 📁 Project Files Overview

### Key Files Created:
```
✅ package.json          - All dependencies (React, Router, Tailwind, Framer Motion)
✅ vite.config.js       - Vite configuration
✅ tailwind.config.js   - Tailwind CSS theme & colors
✅ postcss.config.js    - PostCSS setup
✅ index.html           - HTML template
✅ src/main.jsx         - React entry point
✅ src/App.jsx          - Main app with routing
✅ src/styles/index.css - Global styles

Components:
✅ src/components/Header.jsx       - Navigation with mega dropdown
✅ src/components/Footer.jsx       - Footer with links
✅ src/components/Layout.jsx       - Main layout wrapper
✅ src/components/MegaDropdown.jsx - Services mega dropdown menu

Pages:
✅ src/pages/Home.jsx       - Home with hero & animations
✅ src/pages/About.jsx      - About company story
✅ src/pages/Services.jsx   - Detailed services with categories
✅ src/pages/CaseStudies.jsx - Case studies showcase
✅ src/pages/Blog.jsx       - Blog with filtering
✅ src/pages/Contact.jsx    - Contact form & info
```

## 🎯 What's Included

### ✨ Features
- ✅ Sticky responsive header with mega dropdown (like ecompapi.com.au)
- ✅ Hero section with animated background
- ✅ Animated stats counters
- ✅ 6 service cards with hover effects
- ✅ Mega dropdown with 2-3 columns, icons, and descriptions
- ✅ About page with company story and team
- ✅ Services page with detailed service sections
- ✅ Case studies with 6 real-world examples
- ✅ Blog with category filtering & newsletter signup
- ✅ Contact form with validation & CTA
- ✅ Footer with links and social media
- ✅ Fully responsive mobile menu
- ✅ Smooth page transitions & animations
- ✅ Glassmorphism effects
- ✅ Modern dark theme with brand colors

### 🎨 Design
- Dark professional UI (#1a1a2e primary color)
- Brand red accent (#e94560)
- Smooth animations with Framer Motion
- Tailwind CSS responsive design
- Premium agency-level appearance

### 🔄 Pages & Routing
- `/` - Home
- `/about` - About Us
- `/services` - Digital Services
- `/case-studies` - Case Studies
- `/blog` - Blog
- `/contact` - Let's Connect (Contact)

## 🛠️ Customization Quick Reference

### Change Brand Colors
Edit `tailwind.config.js` colors section:
```javascript
colors: {
  primary: '#1a1a2e',      // Main bg color
  secondary: '#16213e',    // Secondary bg
  brand: '#e94560',        // Your brand color
  light: '#f5f5f5',        // Light color
}
```

### Update Company Name
Find and replace `EvoDigital` with your company name in:
- `src/components/Header.jsx`
- `src/components/Footer.jsx`
- `index.html` (title tag)
- `README.md`

### Add Your Logo
Replace the text logo in `Header.jsx`:
```jsx
// Change this:
<h3 className="text-2xl font-bold gradient-text">EvoDigital</h3>

// To an image:
<img src="/your-logo.png" alt="Logo" className="h-10" />
```

### Update Contact Information
Edit `src/pages/Contact.jsx` contactMethods array:
```javascript
const contactMethods = [
  {
    icon: '📧',
    label: 'Email',
    value: 'your-email@company.com',
    href: 'mailto:your-email@company.com'
  },
  // ... update other contact methods
]
```

### Update Footer Links
Edit `src/components/Footer.jsx` footerLinks object

### Modify Services
Edit `src/components/MegaDropdown.jsx` services array for dropdown
Edit `src/pages/Services.jsx` for detailed services page

## 📊 What Each Page Contains

### 🏠 Home Page
- Hero with animated background gradient
- CTA buttons (Get Started, View Services)
- Animated stats counters (150+ clients, 450+ projects, 320% ROI)
- 6 service preview cards
- Call-to-action section

### 👥 About Page
- Company story section
- Mission, vision & values cards
- 6 reasons to choose us
- Team profiles (4 team members)
- CTA to contact

### 🎯 Services Page
- Digital Marketing section (4 services)
- Technology section (4 services)
- Detailed features for each service
- 4-step process timeline
- CTA section

### 📈 Case Studies Page
- 6 case study cards
- Industry, challenge, solution, results
- Stats showcase (450+ projects, 98% satisfaction, 25+ industries)
- CTA section

### 📝 Blog Page
- 6 sample blog posts
- Category filtering (SEO, CRO, Social Media, etc.)
- Post cards with author, date, read time
- Newsletter signup section
- CTA section

### 📞 Contact Page
- Lead capture form (name, email, company, service, message)
- Contact methods (email, phone, office, hours)
- What to expect section (4-step process)
- Social media links
- Map placeholder

## 🔄 Deployment Commands

### Build for Production
```bash
npm run build
```
Output files will be in the `dist/` folder

### Preview Production Build
```bash
npm run preview
```

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
# Build first
npm run build

# Then drag & drop the 'dist' folder to Netlify
# Or connect your GitHub repo to Netlify for auto-deployment
```

## 📚 File Editing Guide

### To Add a New Page
1. Create `src/pages/YourPage.jsx`
2. Add route in `src/App.jsx`:
```javascript
<Route path="/your-page" element={<YourPage />} />
```
3. Add link in `src/components/Header.jsx` navigation

### To Modify a Component
- Edit the component file directly
- Changes will hot-reload in development

### To Add Animations
- Use Framer Motion `motion` components
- Import: `import { motion } from 'framer-motion'`
- Example:
```jsx
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>
```

## 🎨 Tailwind CSS Classes Used

Common utility classes in the project:
- `section-padding` - Standard section padding
- `container-wide` - Max-width container
- `gradient-text` - Gradient text effect
- `glass-effect` - Glassmorphism effect
- `card-hover` - Card hover animation
- `btn-primary` - Primary button style
- `btn-secondary` - Secondary button style

## 🐛 Common Issues & Solutions

### Port 3000 Already in Use
```bash
npm run dev -- --port 3001
```

### Dependencies Not Installing
```bash
# Clear npm cache
npm cache clean --force

# Try installing again
npm install
```

### Styles Not Showing
```bash
# Clear Vite cache
rm -rf .vite

# Rebuild
npm run build
```

## 📖 Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Start dev server: `npm run dev`
3. 📝 Customize content in each page component
4. 🎨 Update colors in `tailwind.config.js`
5. 📧 Connect contact form to email service
6. 🗺️ Add Google Maps to contact page
7. 📊 Setup Google Analytics
8. 🚀 Deploy to Vercel/Netlify

## 🎓 Learning Resources

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [React Router](https://reactrouter.com)

## 💡 Pro Tips

1. Use React DevTools browser extension for debugging
2. Check Network tab to optimize images
3. Use Lighthouse in DevTools for performance audit
4. Test on mobile devices using `npm run dev` and visiting from phone on same network
5. Use Tailwind CSS IntelliSense extension in VS Code for autocomplete

---

**You're all set! 🎉 Start the dev server and begin customizing.**

Questions? Check the main README.md for more details.
