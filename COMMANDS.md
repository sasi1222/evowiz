# 🔧 Command Reference & Cheat Sheet

## 🚀 Quick Commands

### Initial Setup
```bash
# Navigate to project
cd c:\evo-project

# Install all dependencies
npm install

# Start development server (opens http://localhost:3000)
npm run dev
```

### Development
```bash
# Start dev server with custom port
npm run dev -- --port 3001

# View production build preview
npm run preview

# Build for production
npm run build
```

### Deployment
```bash
# Vercel (requires vercel CLI)
npm install -g vercel
vercel --prod

# Netlify (requires netlify CLI)
npm install -g netlify-cli
netlify deploy --prod --dir=dist

# GitHub Pages (requires gh-pages)
npm install --save-dev gh-pages
npm run deploy
```

---

## 📁 File Navigation

### View Project Structure
```bash
# PowerShell - List all files (excluding node_modules)
Get-ChildItem -Path "." -Recurse -File | 
  Where-Object { $_.FullName -notmatch "node_modules" } | 
  Sort-Object FullName

# Show with tree view
tree /F /A
```

### Edit Key Files
```bash
# Edit configuration
code vite.config.js
code tailwind.config.js
code package.json

# Edit main app
code src/App.jsx

# Edit specific page
code src/pages/Home.jsx
code src/pages/About.jsx
```

---

## 🎨 Customization Commands

### Update Company Name
```bash
# Find all instances
findstr /R "EvoDigital" *.md *.json *.html src\*.jsx src\components\*.jsx src\pages\*.jsx

# Or use VS Code Find & Replace (Ctrl+H)
# Find: EvoDigital
# Replace: Your Company Name
```

### Find Configuration
```bash
# View tailwind config
type tailwind.config.js

# View vite config
type vite.config.js

# View package dependencies
type package.json
```

---

## 🧪 Testing & Debugging

### Local Testing
```bash
# Start dev server
npm run dev

# Test on mobile (same network)
# On mobile browser: http://[YOUR_IP]:3000

# Check for console errors
# Open DevTools: F12 or Ctrl+Shift+I

# Test production build locally
npm run build
npm run preview
```

### Performance Testing
```bash
# Analyze bundle size
npm install rollup-plugin-visualizer --save-dev

# Then in vite.config.js add visualizer plugin
# Run and check stats.html file
npm run build
```

---

## 📦 Dependency Management

### View Installed Packages
```bash
# List all dependencies
npm list

# Check for outdated packages
npm outdated

# Check for security vulnerabilities
npm audit

# Fix security issues automatically
npm audit fix
```

### Add New Packages
```bash
# Add production dependency
npm install package-name

# Add development dependency
npm install --save-dev package-name

# Example: Add Sentry for error tracking
npm install @sentry/react

# Example: Add EmailJS for forms
npm install @emailjs/browser
```

### Update Packages
```bash
# Update all dependencies
npm update

# Update specific package
npm update package-name

# Update to latest major version (breaking changes possible)
npm install package-name@latest
```

---

## 🔄 Git & Version Control

### Initialize Git
```bash
# Initialize repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit - EvoDigital website"

# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/evo-project.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Commit Changes
```bash
# See what changed
git status

# Stage changes
git add .
git add src/pages/Home.jsx  # Specific file

# Commit with message
git commit -m "Update home page content"

# Push to GitHub
git push

# Create a release tag
git tag -a v1.0.0 -m "Version 1.0.0"
git push origin v1.0.0
```

### Manage Branches
```bash
# Create new feature branch
git checkout -b feature/new-feature

# Switch between branches
git checkout main
git checkout feature/new-feature

# Merge feature into main
git checkout main
git merge feature/new-feature

# Delete branch
git branch -d feature/new-feature
```

---

## 📝 File Editing

### View File Contents
```bash
# View entire file
type src\App.jsx

# View specific lines
Get-Content src\App.jsx -TotalCount 50

# Search in file
findstr "import" src\App.jsx
```

### VS Code Shortcuts
```
Ctrl+P          - Quick file open
Ctrl+F          - Find in file
Ctrl+H          - Find & replace
Ctrl+K+C        - Comment line
Ctrl+K+U        - Uncomment line
Alt+Up/Down     - Move line
Shift+Alt+Up/Down - Copy line
Ctrl+D          - Select word
Ctrl+/          - Toggle comment
```

---

## 🚀 Deployment Specific Commands

### Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy to production
vercel --prod

# Check deployment status
vercel ls

# View logs
vercel logs
```

### Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy preview
netlify deploy --dir=dist

# Deploy to production
netlify deploy --prod --dir=dist

# Open site
netlify open --admin
```

### AWS S3
```bash
# Configure AWS CLI
aws configure

# Create S3 bucket
aws s3 mb s3://your-bucket-name

# Upload files
aws s3 sync dist/ s3://your-bucket-name/

# Make files public
aws s3 cp dist/ s3://your-bucket-name/ --recursive --acl public-read

# Check bucket contents
aws s3 ls s3://your-bucket-name/ --recursive
```

---

## 🔧 Troubleshooting Commands

### Clear Cache & Rebuild
```bash
# Remove Vite cache
rmdir /s .vite

# Remove build output
rmdir /s dist

# Remove dependencies (if problems)
rmdir /s node_modules
del package-lock.json

# Reinstall everything
npm install
npm run build
```

### Check for Issues
```bash
# Check build errors
npm run build

