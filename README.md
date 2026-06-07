# Amiircasaf Academy — Portfolio

A sleek, luxury-dark portfolio built with **React + Vite + Tailwind CSS**.

## ✦ Tech Stack

- **React 18** — UI library
- **Vite 5** — Lightning-fast dev server & build tool
- **Tailwind CSS 3** — Utility-first styling
- **Custom Hooks** — `useInView` for scroll animations

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for production

```bash
npm run build
```

### 4. Preview production build

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── assets/
│   ├── logo.jpg          # Amiircasaf Academy logo
│   └── hero.jpg          # Hero portrait photo
├── components/
│   ├── AnimSection.jsx   # Scroll-triggered fade-in wrapper
│   ├── Navbar.jsx        # Fixed navbar with scroll state
│   ├── Hero.jsx          # Hero section with photo + CTA
│   ├── Skills.jsx        # Animated skill bars
│   ├── Projects.jsx      # Project cards grid
│   ├── Contact.jsx       # Contact form + info
│   └── Footer.jsx        # Footer with links
├── data/
│   └── portfolio.js      # All static content (skills, projects, links)
├── hooks/
│   └── useInView.js      # IntersectionObserver hook
├── App.jsx               # Root component
├── main.jsx              # Entry point
└── index.css             # Global styles + Tailwind
```

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary Gold | `#C9A84C` |
| Gold Light | `#F0D080` |
| Gold Dark | `#8B6914` |
| Background | `#0A0A0A` |
| Card | `#111111` |
| Section | `#0D0D0D` |
| Text | `#E8E2D8` |
| Text Muted | `#9E9589` |

**Font:** Cormorant Garamond (headings) + Inter (body)

## ✏️ Customization

Edit `src/data/portfolio.js` to update:
- Skills and proficiency levels
- Project cards
- Contact information
- Social links
- Stats

---

*Built with precision ✦*
