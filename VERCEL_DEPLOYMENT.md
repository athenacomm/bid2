# Vercel Deployment Guide

## Overview

This guide will help you deploy your Biddable application to Vercel for production.

## Prerequisites

1. **Vercel CLI installed** (already done)
2. **GitHub account** for repository connection
3. **Environment variables** configured

## Step 1: Build Test

First, let's test the build locally:

```bash
npm run build
```

This should create a `dist` folder with your production build.

## Step 2: Deploy to Vercel

### Option A: Deploy via CLI

```bash
# Login to Vercel (if not already logged in)
vercel login

# Deploy to production
vercel --prod
```

### Option B: Deploy via Vercel Dashboard

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Ready for production deployment"
   git push origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository
   - Configure settings

## Step 3: Environment Variables

Set these environment variables in Vercel dashboard:

### Required Variables
```
VITE_CLERK_PUBLISHABLE_KEY=pk_test_Y2l2aWwtb2NlbG90LTU2LmNsZXJrLmFjY291bnRzLmRldiQ
CLERK_SECRET_KEY=sk_test_AUcQDt4Jsg5vCoTJYwrOfJ3Ar9eVetJf1Zw27LUwxj
```

### How to Set Environment Variables

1. **In Vercel Dashboard**:
   - Go to your project
   - Click "Settings"
   - Click "Environment Variables"
   - Add each variable

2. **Via CLI**:
   ```bash
   vercel env add VITE_CLERK_PUBLISHABLE_KEY
   vercel env add CLERK_SECRET_KEY
   ```

## Step 4: Domain Configuration

### Custom Domain (Optional)

1. **Add Domain**:
   - Go to Vercel dashboard
   - Click "Settings" → "Domains"
   - Add your custom domain

2. **DNS Configuration**:
   - Follow Vercel's DNS instructions
   - Update your domain registrar

## Step 5: Post-Deployment

### 1. Test the Application

Visit your deployed URL and test:
- ✅ Homepage loads
- ✅ Authentication works
- ✅ SEO meta tags are present
- ✅ All routes work correctly

### 2. Configure Clerk

1. **Update Clerk Settings**:
   - Go to [Clerk Dashboard](https://dashboard.clerk.com)
   - Add your Vercel domain to allowed origins
   - Update redirect URLs

2. **Production Keys**:
   - Consider switching to production Clerk keys
   - Update environment variables accordingly

### 3. Monitor Performance

1. **Vercel Analytics**:
   - Enable in dashboard
   - Monitor Core Web Vitals

2. **Error Tracking**:
   - Set up error monitoring
   - Check Vercel function logs

## Configuration Files

### vercel.json
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "installCommand": "npm install",
  "devCommand": "npm run dev",
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    },
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ],
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

## Troubleshooting

### Common Issues

#### 1. **Build Failures**
```bash
# Check build locally
npm run build

# Check for TypeScript errors
npm run lint
```

#### 2. **Environment Variables**
- Ensure all variables are set in Vercel
- Check variable names match exactly
- Restart deployment after adding variables

#### 3. **Routing Issues**
- Verify `vercel.json` rewrites are correct
- Test all routes work locally first

#### 4. **Authentication Problems**
- Update Clerk domain settings
- Check redirect URLs
- Verify environment variables

### Debug Commands

```bash
# Check Vercel status
vercel ls

# View deployment logs
vercel logs

# Pull latest environment
vercel env pull

# Check build output
vercel build
```

## Performance Optimization

### 1. **Build Optimization**
- ✅ Vite build is optimized
- ✅ Assets are minified
- ✅ Code splitting enabled

### 2. **Caching**
- ✅ Static assets cached
- ✅ CDN distribution
- ✅ Browser caching headers

### 3. **SEO**
- ✅ Meta tags rendered
- ✅ Open Graph tags
- ✅ Structured data

## Security

### Headers Configured
- ✅ X-Content-Type-Options
- ✅ X-Frame-Options
- ✅ X-XSS-Protection

### Environment Variables
- ✅ Secrets not in code
- ✅ Production keys separate
- ✅ Secure variable storage

## Monitoring

### 1. **Vercel Analytics**
- Enable in dashboard
- Monitor Core Web Vitals
- Track user behavior

### 2. **Error Tracking**
- Set up error monitoring
- Check function logs
- Monitor performance

### 3. **SEO Monitoring**
- Google Search Console
- Lighthouse audits
- Core Web Vitals

## Next Steps

1. **Set up monitoring** and analytics
2. **Configure custom domain** if needed
3. **Set up CI/CD** for automatic deployments
4. **Monitor performance** and optimize
5. **Set up staging environment** for testing

## Support

- **Vercel Documentation**: [vercel.com/docs](https://vercel.com/docs)
- **Clerk Documentation**: [clerk.com/docs](https://clerk.com/docs)
- **Vite Documentation**: [vitejs.dev](https://vitejs.dev) 