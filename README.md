# DISHUB Paser - React + Tailwind CSS

This is a React.js conversion of the DISHUB Paser website using Tailwind CSS v3.

## Project Structure

```
dishub-paser-react/
├── src/
│   ├── assets/
│   │   └── images/          # Placeholder slots for images
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── HeroBanner.jsx
│   │   ├── AnnouncementBar.jsx
│   │   ├── InfoCards.jsx
│   │   ├── NewsSection.jsx
│   │   ├── ServiceGrid.jsx
│   │   ├── LeadershipSection.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

## Features

- ✅ Fully responsive design (mobile + desktop)
- ✅ Tailwind CSS v3 utility classes only
- ✅ Custom colors configured in tailwind.config.js
  - Primary: #1B3A6B
  - Accent: #F5A623
  - DISHUB Dark: #002B5B
  - DISHUB Medium: #1E56A0
  - DISHUB Orange: #FF7E00
- ✅ Component-based architecture
- ✅ All text content preserved from original HTML
- ✅ Image placeholders with TODO comments

## Installation

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Image Assets

All images have been replaced with placeholder divs containing TODO comments. 
Add your actual images to `src/assets/images/` and update the components accordingly.

See `src/assets/images/README.md` for the complete list of required images.

## Custom Colors

The following custom colors are available in Tailwind:
- `bg-primary` / `text-primary` - #1B3A6B
- `bg-accent` / `text-accent` - #F5A623
- `bg-dishub-dark` / `text-dishub-dark` - #002B5B
- `bg-dishub-medium` / `text-dishub-medium` - #1E56A0
- `bg-dishub-orange` / `text-dishub-orange` - #FF7E00

## Technologies

- React 18.3.1
- Vite 5.3.1
- Tailwind CSS 3.4.3
- PostCSS + Autoprefixer
