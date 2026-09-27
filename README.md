# The Instrument Design Studio

An avant-garde, modern agency portfolio landing page designed for a London-based creative studio. This project highlights expressive editorial typography, interactive hover cards, seamless dark/light theme switching, and fluid responsive design across all viewports.

---

## 🌟 Key Features

- **Centralized Dark / Light Theme Engine:** Managed via a single root attribute (`data-theme`) and CSS custom variables, with user preference stored in `localStorage`.
- **Fluid Editorial Typography:** Utilizes CSS `clamp()` to scale massive showcase headlines down to mobile screens seamlessly with zero layout clipping.
- **Dynamic Live Clock:** Features an active digital clock widget with zero-padded formatting that highlights current time-of-day phases (Morning, Afternoon, Night).
- **Interactive Product Cards:** Custom CSS keyframes, 3D transform layers, and hover interactions designed for showcase work and merch items.
- **Accessible, Semantic Layout:** Crafted using standard HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`) and accessible button states.

---

## 🛠️ Tech Stack

- **HTML5:** Semantic markup, accessibility labels, and structural layout
- **CSS3:** Custom properties (variables), CSS Grid, Flexbox, keyframe animations, fluid typography
- **JavaScript (ES6+):** Theme persistence, real-time clock interval, dynamic scroll triggers

---

## 📂 Project Structure

```text
├── index.html            # Main semantic markup
├── style.css             # Theme tokens, layout systems, and card animations
├── app.js                # Theme switching, live clock, and scroll states
├── AutumnFlowers.otf     # Studio signature accent font
└── images/               # Showcase banners, device mockups, and assets