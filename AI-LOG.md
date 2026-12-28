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

-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

## Week 1, Day 2: CSS Flexbox and Grid

**Date:** 15 December 2026

### What I worked on

Built a responsive webpage featuring:
- A Flexbox navigation bar.
- A 3-column CSS Grid card layout.
- Responsive columns that adjust from 3 to 2 to 1 based on screen size.
- Hover effects and smooth CSS transitions.
- A combined page layout.

### What I changed
- Replaced the sidebar text with my own notes.
- Added dark mode as a stretch goal using CSS variables.
- Customized the layout and styling to make the page more personal and visually appealing.
- Tested the layout at desktop, tablet and mobile widths and took screenshots.

### CIA

**What I asked**
Explain when to use CSS Grid vs Flexbox with real product examples.

**What it suggested**
CIA explained that Flexbox is one-dimensional (a row or a column) and suits components like navbars and tab rows, while Grid is two-dimensional and suits overall page layouts. It gave a tab navigation example for Flexbox and a header, sidebar and footer example for Grid, with a sample grid-template-columns rule. Its answer stopped partway through the third example, a card component, so I asked for further clarification.

**What I did with it**
I compared the advice with my layout.html and styles.css. My navigation bar uses Flexbox, and my page layout and 3-column card grid use Grid, which matches the advice, so I kept my layout. My sidebar uses 3fr 1fr instead of a fixed 250px, so it scales with the screen.

**What I learned**
- **Flexbox vs Grid:** Flexbox is best for arranging elements in one direction, either in a row or a column, while Grid is better for creating layouts with rows and columns together.
- **justify-content vs align-items:** justify-content controls alignment along the main axis, while align-items controls alignment along the cross axis.
- **The fr unit:** The fr unit represents a fraction of the available space in a Grid container. It helps divide space between columns or rows without manually setting fixed widths.

-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

## Week 1, Day 3: JavaScript ES6+

**Date:** 16 December 2026

### Claude

**What I asked**

I used Claude for guidance with the Day 3 tasks, focusing on refactoring ES5 code into ES6+, understanding array methods (`filter`, `map`, and `reduce`), destructuring, and building an interactive component.

**How I used its help**

Claude suggested a topic-filtering page as a practical exercise, providing a reference implementation using arrow functions, template literals, destructuring, array methods, and event delegation. It also provided an ES5 equivalent for comparison.

I used this as a starting point rather than simply adopting the suggested implementation. I adapted the code to my own learning log, replaced the sample topics, adjusted the study hours, and made changes to suit my requirements. I referred to Claude's suggestions while working through the implementation myself.

**What I changed / worked on**
- Replaced the sample topics with entries from my own learning log.
- Adjusted the study hours to reflect my actual progress.
- Adapted the suggested implementation to my requirements.
- Used reference code to understand and apply ES6+ concepts.

### CIA

CIA was unavailable throughout the day, displaying an "AI temporarily unavailable" message. The issue had already been reported to the internship team.

No activities were completed using CIA today.

**What I learned: JavaScript ES6+ Basics**

As part of the Day 3 learning objectives, I explored the following modern JavaScript concepts:

1. **Arrow Functions:** A shorter syntax for writing functions, using `=>` instead of the traditional `function` keyword.

