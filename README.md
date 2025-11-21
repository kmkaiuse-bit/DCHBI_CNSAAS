# DCH Business Innovations - China SaaS Solution Minisite

A modern, responsive minisite built with React, Vite, and Tailwind CSS for DCH Business Innovations.

## Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite 4
- **Styling**: Tailwind CSS 3
- **Icons**: Lucide React

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

The development server will start at `http://localhost:5173`

## Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## Preview Production Build

```bash
npm run preview
```

## Deployment to Vercel (Recommended)

### Prerequisites
- GitHub account
- Vercel account (free)

### Steps

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: DCHBI minisite"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"
   - Your site will be live in ~1 minute at `https://your-project.vercel.app`

3. **Connect Custom Domain**
   - In Vercel dashboard, go to Settings → Domains
   - Add your custom domain (e.g., `minisite.dchbi.com`)
   - Follow DNS instructions to add CNAME record in your domain provider
   - Vercel will automatically provision SSL certificate

### DNS Configuration (for Wix Domains)

Add the following CNAME record in your Wix DNS settings:

| Type  | Host     | Points to           | TTL  |
|-------|----------|---------------------|------|
| CNAME | minisite | cname.vercel-dns.com | 3600 |

## Project Structure

```
DCHBI_CNSAAS/
├── src/
│   ├── components/
│   │   └── DCHBIDesign.jsx    # Main component
│   ├── App.jsx                 # App wrapper
│   ├── main.jsx                # Entry point
│   └── index.css               # Tailwind imports
├── public/                     # Static assets
├── index.html                  # HTML template
├── package.json                # Dependencies
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind configuration
└── postcss.config.js           # PostCSS configuration
```

## Features

- Fully responsive design
- Interactive service cards with hover effects
- Smooth animations and transitions
- Hero section with gradient background
- Contact form
- Mobile-friendly navigation

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Proprietary - DCH Business Innovations
