# 5th Anniversary Website 💕

A beautiful, romantic React.js website celebrating the 5th anniversary of **Selvapriya & Sarathkumar** on **February 12th, 2024**.

## Features ✨

- **Home Page** - Showcases your marriage image with names and anniversary celebration
- **Memories Page** - Gallery of beautiful moments from 5 years together
- **Love Message Page** - Heartfelt letter to your beloved husband
- **Gift Presentation Page** - Interactive gift box reveal with bracelet showcase
- **Beautiful Animations** - Floating hearts, sparkles, and smooth transitions throughout
- **Responsive Design** - Works perfectly on all devices

## Getting Started 🚀

### Installation

```bash
npm install
```

### Running the Development Server

```bash
npm run dev
```

The website will open at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

## Adding Your Images 📸

### 1. Home Page - Marriage Image

In `src/pages/Home.jsx`, find the image placeholder section (around line 57) and replace:

```jsx
<div className="image-placeholder">
  <div className="placeholder-content">
    ...
  </div>
  {/* Replace this comment with: */}
  <img src="/images/marriage-photo.jpg" alt="Our Wedding" />
</div>
```

Add your marriage image to the `public/images/` folder.

### 2. Memories Page - Your Photos

In `src/pages/Memories.jsx`, find each memory card (around line 56) and replace:

```jsx
<div className="memory-placeholder">
  <span className="memory-icon">📸</span>
  ...
  {/* Replace with: */}
  <img src={`/images/memory-${memory.year}.jpg`} alt={memory.title} />
</div>
```

Add your memory images to `public/images/` folder with names like:
- `memory-2019.jpg`
- `memory-2020.jpg`
- etc.

### 3. Gift Page - Bracelet Image

In `src/pages/Gift.jsx`, find the bracelet placeholder (around line 95) and replace:

```jsx
<div className="bracelet-placeholder">
  <div className="bracelet-icon">💎</div>
  ...
  {/* Replace with: */}
  <img src="/images/bracelet.jpg" alt="Bracelet" className="bracelet-image" />
</div>
```

Add your bracelet image to `public/images/bracelet.jpg`

## Creating the Images Folder

Create a folder structure like this:

```
public/
  images/
    marriage-photo.jpg
    memory-2019.jpg
    memory-2020.jpg
    memory-2021.jpg
    memory-2022.jpg
    memory-2023.jpg
    memory-2024.jpg
    bracelet.jpg
```

## Customization 🎨

You can customize:
- Colors in `src/index.css` (CSS variables)
- Messages in `src/pages/LoveMessage.jsx`
- Memory years and titles in `src/pages/Memories.jsx`
- Anniversary date in various pages

## Technologies Used 💻

- React 18
- React Router DOM
- Framer Motion (for animations)
- Vite (build tool)
- CSS3 with animations

## Project Structure 📁

```
src/
  components/
    Navigation.jsx
    Footer.jsx
  pages/
    Home.jsx
    Memories.jsx
    LoveMessage.jsx
    Gift.jsx
  App.jsx
  main.jsx
  index.css
```

## Special Features 💝

- **Floating Hearts Animation** - Beautiful heart animations on the home page
- **Interactive Gift Box** - Click to reveal the bracelet surprise
- **Smooth Page Transitions** - Elegant navigation between pages
- **Responsive Design** - Perfect on mobile, tablet, and desktop
- **Romantic Color Scheme** - Pink, gold, and cream palette

## Made with Love ❤️

Created with all my love for Sarathkumar on our 5th anniversary.

**Happy 5th Anniversary, My Love!** 💕💖💗

---

*Selvapriya - February 12th, 2024*
