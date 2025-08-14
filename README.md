# An Invitation to the Hidden - Speakeasy Website

A pixel-perfect, responsive website for a speakeasy experience, built with HTML, Tailwind CSS, and vanilla JavaScript.

## 🎯 Project Overview

This project recreates a speakeasy landing page design with focus on:
- **Pixel-perfect design** matching the provided layout
- **Responsive design** with mobile-first approach
- **Interactive features** using vanilla JavaScript
- **Modern web standards** and semantic HTML

## 🚀 Features

### ✅ Core Requirements
- **Pixel-Perfect Design**: Matches layout, spacing, colors, and typography
- **Semantic HTML**: Proper HTML5 structure with meaningful tags
- **Responsive Design**: Mobile-first with breakpoints at 300px and larger
- **Image Modal**: Click any gallery image to view in full-size modal
- **Scroll-to-Top Button**: Appears after scrolling down 200px

### 🌟 Extra Credit Features
- **Dark Mode Toggle**: Persistent dark/light mode with localStorage
- **Smooth Animations**: Fade-in effects and hover transitions
- **Intersection Observer**: Gallery items animate on scroll
- **Enhanced UX**: Keyboard navigation (ESC key closes modal)

## 📱 Responsive Breakpoints

```css
@media (min-width: 300px) { /* Mobile */ }
@media (min-width: 768px) { /* Tablet */ }
@media (min-width: 1024px) { /* Desktop */ }
```

## 🛠 Technology Stack

- **HTML5**: Semantic structure
- **Tailwind CSS**: Utility-first styling with CDN
- **Vanilla JavaScript**: No frameworks, pure ES6+
- **CSS3**: Custom animations and transitions

## 📁 Project Structure

```
html-version/
├── index.html          # Main HTML file
├── style.css           # Custom CSS styles
├── script.js           # JavaScript functionality
├── assets/             # Assets folder (ready for images)
└── README.md           # Project documentation
```

## 🎨 Design Features

### Layout Components
- **Hero Section**: Main title with centered image
- **Info Section**: Two-column responsive info blocks
- **Gallery Grid**: 2-column mobile, 3-column desktop
- **Call-to-Action**: Centered discover button

### Interactive Elements
- **Image Modal**: 
  - Click to open full-size view
  - Click outside or press ESC to close
  - Smooth fade animations
- **Scroll-to-Top**: 
  - Appears after 200px scroll
  - Smooth scroll animation
  - Hover effects with shadow
- **Dark Mode**: 
  - Toggle button in top-right
  - Persists across sessions
  - Smooth color transitions

## 🚀 Getting Started

1. **Clone or Download** the project files
2. **Open** `html-version/index.html` in your browser
3. **Enjoy** the interactive speakeasy experience!

### Local Development

For local development with live reload:
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have it)
npx serve html-version

# Then visit: http://localhost:8000
```

## 🎯 JavaScript Features

### Image Modal System
```javascript
// Opens modal with full-size image
function openModal(imageSrc, imageAlt)

// Closes modal with animation
function closeModal()

// Keyboard navigation support
document.addEventListener('keydown', handleEscape)
```

### Scroll Management
```javascript
// Shows/hides scroll button based on position
function toggleScrollButton()

// Smooth scroll to top
window.scrollTo({ top: 0, behavior: 'smooth' })
```

### Dark Mode
```javascript
// Toggles dark mode with localStorage persistence
function toggleDarkMode()

// Initializes saved preference on load
function initDarkMode()
```

## 🎨 Custom Animations

- **Fade In**: Entry animations for page elements
- **Gallery Hover**: Scale and image zoom effects
- **Button Hover**: Shadow and transform effects
- **Modal**: Smooth fade in/out transitions

## 📊 Performance

- **Lightweight**: Minimal dependencies
- **Fast Loading**: CDN-based Tailwind CSS
- **Optimized Images**: Efficient Unsplash URLs
- **Smooth Animations**: CSS transforms and opacity

## 🌐 Browser Support

- **Modern Browsers**: Chrome, Firefox, Safari, Edge
- **Mobile Browsers**: iOS Safari, Chrome Mobile
- **Features Used**: ES6+, CSS Grid, Flexbox, Intersection Observer

## 🔧 Customization

### Colors
Modify colors in `style.css`:
```css
:root {
  --primary-color: #000000;
  --background-color: #f5f5f5;
  --text-color: #171717;
}
```

### Breakpoints
Add custom breakpoints in CSS:
```css
@media (min-width: 1200px) {
  /* Large desktop styles */
}
```

### Images
Replace image URLs in `index.html` or add local images to `assets/` folder.

## 📝 Code Quality

- **Clean Code**: Well-commented and organized
- **Semantic HTML**: Proper heading hierarchy and ARIA labels
- **Modern JavaScript**: ES6+ features and best practices
- **CSS Organization**: Logical grouping and naming conventions

## 🎉 Live Demo

Open `index.html` in any modern browser to see the live demo!

---

**Built with ❤️ using HTML, Tailwind CSS, and vanilla JavaScript**