2. **Template Literals:** Using backticks (`` ` ``) to create strings and embed variables or expressions using `${}`.

3. **Array Methods:**
   - `filter()` – Creates a new array containing elements that satisfy a condition.
   - `map()` – Creates a new array by transforming each element.
   - `reduce()` – Combines array elements into a single accumulated value.

4. **Destructuring:** Extracting values from arrays or properties from objects into individual variables.

5. **Event Delegation:** Handling events through a common parent element instead of attaching separate event listeners to every child element.

6. **ES5 to ES6+ Refactoring:** Understanding how older JavaScript syntax can be rewritten using modern ES6+ features for cleaner and more readable code.

These concepts were explored through the topic-filtering exercise and its practical implementation.

-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

## Week 1, Day 4: Responsive Design

**Date:** 17 December 2026

### Claude

**What I asked**

Help with the Day 4 task: converting a layout to mobile-first responsive design with breakpoints at 320px, 768px and 1200px, using relative units instead of px.

**What it suggested**

Guidance on implementing mobile-first responsive design using base styles for mobile layouts and `min-width` media queries (48em and 75em) for tablet and desktop layouts. It also explained the use of relative units such as `rem`, `em`, `%` and `vw`, and suggested adding a label that changes at each breakpoint to make testing easier.

**What I changed**

- Created the responsive HTML and CSS page independently without Claude's assistance.
- Replaced the sidebar text with my own original notes and content.
- Tested the page at 320px, 768px and 1200px using the browser's device toolbar.
- Captured screenshots at all three screen widths to verify the responsive layout.

### CIA

**What I asked**
What are current best practices for responsive design breakpoints in 2026?

**What it suggested**
CIA recommended mobile-first CSS with min-width media queries and listed common breakpoints (0, 480, 768, 1024, 1280 and 1440px). It also covered modern techniques: container queries, clamp() for fluid typography and spacing, and prefers-reduced-motion for accessibility. It listed mistakes to avoid, such as small touch targets, hard-coded breakpoints and testing only in simulators.

**What I did with it**
I compared the advice with my page. My CSS was already mobile-first and used clamp() and prefers-reduced-motion. I kept the breakpoints the task specifies (320, 768 and 1200px) instead of CIA's extra ones. CIA's code examples use px values, but the task asks for relative units, so I used rem, em and %. A few CIA points need care: its table describes Androids as "12–15 screens", which doesn't make sense as a screen size, and the 44px touch-target figure is common accessibility and platform guidance, not a specific Indian standard.

### What I learned

- **Mobile-first:** I learned that mobile-first design means starting with the smallest screen layout and progressively adding styles for larger screens using `min-width` media queries.
- **Why em in media queries:** I learned that `em` is relative to the font size. At the browser's default 16px font size, 48em equals 768px and 75em equals 1200px.
- **rem vs em vs %:** `rem` is relative to the root element's font size, `em` is relative to the relevant element's font size, and `%` is generally relative to a parent or containing element's corresponding size. These units help create flexible layouts that adapt to different screen sizes.

-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

# Week 1, Day 5: Git Workflow

**Date:** 18 December 2026

### What I worked on

Today, I practised Git workflows, including creating feature branches, squashing commits using interactive rebase, writing a professional pull request description, creating a `.gitignore` file for a Node.js project, and resolving merge conflicts.

I also worked with GitLens to understand how commits can be managed during an interactive rebase.

### What I changed

- Wrote my own explanations and observations in `git-workflow-notes.md`.
- Created and practised working with feature branches.
- Used interactive rebase to squash multiple commits into a single commit.
- Configured a `.gitignore` file to exclude unnecessary Node.js project files.
- Practised creating and resolving a merge conflict.
- Prepared a pull request description with a review checklist.

### CIA

**What I asked:**

I asked about Git branching strategies, particularly Git Flow, and how different branches are used in a collaborative development environment.

**What it suggested:**

It explained the five main branch types in Git Flow: `main`, `develop`, `feature/*`, `release/*`, and `hotfix/*`. It also covered the standard Git Flow workflow, when teams should use it, and how GitHub Flow provides a simpler alternative.

**What I learned from it:**

I understood how Git Flow separates development work from production-ready code. I also learned how feature branches are merged into `develop`, how release branches are prepared, and how hotfixes are applied to maintain production stability.

### What I learned

- **Squash:** Squashing combines multiple commits into one, making the project history cleaner and easier to understand.
- **Why not rebase shared branches:** Rebasing changes commit history. Doing this on a shared branch can cause problems for other contributors who are already working with the existing commits.
- **What conflict markers mean:** Conflict markers show the sections of code that Git could not automatically merge. They help identify the differences so I can choose what to keep and resolve the conflict manually.

### Additional Concepts for Viva

- **Git Flow:** A branching strategy designed for structured development and planned releases.
- **GitHub Flow:** A simpler workflow where changes are developed in separate branches and merged into `main` through pull requests.
- **Hotfix:** An urgent fix for an issue affecting the production version.
- **Release Branch:** A branch used to prepare and test a version before releasing it.
- **Feature Branch:** A separate branch created to develop a new feature without affecting the main development branch.

### Day 5 Reflection

Today, I gained a better understanding of how Git is used in collaborative development. I learned that managing commits, maintaining clean project history, understanding branching strategies, and resolving conflicts are important parts of working on real-world projects.

-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

## Week 2, Day 1: Advanced CSS Techniques

**Date:** 21 December 2026

### What I worked on

Focused on understanding advanced CSS techniques used in modern front-end development, particularly features that improve maintainability, responsiveness, performance and component reusability.

Explored the following concepts:
- CSS Custom Properties for reusable design values and theme management.
- Container Queries for component-based responsive layouts.
- CSS Nesting and Logical Properties for cleaner and more adaptable stylesheets.
- Advanced Animations and Transitions for smoother user interactions.
- Pseudo-elements and advanced selectors for cleaner HTML structures and state-based styling.

### What I changed

- Reviewed modern CSS techniques and their practical applications in front-end development.
- Compared viewport-based media queries with container-based responsiveness.
- Explored how CSS variables can be used to maintain consistent design values.
- Studied animation performance and the use of `transform` and `opacity`.
- Examined how pseudo-elements and `:has()` can reduce the need for additional HTML elements.

### CIA

**What I asked**

I asked CIA to explain the advanced CSS techniques I should focus on during Week 2 – Day 1 of the Full Stack Development Internship, particularly those used in professional front-end development to improve maintainability, performance and scalability.

**What it suggested**

CIA explained five important advanced CSS techniques:

1. **CSS Custom Properties:** Using reusable variables for colours, spacing and typography to maintain design consistency and simplify theme management. It also explained how JavaScript can dynamically update CSS variables.

2. **Container Queries:** Styling components according to their parent container's dimensions rather than relying only on viewport-based media queries. This allows components to adapt independently to different layouts.

3. **CSS Nesting and Logical Properties:** Using native CSS nesting for cleaner stylesheets and logical properties such as `margin-inline` and `padding-block` to support different writing directions.

4. **Advanced Animations and Transitions:** Using `@keyframes` and transitions to create smoother interactions and visual feedback. CIA also highlighted animating `transform` and `opacity` to avoid unnecessary layout changes and improve animation performance.

5. **Pseudo-elements and Advanced Selectors:** Using `::before`, `::after` and `:has()` to add decorative elements and apply styling based on the state of child elements without adding unnecessary HTML elements.

**What I did with it**

I used CIA's explanation to understand the purpose and practical applications of these five techniques. I reviewed how they contribute to reusable components, responsive layouts, cleaner CSS and better user interactions.

**What I learned**

- **CSS Custom Properties:** Reusable CSS variables help maintain consistent design values and make global theme changes easier.
- **Container Queries:** Components can respond to their available container space instead of depending entirely on screen width.
- **CSS Nesting and Logical Properties:** Nesting improves stylesheet organisation, while logical properties make layouts adaptable to different writing directions.
- **Animations and Transitions:** Smooth transitions improve user experience, and `transform` and `opacity` are preferred for performant animations.
- **Pseudo-elements and `:has()`:** CSS can create additional visual elements and style parent elements based on their children's state without unnecessarily modifying the HTML structure.

### Day 1 Reflection

Today, I explored several advanced CSS features and understood how modern styling techniques go beyond basic layouts and responsive breakpoints. I gained a better understanding of how CSS can be used to build maintainable, reusable and performance-conscious interfaces.

-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

## Week 2, Day 2: Responsive Landing Page

**Date:** 22 December 2026

### What I worked on

- Built a mobile-first, four-section responsive landing page consisting of a hero, features, testimonials, and footer.
- Used CSS Flexbox for the navigation layout.
- Used CSS Grid for the features section.
- Applied responsive media queries for different screen sizes: 320px, 768px, 1024px, and 1440px.
- Tested the webpage using five Chrome DevTools device presets.
- Captured screenshots at three different device sizes and organised them inside a `screenshots` folder.

### What I changed

- Replaced the sample testimonial content and wording with my own.
- Tested the responsive layout across five device presets.
- Captured screenshots at three screen sizes and moved them into the `screenshots` folder.
- Reviewed the layout at different viewport widths to understand how the page adapts to different devices.

### CIA

**What I asked**

Asked for an explanation of responsive and adaptive web design, their differences, and their relevance to modern frontend development.

**What it suggested**

Explained the differences between responsive and adaptive design, including their layout strategies, flexibility, maintenance, and performance considerations. It also highlighted modern CSS features such as Grid, Flexbox, media queries, and Container Queries.

**What I did with it**

Used the explanation to understand the distinction between responsive and adaptive layouts and relate the concepts to the responsive landing page task.

**What I learned**

- **Responsive Design:** Uses flexible layouts, grids, images, and media queries to adapt to different screen sizes.
- **Adaptive Design:** Uses predefined layouts designed for specific screen-width ranges.
- **Mobile-first Design:** Starts with the layout for smaller screens and progressively adjusts it for larger screens.
- **Grid vs Flexbox:** Grid is useful for arranging feature cards in rows and columns, while Flexbox is suitable for arranging navigation items along a single direction.
- **Root Font Size:** Changing the root font size at larger breakpoints can help scale elements that use `rem` units consistently.
- **Modern Development:** Responsive design is generally preferred for standard web applications because it provides flexibility across different screen sizes with a single layout system.

### What I learned

- Understood how mobile-first design helps create layouts that work on smaller screens before expanding to larger devices.
- Learned how CSS Grid and Flexbox serve different layout purposes.
- Understood how media queries control layout changes at specific breakpoints.
- Learned the difference between responsive and adaptive design.
- Gained practical experience testing responsive layouts using Chrome DevTools.

### Day 2 Reflection

Today's task helped me understand how responsive layouts work in practice. Building the landing page gave me experience combining CSS Grid, Flexbox, and media queries to organise content across different screen sizes. Testing with Chrome DevTools also helped me identify how layouts behave on different devices and understand the importance of checking responsiveness rather than relying on desktop appearance alone.

-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

## Week 2, Day 3: JavaScript ES6+ Fundamentals

**Date:** 23 December 2026

### What I worked on
- Practised JavaScript ES6+ concepts using arrow functions, default parameters, rest and spread operators.
- Created 10 functions demonstrating arrays, objects, destructuring, and modern JavaScript syntax.
- Implemented asynchronous API requests using Promises and `async/await`.
- Used JSONPlaceholder to practise fetching and displaying API data.
- Integrated the JavaScript practical output into the existing internship journal.

### What I changed
- Added `js_fundamentals.js` containing the 10 JavaScript functions and asynchronous API examples.
- Updated the existing `index.html` to integrate the JavaScript Fundamentals section.
- Added output areas to display practical results.
- Committed the changes and submitted a Pull Request.

### CIA

**What I asked**

Help me understand JavaScript's asynchronous execution, particularly the Event Loop, Call Stack, Microtask Queue, and Macrotask Queue, and how these concepts relate to API requests.

**What it suggested**

The explanation covered:
- How the Call Stack handles synchronous JavaScript execution.
- How asynchronous callbacks are handled through task queues.
- How Promises use the Microtask Queue, while timers such as `setTimeout` use the Macrotask Queue.
- How the Event Loop coordinates execution once the Call Stack is empty.
- A practical execution-order example demonstrating why Promise callbacks run before timer callbacks.
- How these concepts relate to `fetch()` and API integration.

**What I did with it**

[Add how you used or applied the explanation during your study or practical work.]

**What I learned**

I learned how JavaScript manages asynchronous operations despite being single-threaded. I also understood the execution priority of microtasks and macrotasks and how the Event Loop coordinates asynchronous callbacks.

### What I learned
- Arrow functions, default parameters, rest and spread operators.
- Array methods such as `map()`, `filter()`, and `reduce()`.
- Object destructuring and spread syntax.
- Promise handling with `.then()` and `.catch()`.
- Asynchronous execution using `async/await` and `try/catch`.
- The role of the Event Loop, Call Stack, Microtask Queue, and Macrotask Queue.

### Day 3 Reflection
This session helped me connect modern JavaScript syntax with practical asynchronous programming. Implementing API requests and exploring the Event Loop gave me a better understanding of how JavaScript handles operations without blocking the main execution flow.

-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

## Week 2, Day 4: DOM Manipulation – Dynamic To-Do List

**Date:** 24 December 2026

### What I worked on
- Developed a dynamic To-Do List application using HTML, CSS, and JavaScript.
- Implemented adding, completing, and deleting tasks.
- Practised DOM manipulation using `querySelector()`, `createElement()`, `appendChild()`, `removeChild()`, and `classList`.
- Implemented event delegation for dynamically generated task elements.
- Used localStorage to save and restore tasks after page reloads.

### What I changed
- Created `todo_app/index.html` for the application interface.
- Created `todo_app/script.js` for DOM manipulation, event handling, and localStorage functionality.

### CIA

**What I asked**

What is event delegation and why is it better than adding listeners to each element?

**What it suggested**

The response explained Event Delegation as a technique where a single event listener is attached to a parent element to handle events triggered by its child elements. It covered event bubbling, using `event.target` and `closest()` to identify the interacted element, and compared individual event listeners with event delegation.

It also provided a practical example of removing dynamically generated list items and discussed the relevance of event delegation in interactive applications and single-page applications.

**What I did with it**

Used the explanation to understand event bubbling and how a parent element can handle interactions with dynamically generated child elements. Applied event delegation in the To-Do List application to manage task completion and deletion through a single event listener on the task list.

**What I learned**

- Event delegation reduces the need for individual event listeners on child elements.
- Event bubbling allows events to travel from child elements to their parent elements.
- `event.target` identifies the element that triggered an event.
- `closest()` helps identify the relevant ancestor element.
- Event delegation works with dynamically generated elements without attaching new listeners every time.

### What I learned
- How JavaScript dynamically creates and modifies HTML elements.
- How event delegation handles events from dynamically generated elements.
- How `classList` can be used to update element styling and states.
- How localStorage stores and retrieves browser data.
- How to restore application data when a page loads.

### Day 4 Reflection
Built an interactive To-Do List application and gained practical experience with DOM manipulation, event delegation, and browser storage. The exercise helped connect JavaScript concepts with real-world interactive UI development.

-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

## Week 2, Day 5: Mini Frontend Challenge – README Enhancement

**Date:** December 28, 2026

### What I worked on

Improved the documentation for Pennywise, a responsive expense-tracking application developed as part of the Week 2 Day 5 Mini Frontend Challenge.

### What I changed

- Expanded the README with a project overview and feature descriptions.
- Added technology badges and a table of contents.
- Included installation and usage instructions.
- Documented the project structure and technology stack.
- Added desktop and mobile screenshots.
- Documented the responsive design and CSS breakpoints.
- Added challenges, learning outcomes, and potential future enhancements.
- Updated the live demo section to reference the Netlify deployment.

### CIA

**What I asked**

Reviewed my Expense Tracker README and requested suggestions to improve its structure, presentation, technical documentation, and overall quality for internship reviewers and recruiters.

**What it suggested**

The review recommended:
- Adding project and technology badges.
- Including a clear project introduction and problem statement.
- Organising documentation with a table of contents.
- Providing live demo links and screenshots.
- Documenting features, technologies, installation, and usage.
- Explaining responsive design and breakpoints.
- Including challenges, learning outcomes, and future enhancements.

**What I did with it**

Used the recommendations to restructure and improve the Pennywise README. Updated the documentation to reflect the application's actual functionality, included desktop and mobile screenshots, and added information about the technology stack, responsive implementation, and possible future improvements.

**What I learned**

I learned that good project documentation is important for communicating technical work. A well-structured README helps developers and reviewers understand a project's purpose, functionality, technologies, and implementation without having to inspect every source file.

### What I learned

- Writing clear and structured technical documentation.
- Using Markdown headings, tables, badges, and image references.
- Documenting project setup and usage instructions.
- Presenting responsive design decisions and implementation details.
- Distinguishing between implemented features and potential future enhancements.
- Preparing a frontend project for public presentation and deployment.

### Day 5 Reflection

Building Pennywise helped me apply HTML, CSS, JavaScript, DOM manipulation, and localStorage concepts in a practical project. Improving its README also taught me how to present a project professionally, document its functionality, and make it easier for others to understand and run.

The challenge provided practical experience in frontend development, responsive design, documentation, and deployment preparation.

-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


## Week 3, Day 1: PHP Fundamentals

**Date:** December 28, 2026

### What I worked on

Worked on the PHP Fundamentals task, focusing on PHP syntax, variables, arrays, loops, conditional statements, functions, form handling, server-side validation, and sessions.

The task also involved understanding basic PHP security practices, including input sanitization, output escaping, and common web application vulnerabilities.

### What I changed

Created a `php_basics/` directory containing the following files:

- `index.php`
  - Demonstrates PHP variables, arrays, loops, functions, and conditional statements.
  - Uses the `$_GET` superglobal to retrieve URL parameters.
- `form_handler.php`
  - Processes form submissions using `$_POST`.
  - Validates submitted name, email, and course information.
  - Uses `$_SESSION` to store submitted information.
  - Uses `htmlspecialchars()` to safely display user-submitted data.
- `session_demo.php`
  - Demonstrates PHP session handling.
  - Implements a session-based visit counter and session reset functionality.

### CIA

**What I asked**

Help me complete the Week 3, Day 1 PHP Fundamentals task, covering PHP basics, form handling, server-side validation, superglobals, sessions, and basic XSS prevention.

I also explored the top PHP security vulnerabilities beginners should understand, their potential impact, and practical mitigation techniques.

**What it suggested**

For the PHP fundamentals task, it suggested a simple project structure with separate scripts demonstrating core PHP concepts, processing form submissions, validating user input, using `$_GET`, `$_POST`, and `$_SESSION`, and escaping output to reduce XSS risks.

For PHP application security, it provided an overview of ten common vulnerabilities and their mitigations:

1. **SQL Injection:** Use prepared statements with PDO to prevent user input from altering database queries.
2. **Cross-Site Scripting (XSS):** Escape output using `htmlspecialchars()` with appropriate encoding.
3. **Cross-Site Request Forgery (CSRF):** Generate unique tokens for forms and verify them during submission.
4. **Remote Code Execution (RCE):** Avoid unsafe functions such as `eval()` and validate file paths using allowlists.
5. **File Upload Abuse:** Validate file extensions and content, restrict upload locations, and handle uploaded files securely.
6. **Session Hijacking and Fixation:** Regenerate session IDs after authentication and configure secure session cookies.
7. **Insecure Direct Object References (IDOR):** Verify resource ownership and authorization on the server side.
8. **Improper Error Handling:** Disable detailed error display in production and log errors securely.
9. **Weak Password Storage:** Use PHP's `password_hash()` and `password_verify()` functions.
10. **Missing HTTP Security Headers:** Configure security headers such as Content Security Policy and `X-Content-Type-Options`.

It also explained how security responsibilities are distributed across the front-end, PHP back-end, database, and server infrastructure.

**What I did with it**

Used the suggested structure and implementation guidance to create the PHP fundamentals files inside the `php_basics/` directory.

Reviewed the security recommendations to understand common vulnerabilities and their prevention techniques. Connected these concepts to the practical implementation, particularly input validation, output escaping, and session handling.

**What I learned**

Learned how PHP handles server-side logic, processes form data, validates user input, and maintains information through sessions.

Also understood that application security requires more than input sanitization. Prepared statements, authorization checks, secure session configuration, password hashing, safe file uploads, and proper server configuration are important for building secure applications.

### What I learned

- PHP variables, arrays, loops, and conditional statements.
- Creating and using PHP functions.
- Processing GET and POST requests using superglobals.
- Managing sessions with `$_SESSION`.
- Performing server-side form validation.
- Escaping output using `htmlspecialchars()` to help prevent XSS.
- Understanding common PHP security vulnerabilities and their mitigations.
- The importance of prepared statements, secure authentication, authorization, and server configuration.
- How front-end, back-end, database, and server security work together.

### Day 1 Reflection

This task helped me understand the fundamentals of PHP and how server-side scripting works in a web application. Building separate scripts for PHP basics, form handling, and session management gave me practical exposure to backend development.

Exploring common PHP security vulnerabilities also helped me understand why security must be considered throughout the development process rather than added as an afterthought.

Overall, this task strengthened my understanding of PHP fundamentals, backend functionality, and secure coding practices.