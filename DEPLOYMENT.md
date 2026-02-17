# 🚀 Deployment Guide - EvoDigital Website

## Quick Deployment Options

| Platform | Time | Cost | Difficulty | Best For |
|----------|------|------|-----------|----------|
| **Vercel** | 2 min | Free | Very Easy | Production |
| **Netlify** | 3 min | Free | Easy | Production |
| **GitHub Pages** | 5 min | Free | Medium | Static site |
| **AWS S3** | 10 min | $$ | Hard | Large scale |
| **Self-hosted** | 30 min | $$ | Hard | Full control |

## ✅ Pre-Deployment Checklist

- [ ] Test all links and pages locally
- [ ] Check responsive design on mobile
- [ ] Run production build: `npm run build`
- [ ] Review console for errors
- [ ] Update all content (company info, contact details)
- [ ] Set up email/contact form service
- [ ] Test contact form submission
- [ ] Add custom domain (optional)
- [ ] Set up analytics
- [ ] Create sitemap and robots.txt

---

## 🎯 Deployment Options (Recommended Order)

### 1. **Vercel** (⭐ Recommended)

**Pros:**
- Fastest deployment
- Built-in automatic deployments from GitHub
- Free SSL/TLS
- Unlimited bandwidth
- Environment variables support
- Great performance

**Steps:**

#### Option A: Using CLI (Fastest)
```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy from project folder
cd c:\evo-project
vercel
```

Follow prompts:
- Accept defaults for project settings
- Confirm build settings
- Your site will be live!

#### Option B: Using GitHub (Recommended for Auto-Updates)
1. Push project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/evo-project.git
git branch -M main
git push -u origin main
```

2. Visit [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repo
5. Click "Deploy"

**Benefits:**
- Auto-deploy on every push
- Preview deployments for PRs
- Easy rollbacks

#### Custom Domain
1. In Vercel dashboard → Settings → Domains
2. Add your custom domain
3. Update DNS records (provided by Vercel)
4. Wait for SSL certificate (up to 48 hours)

---

### 2. **Netlify**

**Pros:**
- Easy drag-and-drop deployment
- GitHub integration
- Automatic HTTPS
- Edge functions
- Split testing

**Steps:**

#### Option A: Drag & Drop
1. Build locally: `npm run build`
2. Visit [netlify.com](https://netlify.com)
3. Drag & drop `dist` folder onto Netlify
4. Done! Site is live

#### Option B: GitHub Integration (Best)
1. Push to GitHub (see Vercel instructions above)
2. Visit [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Choose GitHub
5. Select your repository
6. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
7. Click "Deploy site"

**Custom Domain:**
1. Visit Domain settings
2. Add custom domain
3. Update DNS records

---

### 3. **GitHub Pages**

**Pros:**
- Free hosting
- GitHub integrated
- Good for portfolios

**Steps:**

1. Update `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/evo-project",
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

2. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

3. Deploy:
```bash
npm run deploy
```

4. Go to repository Settings → Pages
5. Select "GitHub Actions" as source

---

### 4. **AWS S3 + CloudFront**

**Pros:**
- Scalable
- Pay-per-use
- Global CDN with CloudFront

**Steps:**

1. Build project:
```bash
npm run build
```

2. Create S3 bucket:
   - Sign up for AWS
   - Create S3 bucket
   - Enable static website hosting
   - Allow public access

3. Upload files:
```bash
aws s3 cp dist/ s3://your-bucket-name/ --recursive --acl public-read
```

4. Create CloudFront distribution:
   - Point to your S3 bucket
   - Set cache behavior
   - Add SSL certificate

5. Custom domain:
   - Point DNS to CloudFront URL

---

### 5. **Self-Hosted VPS**

**Pros:**
- Full control
- Custom configurations
- Own domain control

**Steps:**

1. Choose provider (DigitalOcean, Linode, AWS EC2)

2. Set up Ubuntu server

3. Install Node.js:
```bash
curl -sL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

4. Install Nginx:
```bash
sudo apt-get install nginx
```

5. Clone repository:
```bash
git clone YOUR_REPO
cd evo-project
npm install
npm run build
```

6. Configure Nginx:
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        root /home/user/evo-project/dist;
        try_files $uri $uri/ /index.html;
    }
}
```

