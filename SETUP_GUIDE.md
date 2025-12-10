# Quick Setup Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies

```bash
cd joshuaginete-portfolio
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- React Icons

### Step 2: Run Development Server

```bash
npm run dev
```

Your portfolio will be available at: **http://localhost:3000**

### Step 3: Add Your Profile Photo (Optional)

1. Add your photo to the `public` folder
2. Open `src/components/Hero.tsx`
3. Find the placeholder section (around line 70)
4. Replace it with your image using Next.js Image component:

```tsx
import Image from 'next/image'

// In the component, replace the placeholder div with:
<Image 
  src="/your-photo.jpg" 
  alt="James Joshua Ginete"
  width={384}
  height={500}
  className="rounded-3xl object-cover w-full h-full"
  priority
/>
```

## 📝 Quick Customization Checklist

- [ ] Add your profile photo to `/public` folder
- [ ] Update social media links in components (search for `https://github.com/joshuaginete`)
- [ ] Review and update project descriptions in `src/components/Projects.tsx`
- [ ] Add actual project URLs (currently set to `#`)
- [ ] Review work experience details in `src/components/Experience.tsx`
- [ ] Update any additional personal information

## 🎨 Key Files to Edit

| File | What to Update |
|------|---------------|
| `src/components/Hero.tsx` | Main intro, profile photo |
| `src/components/About.tsx` | Personal description, contact info |
| `src/components/Skills.tsx` | Technical skills |
| `src/components/Experience.tsx` | Work history |
| `src/components/Projects.tsx` | Project portfolio |
| `src/components/Contact.tsx` | Contact information |

## 🌈 Color Theme

The portfolio uses **red (#ef4444)** as the primary accent color. 

To change the theme color:
1. Open `tailwind.config.ts`
2. Modify the `primary` color palette
3. Or do a global search and replace `red-500` with your preferred Tailwind color

## 🔧 Common Commands

```bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 🚢 Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"

Done! Your portfolio will be live in seconds.

## ❓ Need Help?

- Check the main [README.md](./README.md)
- Visit [Next.js Documentation](https://nextjs.org/docs)
- Visit [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

**Built with ❤️ using Next.js, TypeScript & Tailwind CSS**
