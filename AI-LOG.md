# AI Usage Log

## Week 1, Day 1: HTML5 Structure and Semantics

**Date:** 14 December 2026

### Claude

**What I asked**
I used Claude to help set up my dev environment (Git, SSH key, VS Code, Helium extensions, Node.js). For the Day 1 task I asked it to help me build a semantic HTML5 page.

**What it suggested**
A starter index.html with header, nav, main, article, section, aside and footer. It also added ARIA labels, a skip link, and meta tags for title, description and viewport. It explained the Git steps and told me to use the branch and commit format from the standards document.

**What I changed**
- Added my name in the footer.
- Changed the text in "What I learned" and "What I will build next".
- Validated the page at validator.w3.org. It passed with 0 errors.

**What I learned**
- **Why the main content is an article:** it is independent content about my Day 1 experience, with its own heading and sections, and it makes sense on its own.
- **What aria-labelledby does:** it connects an element to another element's ID so it gets an accessible name. Screen readers read the heading as the section's label.
- **Why the page has a skip link:** it lets keyboard and screen reader users jump past the navigation straight to the main content.

### CIA

**What I asked**

Review my HTML5 structure. Which elements should I replace for better accessibility?

**What it suggested**

CIA reviewed my HTML structure and provided recommendations for improving accessibility using semantic HTML5 elements. It explained that generic `<div>` elements should be replaced with meaningful elements such as `<header>`, `<nav>`, `<main>`, `<section>` and `<footer>` wherever appropriate.

It also suggested:
- Using descriptive labels for navigation regions.
- Maintaining a proper heading hierarchy.
- Using `<button>` for actions and `<a>` for navigation.
- Adding meaningful `alt` text to images.
- Connecting form controls with their respective `<label>` elements.
- Using CSS Grid or Flexbox instead of tables for page layout.
- Maintaining a skip link for keyboard accessibility.

**What I did with it**

I compared CIA's recommendations with my existing HTML file. Since I had already used most of the recommended semantic elements, I decided to retain the existing structure instead of unnecessarily replacing working elements.

I understood that `<article>` is appropriate for my independent internship journal entry, while `<section>` is useful for grouping related content.

I also identified improvements worth considering, particularly keyboard navigation, visible focus indicators and accessibility testing using Lighthouse.

**What I learned**

I learned that accessibility is not just about replacing `<div>` elements with semantic tags. It is about choosing appropriate HTML elements, providing meaningful labels and ensuring that users can navigate and understand the webpage regardless of how they access it.