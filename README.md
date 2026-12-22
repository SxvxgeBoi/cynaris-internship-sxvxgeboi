# Cynaris Full Stack Development Internship

A learning journal documenting my progress, practical assignments, experiments, and projects throughout the Cynaris Full Stack Development internship.

This repository contains hands-on implementations of HTML5, CSS3, JavaScript, responsive web design, advanced CSS techniques, and Git workflows.

## Learning Roadmap

### Week 1 — Foundations

| Day | Topic | What I Learned |
|---|---|---|
| Day 1 | Semantic HTML5 | Semantic elements, page structure, accessibility, ARIA labels, and SEO metadata. |
| Day 2 | CSS Layouts | Flexbox, CSS Grid, hover transitions, and dark mode using CSS variables. |
| Day 3 | JavaScript ES6+ | Arrow functions, destructuring, template literals, `filter()`, `map()`, and `reduce()`. |
| Day 4 | Responsive Web Design | Mobile-first development, media queries, breakpoints, and relative CSS units. |
| Day 5 | Git and GitHub | Branching, commits, pull requests, rebasing, squashing commits, and merge conflict resolution. |

### Week 2 — Advanced CSS

| Day | Topic | What I Learned |
|---|---|---|
| Day 1 | Advanced CSS Techniques | CSS custom properties, theme switching, keyframe animations, pseudo-elements, sticky navigation, smooth scrolling, and reduced-motion support. |

## Projects and Features

### 1. Semantic HTML5
- Structured webpage using semantic HTML5 elements.
- Accessible navigation and skip links.
- ARIA labels and SEO metadata.
- Validated using the W3C Markup Validation Service.

### 2. CSS Layouts
- Responsive navigation using Flexbox.
- Three-column card layout using CSS Grid.
- Hover transitions and interactive styling.
- Dark mode using CSS custom properties.

### 3. JavaScript ES6+
- Modern JavaScript syntax and features.
- Array methods including `filter()`, `map()`, and `reduce()`.
- Interactive topic filtering.
- Separate ES5 reference implementation.

### 4. Responsive Web Design
- Mobile-first design approach.
- Breakpoints for mobile, tablet, and desktop.
- Relative units such as `rem`, `em`, `%`, and `vw`.
- Tested across multiple viewport sizes.

### 5. Advanced CSS
- Reusable CSS custom properties and theme tokens.
- Persistent dark/light theme switcher.
- CSS-only loading spinner and animated progress bar.
- Decorative pseudo-elements using `::before` and `::after`.
- Sticky navigation and smooth anchor scrolling.
- Reduced-motion accessibility support.

## Repository Structure

| File | Description |
|---|---|
| `index.html` | Semantic HTML5 page and main entry point. |
| `layout.html` | CSS Flexbox and Grid layout exercises. |
| `styles.css` | Styling for the layout exercises. |
| `day3.html` | JavaScript ES6+ interactive exercise. |
| `day3.css` | Styling for the JavaScript exercise. |
| `script.js` | JavaScript functionality and array method examples. |
| `es5-original.js` | ES5 reference implementation. |
| `responsive.html` | Responsive web design exercise. |
| `responsive.css` | Mobile-first responsive styling. |
| `advanced-css.html` | Advanced CSS demonstration page. |
| `advanced-css.css` | Advanced CSS styling and animations. |
| `advanced-css.js` | Theme-switching functionality. |
| `AI-LOG.md` | Daily AI interaction and learning documentation. |
| `git-workflow-notes.md` | Git workflow and command reference. |
| `.gitignore` | Files and directories excluded from version control. |

## Git and GitHub Workflow

Throughout the internship, I practised:

- Creating and switching between feature branches.
- Making meaningful commits.
- Pushing branches to GitHub.
- Creating and reviewing pull requests.
- Squashing commits using interactive rebase.
- Resolving merge conflicts.
- Maintaining a `.gitignore` file.
- Documenting development workflows.

The repository contains a sequence of pull requests documenting the progression of these exercises, from initial setup through advanced CSS.

## AI Usage and Learning Documentation

`AI-LOG.md` records daily AI-assisted learning activities, including:

- Tasks and concepts discussed.
- Suggestions received from AI tools.
- Changes made during implementation.
- Testing and validation.
- Personal learning outcomes.

AI tools were used as learning aids, with practical implementation and verification forming part of the development process.

## Running Locally

No build tools or package installation are required for the current exercises.

1. Clone the repository:

   ```bash
   git clone https://github.com/SxvxgeBoi/cynaris-internship-sxvxgeboi.git
   ```

2. Open the cloned repository.
3. Open the relevant `.html` file in a web browser.

For example, open `advanced-css.html` to explore the advanced CSS exercises.

## Screenshots and Validation

The repository includes screenshots documenting:
- HTML validation.
- CSS layouts.
- Responsive layouts across different screen sizes.
- JavaScript exercises.
- Advanced CSS demonstrations.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Git
- GitHub
- Visual Studio Code
- AI-assisted development tools

---

**Author:** Damian John  
**Internship:** Cynaris Full Stack Development Internship
# cynaris-internship-sxvxgeboi

Learning journal and practical exercises for the Cynaris Full Stack Development internship.

## Week 2 — Day 1: Advanced CSS

Open **[Advanced CSS Lab](advanced-css.html)** to explore:

- **CSS custom properties:** reusable theme tokens and a persistent dark/light theme switcher.
- **CSS animations:** a CSS-only loading spinner and animated progress bar using `@keyframes`.
- **Pseudo-elements:** decorative UI layers built with `::before` and `::after`.
- **Scroll behaviour:** smooth anchor scrolling and a sticky navigation header.

### Run locally

Open `advanced-css.html` in a browser. The page uses plain HTML, CSS and JavaScript; no build tools or dependencies are required.

The theme preference is saved in the browser's local storage. Motion is reduced when the operating system requests reduced motion.


## Responsive Landing Page

A mobile-first landing page with four sections (hero, features, testimonials and footer), built with CSS Grid for the features, Flexbox for the navigation, and media queries.

**Breakpoints:** 320px (base styles), 768px, 1024px and 1440px.

**Files:** `landing.html` and `landing.css`.

### Screenshots (Chrome DevTools device mode)

| Mobile (320px) | Tablet (768px) | Desktop (1440px) |
|---|---|---|
| ![Mobile](screenshots/landing-320.png) | ![Tablet](screenshots/landing-768.png) | ![Desktop](screenshots/landing-1440.png) |

### How to view it
Open `landing.html` in a browser, then press F12 and Ctrl+Shift+M to try different device sizes.