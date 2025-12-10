# Vercel Deployment Guide

## Quick Deploy (CLI Method)

### Step 1: Login to Vercel
```bash
vercel login
```

### Step 2: Deploy
From the project root directory:
```bash
vercel
```

Follow the prompts:
- Set up and deploy? **Yes**
- Which scope? (Select your account)
- Link to existing project? **No** (for first deployment)
- Project name? (Press Enter to use default: `joshuaginete-portfolio`)
- Directory? (Press Enter to use `./`)
- Override settings? **No**

### Step 3: Deploy to Production
After the preview deployment, deploy to production:
```bash
vercel --prod
```

## Alternative: Deploy via Vercel Dashboard

1. **Push your code to GitHub** (if not already done):
   ```bash
   git add .
   git commit -m "Prepare for deployment"
   git push origin main
   ```

2. **Go to [vercel.com](https://vercel.com)** and sign in

3. **Click "Add New Project"**

4. **Import your GitHub repository** (`joshuaginete-portfolio`)

5. **Configure the project**:
   - Framework Preset: **Next.js** (auto-detected)
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)
   - Install Command: `npm install` (default)

6. **Click "Deploy"**

7. **Wait for deployment** - Vercel will automatically:
   - Install dependencies
   - Build your project
   - Deploy to a production URL

## Post-Deployment

After deployment, you'll get:
- **Production URL**: `https://joshuaginete-portfolio.vercel.app` (or custom domain)
- **Preview URLs**: For each commit/PR

## Environment Variables

This project doesn't require any environment variables. If you need to add them later:
1. Go to your project on Vercel dashboard
2. Settings → Environment Variables
3. Add your variables

## Custom Domain (Optional)

1. Go to your project on Vercel dashboard
2. Settings → Domains
3. Add your custom domain
4. Follow DNS configuration instructions

## Continuous Deployment

Once connected to GitHub, Vercel will automatically:
- Deploy every push to `main` branch (production)
- Create preview deployments for pull requests
- Rebuild on every commit

## Troubleshooting

### Build Fails
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Verify Node.js version compatibility

### 404 Errors
- Check that your routes are correct
- Verify `next.config.js` settings

### Images Not Loading
- Ensure images are in the `public` folder
- Check image paths in your components