# View build output
Get-ChildItem dist -Recurse

# Check for large files
Get-ChildItem dist -Recurse | Sort-Object Length | Select -Last 10

# Check Node version
node --version

# Check npm version
npm --version

# Check installed packages
npm list --depth=0
```

### Port Issues
```bash
# Find what's using port 3000
netstat -ano | findstr :3000

# Kill process (replace PID with actual number)
taskkill /PID 1234 /F

# Use different port
npm run dev -- --port 3001
```

---

## 📊 Analytics & Monitoring

### Google Analytics Setup
```bash
# Add to environment variables
echo "VITE_GA_ID=G-XXXXXXXX" >> .env.local

# Verify in .env.local
type .env.local
```

### Performance Analysis
```bash
# Check bundle size
npm run build

# Analyze Lighthouse
# 1. Build: npm run build
# 2. Preview: npm run preview
# 3. Open Chrome DevTools (F12)
# 4. Go to Lighthouse tab
# 5. Click "Analyze page load"
```

---

## 📚 Documentation Navigation

### View Documentation
```bash
# Open main README
code README.md

# Open quick start guide
code QUICKSTART.md

# Open full setup guide
code SETUP.md

# Open deployment guide
code DEPLOYMENT.md

# Open project summary
code PROJECT_SUMMARY.md

# View this file
code COMMANDS.md
```

### Search Documentation
```bash
# Find section in documentation
findstr /C:"Customization" SETUP.md

# Find all occurrences of a term
findstr /R "Deploy" *.md
```

---

## 🎯 Development Workflow

### Typical Development Session
```bash
# 1. Start dev server
npm run dev

# 2. Make edits in your editor
# (Changes auto-reload)

# 3. Test locally at http://localhost:3000

# 4. When ready, build for production
npm run build

# 5. Preview production build
npm run preview

# 6. Commit changes
git add .
git commit -m "Your message"
git push

# 7. Site auto-deploys (if using Vercel/Netlify with GitHub)
```

### Production Release
```bash
# 1. Make all changes
# 2. Test thoroughly locally
npm run dev

# 3. Build for production
npm run build

# 4. Verify build output
Get-ChildItem dist -Recurse

# 5. Create git tag for release
git tag -a v1.0.1 -m "Version 1.0.1"
git push origin v1.0.1

# 6. Deploy (automatic if GitHub connected)
# Or manual: vercel --prod

# 7. Monitor with Google Analytics
```

---

## 💡 Useful Aliases

### Create PowerShell Aliases
```powershell
# Add to PowerShell profile
code $PROFILE

# Add these lines:
Set-Alias -Name dev -Value "npm run dev"
Set-Alias -Name build -Value "npm run build"
Set-Alias -Name deploy -Value "npm run build"

# Then use:
dev      # Starts dev server
build    # Builds for production
```

---

## 📞 Quick Help

### Get Help for Commands
```bash
# NPM help
npm help

# Specific npm command help
npm help install

# Vite help
npx vite --help
```

### Common Issues Quick Fixes
```bash
# Port already in use?
npm run dev -- --port 3001

# Build fails?
rm -r .vite && npm run build

# Styles not showing?
rm -r dist && npm run build

# Dependencies issues?
rm -r node_modules package-lock.json && npm install
```

---

## 🎯 Command Cheat Sheet Table

| Task | Command |
|------|---------|
| Start dev server | `npm run dev` |
| Build for production | `npm run build` |
| Preview build | `npm run preview` |
| Install dependencies | `npm install` |
| Update packages | `npm update` |
| Check vulnerabilities | `npm audit` |
| Fix vulnerabilities | `npm audit fix` |
| List dependencies | `npm list` |
| Deploy to Vercel | `vercel --prod` |
| Deploy to Netlify | `netlify deploy --prod --dir=dist` |
| Initialize git | `git init` |
| Add files | `git add .` |
| Commit | `git commit -m "message"` |
| Push | `git push` |
| Create tag | `git tag -a v1.0.0 -m "msg"` |
| Clear cache | `rmdir /s .vite` |
| Reinstall | `rmdir /s node_modules && npm install` |

---

## 📌 Important Paths

```
Project Root:      c:\evo-project\
Source Code:       c:\evo-project\src\
Components:        c:\evo-project\src\components\
Pages:             c:\evo-project\src\pages\
Styles:            c:\evo-project\src\styles\
Config Files:      c:\evo-project\ (root level)
Build Output:      c:\evo-project\dist\
Documentation:     c:\evo-project\ (*.md files)
```

---

## 🌟 Pro Tips

1. **Use VS Code terminal** for better integration
2. **Create .env.local** for sensitive data (not committed)
3. **Use git branches** for features and fixes
4. **Test locally before deploying** with `npm run build && npm run preview`
5. **Monitor bundle size** for performance
6. **Use Chrome DevTools** for debugging
7. **Keep npm updated** for latest features
8. **Backup your code** regularly in git

---

## ✅ Pre-Deployment Checklist Commands

```bash
# 1. Check for errors
npm run build

# 2. Preview production
npm run preview

# 3. Check dependencies
npm audit

# 4. Verify git is clean
git status

# 5. Create deployment tag
git tag -a v1.0.0 -m "Production Release"

# 6. Deploy
vercel --prod
# or
netlify deploy --prod --dir=dist
```

---

**Bookmark this file for quick reference during development!** 📖

Need more help? Check the documentation files (README.md, SETUP.md, DEPLOYMENT.md).
