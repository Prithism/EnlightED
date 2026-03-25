# Deployment Guide - Vercel

## Prerequisites
- GitHub account with your repository pushed
- Vercel account (free tier available)

## Option 1: Deploy via Vercel Dashboard (Recommended)

### Step 1: Connect to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up" or "Login"
3. Sign in with your GitHub account

### Step 2: Import Repository
1. Click "Add New..." → "Project"
2. Click "Import Git Repository"
3. Find `Prithism/EnlightED` and click "Import"

### Step 3: Configure Build Settings
**Important:** Since you have multiple projects, configure these settings:

```
Framework Preset: Next.js
Root Directory: enlighted-nextjs
Build Command: npm run build
Output Directory: .next
Install Command: npm install
Node Version: 18.x
```

### Step 4: Environment Variables (Optional)
If you have any environment variables, add them in the "Environment Variables" section.

### Step 5: Deploy
1. Click "Deploy"
2. Wait for the build to complete (2-3 minutes)
3. Your site will be live at `https://your-project-name.vercel.app`

## Option 2: Deploy via Vercel CLI

### Install Vercel CLI
```bash
npm install -g vercel
```

### Login to Vercel
```bash
vercel login
```

### Deploy from Project Directory
```bash
cd enlighted-nextjs
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? Select your account
- Link to existing project? **N**
- What's your project's name? **enlighted** (or your choice)
- In which directory is your code located? **./** (current directory)

### Deploy to Production
```bash
vercel --prod
```

## Option 3: One-Click Deploy Button

Add this to your README for easy deployment:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Prithism/EnlightED&project-name=enlighted&root-directory=enlighted-nextjs)

## Post-Deployment

### Custom Domain (Optional)
1. Go to your project settings in Vercel
2. Click "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

### Automatic Deployments
- Every push to `main` branch will trigger a new deployment
- Pull requests will get preview deployments
- You can configure branch deployments in settings

## Troubleshooting

### Build Fails
- Check the build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Verify Node.js version compatibility

### Root Directory Issues
- Make sure "Root Directory" is set to `enlighted-nextjs`
- Vercel needs to know which folder contains your Next.js app

### Environment Variables
- Add any required environment variables in Vercel dashboard
- Go to Project Settings → Environment Variables

## Performance Optimization

Vercel automatically provides:
- ✅ Global CDN
- ✅ Automatic HTTPS
- ✅ Image optimization
- ✅ Edge caching
- ✅ Analytics (optional)

## Monitoring

1. Go to your project dashboard
2. View deployment logs
3. Check analytics (if enabled)
4. Monitor performance metrics

## Useful Commands

```bash
# Deploy to preview
vercel

# Deploy to production
vercel --prod

# View deployment logs
vercel logs

# List all deployments
vercel ls

# Remove a deployment
vercel rm [deployment-url]
```

## Support

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment Guide](https://nextjs.org/docs/deployment)
- [Vercel Community](https://github.com/vercel/vercel/discussions)

---

Your Enlighted platform will be live and accessible worldwide within minutes! 🚀
