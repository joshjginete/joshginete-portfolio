# James Joshua Ginete - Portfolio

A modern, clean portfolio website showcasing my work as a Software Engineer, built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Features

- ⚡ Built with Next.js 14 App Router
- 🎨 Styled with Tailwind CSS (Red accent theme)
- 📱 Fully responsive design
- 🎭 Smooth animations and transitions
- 🧭 Fixed navigation bar
- 💼 Work experience timeline
- 🛠️ Skills showcase (Frontend, Backend, Database, Cloud)
- 📊 Project portfolio
- 📬 Contact section
- 🌙 Modern, minimal UI design

## 📦 Getting Started

### Installation

First, install the dependencies:

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
joshuaginete-portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with metadata
│   │   ├── page.tsx            # Main page component
│   │   └── globals.css         # Global styles
│   └── components/
│       ├── Navbar.tsx          # Fixed navigation bar
│       ├── Hero.tsx            # Hero section with introduction
│       ├── About.tsx           # About me section
│       ├── Skills.tsx          # Technical skills
│       ├── Experience.tsx      # Work experience timeline
│       ├── Projects.tsx        # Project showcase
│       └── Contact.tsx         # Contact information
├── public/                     # Static assets
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Dependencies
```

## 🎨 Customization

### Adding Your Profile Photo

1. Add your photo to the `/public` folder (e.g., `/public/profile.jpg`)
2. Update `src/components/Hero.tsx` to use your image:

```tsx
// Replace the placeholder div with:
<Image 
  src="/profile.jpg" 
  alt="Joshua Ginete"
  width={400}
  height={500}
  className="rounded-3xl object-cover"
/>
```

### Updating Content

- **Personal Info**: Edit `src/components/About.tsx` and `src/components/Hero.tsx`
- **Skills**: Modify the skills array in `src/components/Skills.tsx`
- **Experience**: Update work history in `src/components/Experience.tsx`
- **Projects**: Add/edit projects in `src/components/Projects.tsx`
- **Social Links**: Update links throughout components

### Color Theme

The portfolio uses a red accent color. To change it:
- Edit `tailwind.config.ts` to modify the color palette
- Search and replace `red-500` with your preferred color

## 🌐 Deploy

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push your code to GitHub
2. Import your repository on Vercel
3. Deploy!

### Other Platforms

This Next.js app can also be deployed to:
- Netlify
- AWS Amplify
- Digital Ocean
- Railway

Check out the [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## 📧 Contact

- **Email**: joshuaginete.dev@gmail.com
- **Phone**: +63 916 570 5208
- **GitHub**: [github.com/joshuaginete](https://github.com/joshuaginete)
- **LinkedIn**: [linkedin.com/in/joshuaginete](https://linkedin.com/in/joshuaginete)

## 📄 License

This project is open source and available under the MIT License.
