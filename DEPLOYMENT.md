# Elders Helping App - Frontend Deployment Guide

## Quick Start

### Development Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# App will open at http://localhost:5173
```

### Environment Setup

1. Copy `.env.example` to `.env`
2. Update environment variables:
   - `VITE_API_BASE`: Your Django backend URL
   - `VITE_RAZORPAY_KEY`: Razorpay test/live key
   - Firebase credentials (if using image uploads)

## Deployment to Vercel

### Option 1: Manual Deployment via Vercel Dashboard

1. **Create Vercel Account**
   - Go to https://vercel.com
   - Sign up / Sign in with GitHub

2. **Connect Repository**
   - Click "New Project"
   - Select your GitHub repository
   - Grant Vercel access if needed

3. **Configure Build Settings**
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

4. **Set Environment Variables**
   - Go to Project Settings → Environment Variables
   - Add all variables from `.env`:
     ```
     VITE_API_BASE = https://your-api.onrender.com/api
     VITE_RAZORPAY_KEY = rzp_live_xxxxx
     VITE_FIREBASE_API_KEY = xxxxx
     ... (other Firebase vars)
     ```

5. **Deploy**
   - Click "Deploy"
   - Wait for build to complete (~2-3 minutes)
   - Get your live URL

### Option 2: CLI Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# For production
vercel --prod
```

### Option 3: GitHub Auto-Deploy

Once connected on Vercel:
- Every push to `main` → auto-deploys to production
- Every PR → creates preview deployment
- No manual deployment needed!

## Backend Configuration

### CORS Setup (Django)

Your Django backend must allow Vercel domain:

```python
# settings.py
CORS_ALLOWED_ORIGINS = [
    "https://your-vercel-app.vercel.app",
    "http://localhost:5173",  # local dev
]

CSRF_TRUSTED_ORIGINS = [
    "https://your-vercel-app.vercel.app",
]
```

### API Endpoint Configuration

Render hosting example:
- Backend URL: `https://your-backend.onrender.com/api`
- Set in Vercel environment: `VITE_API_BASE=https://your-backend.onrender.com/api`

## Monitoring & Logs

### Vercel Dashboard
- Analytics: https://vercel.com/docs/analytics
- Real-time logs: Project → Deployments
- Performance insights included

### Application Monitoring

Consider adding:
- Sentry for error tracking
- LogRocket for session replay
- Google Analytics for traffic

## Custom Domain

1. Go to Vercel Project → Settings → Domains
2. Add your custom domain
3. Update DNS records with Vercel's nameservers
4. Wait 24-48 hours for DNS propagation

## Troubleshooting

### Build Fails

```bash
# Check locally
npm run build

# Verify env vars are set in Vercel
# Check build logs in Vercel dashboard
```

### API 404 Errors

- Verify `VITE_API_BASE` is set correctly
- Check CORS is configured on backend
- Test API endpoint directly in browser

### Styling Issues

- Clear browser cache
- Check Tailwind CSS is bundled (`dist/` should have CSS)
- Verify tailwind.config.js is correct

### Performance Issues

```bash
# Analyze bundle size
npm run build
npm run preview

# Check Lighthouse scores
# Open http://localhost:5173 with DevTools Lighthouse tab
```

## Rollback

If deployment has issues:

1. Go to Vercel Project → Deployments
2. Find previous working deployment
3. Click "..." → "Rollback to this Deployment"

## Advanced: Custom Build Script

In `vercel.json` (optional):

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "env": {
    "VITE_API_BASE": "@vite_api_base",
    "VITE_RAZORPAY_KEY": "@vite_razorpay_key"
  },
  "functions": {
    "api/**/*.js": {
      "memory": 1024,
      "maxDuration": 60
    }
  }
}
```

## Environment Variables Reference

| Variable | Purpose | Example |
|----------|---------|---------|
| `VITE_API_BASE` | Django API URL | `https://api.example.com/api` |
| `VITE_RAZORPAY_KEY` | Payment gateway | `rzp_live_xxxxx` |
| `VITE_MOCK` | Mock mode (dev) | `false` |
| `VITE_FIREBASE_*` | Image storage | Firebase project config |
| `VITE_APP_NAME` | App title | `Elders Helping` |
| `VITE_APP_URL` | Public URL | `https://app.example.com` |

## Performance Optimization

### Caching Strategy

```javascript
// 1. Static assets - cached indefinitely
// 2. API responses - cached 30 seconds
// 3. HTML - no cache (always fresh)
```

### Code Splitting

Already configured in `vite.config.ts`:
- `vendor.js` - React, React Router, etc.
- `ui.js` - UI libraries
- Route components - code split automatically

### Image Optimization

Use Vercel Image Optimization (automatic):
- Responsive images
- WebP format
- Lazy loading

```html
<img src="image.jpg" alt="..." />
<!-- Automatically optimized by Vercel -->
```

## Monitoring Checklist

- [ ] Health check endpoint working
- [ ] API rate limits set
- [ ] Error logging configured
- [ ] Performance monitoring enabled
- [ ] SSL certificate valid
- [ ] DNS configured
- [ ] Backups enabled
- [ ] Team access configured

## Support

- **Vercel Docs**: https://vercel.com/docs
- **Status**: https://www.vercel-status.com
- **Community**: https://github.com/vercel/next.js/discussions