7. Enable HTTPS with Let's Encrypt:
```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

---

## 🌐 Domain Setup

### Register Domain
- GoDaddy, Namecheap, Route53, or any registrar

### Point to Vercel
```
Nameservers:
- ns1.vercel-dns.com
- ns2.vercel-dns.com
```

### Point to Netlify
```
DNS CNAME:
yoursite.netlify.app
```

### Point to Custom Server
```
A Record: Your server IP
CNAME (www): yoursite.com
```

---

## 📊 Post-Deployment Steps

### 1. Set Up Analytics

#### Google Analytics
1. Create property at analytics.google.com
2. Get Measurement ID (G-XXXXXXXX)
3. Add to `src/main.jsx`:
```javascript
// Add before React render
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-XXXXXXXX');
```

#### Add Script to index.html
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXX"></script>
```

### 2. Set Up Email Service

- **EmailJS**: Get API keys from emailjs.com
- **Mailchimp**: Get API key for newsletter
- **Formspree**: Create form endpoint

### 3. Test Performance

- Run Lighthouse audit in DevTools
- Check Core Web Vitals
- Test on slow 3G (DevTools)

### 4. Monitor Errors

- Set up Sentry or similar error tracking
- Monitor server logs
- Set up uptime monitoring

### 5. Backup & Version Control

```bash
# Create backup
git clone https://github.com/yourusername/evo-project backup-$(date +%Y%m%d)

# Tag releases
git tag -a v1.0.0 -m "Version 1.0.0 - Initial Release"
git push origin v1.0.0
```

---

## 🔄 Updating Your Site

### Make Changes Locally
```bash
cd c:\evo-project

# Make your edits

# Test changes
npm run dev

# Build for production
npm run build
```

### Deploy Updates

**With Vercel/Netlify (GitHub connected):**
```bash
git add .
git commit -m "Update description"
git push
# Site auto-deploys! ✅
```

**Manual Upload:**
```bash
# Vercel CLI
vercel --prod

# Netlify CLI
netlify deploy --prod --dir=dist
```

---

## 🔒 Environment Variables

Create `.env.local` (not committed to git):
```
VITE_GA_ID=G-XXXXXXXX
VITE_FORM_SERVICE_ID=service_xxx
VITE_FORM_TEMPLATE_ID=template_xxx
VITE_FORM_PUBLIC_KEY=your_key
VITE_GOOGLE_MAPS_API_KEY=your_key
```

For deployment services:
1. Go to deployment platform settings
2. Add environment variables
3. Redeploy

---

## ⚡ Performance Optimization

### Build Size
```bash
# Analyze bundle
npm install rollup-plugin-visualizer --save-dev

# Add to vite.config.js:
import { visualizer } from "rollup-plugin-visualizer";

export default {
  plugins: [
    visualizer(),
    // ... other plugins
  ]
}
```

### Recommended Scores
- Lighthouse Performance: > 90
- Core Web Vitals: All Green
- First Contentful Paint: < 2s
- Cumulative Layout Shift: < 0.1

### Optimization Tips
1. Compress images
2. Lazy load components
3. Cache assets
4. Minimize CSS/JS
5. Use CDN for assets

---

## 🐛 Deployment Issues

### Issue: Build Fails
```bash
# Clear cache and rebuild
rm -rf dist .vite node_modules
npm install
npm run build
```

### Issue: Site Shows 404 After Deployment
- Check `vite.config.js` base path
- For subpath: add `base: '/path/'`

### Issue: Environment Variables Not Working
- Check variable names match `.env.local`
- Prefix with `VITE_` (Vite requirement)
- Redeploy after adding variables

### Issue: Styles Not Loading in Production
```bash
# Rebuild with styles
npm run build

# Check dist folder is deployed
# Verify CSS file exists
```

### Issue: Contact Form Not Working
- Verify email service credentials
- Check environment variables
- Test in browser console
- Check for CORS errors

---

## 📈 Monitoring & Maintenance

### Set Up Alerts
- Uptime monitoring (StatusPage, UptimeRobot)
- Error tracking (Sentry, LogRocket)
- Performance monitoring (New Relic)

### Regular Maintenance
```bash
# Update dependencies monthly
npm update

# Check for security issues
npm audit

# Test all functionality
npm run dev
```

### Backup Strategy
- Weekly GitHub commits
- Monthly full backups
- Test restore process

---

## 🎉 Congratulations!

Your EvoDigital website is now live! 🚀

**Next Steps:**
1. Share site link with team
2. Submit to Google Search Console
3. Create marketing campaign
4. Monitor analytics
5. Gather feedback
6. Iterate and improve

---

## 📞 Support Resources

- **Vercel Docs**: https://vercel.com/docs
- **Netlify Docs**: https://docs.netlify.com
- **GitHub Pages**: https://pages.github.com
- **AWS S3**: https://aws.amazon.com/s3/
- **React Docs**: https://react.dev

**Deployment Successful! Now go grow your business! 🌟**
