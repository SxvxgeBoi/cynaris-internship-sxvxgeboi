# Pennywise – Expense Tracker 💸

A lightweight, responsive expense tracker built with **HTML, CSS, and vanilla JavaScript**. Pennywise helps users record daily expenses, monitor spending summaries, and organise transactions by category, with data saved locally in the browser.

[![HTML5](https://img.shields.io/badge/HTML5-e34f26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

## Live Demo

[🔗 View Pennywise Live](https://penny-wis.netlify.app)

## Screenshots

### Desktop View
![Pennywise Desktop Screenshot](./screenshots/desktop.png)

### Mobile View
![Pennywise Mobile Screenshot](./screenshots/mobile.png)

## Features

- **Add Expenses:** Record expenses with an amount, category, date, and description.
- **Expense Summary:** View total spending, transaction count, and average expense.
- **Category Filtering:** Filter transactions to view expenses from a selected category.
- **Delete Expenses:** Remove individual transactions.
- **Clear All:** Clear all saved transactions with a confirmation prompt.
- **LocalStorage Persistence:** Expense records remain available after refreshing or reopening the browser.
- **Responsive Interface:** Layout adapts to mobile and desktop screen sizes.
- **Input Validation:** Prevents invalid or incomplete expense entries.

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and semantic elements |
| CSS3 | Styling, layout, Grid, Flexbox, and responsive media queries |
| JavaScript (ES6+) | DOM manipulation, event handling, array methods, and application logic |
| LocalStorage | Saving expense data in the browser |
| Git & GitHub | Version control and project management |
| Netlify | Deployment and hosting |

## Project Structure

```text
expense-tracker/
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
    ├── desktop.png
    └── mobile.png
```

## Installation

Pennywise does not require any external dependencies, package installation, or build tools.

1. Clone the repository:

   ```bash
   git clone https://github.com/SxvxgeBoi/cynaris-internship-sxvxgeboi.git
   ```

2. Navigate to the project directory:

   ```bash
   cd cynaris-internship-sxvxgeboi/expense-tracker
   ```

3. Open `index.html` in your browser.

You can also open the project directly through VS Code using Live Server.

## Usage

1. Enter an expense description and amount.
2. Select the relevant category and date.
3. Submit the form to add the expense.
4. View the updated spending summary and transaction list.
5. Use the category filter to narrow down the displayed expenses.
6. Delete individual expenses or clear all transactions when needed.

Your expense data is stored in the browser using LocalStorage.

## Responsive Design

Pennywise uses CSS Grid, Flexbox, and media queries to adapt its layout to different screen sizes.

The interface includes responsive adjustments for smaller screens and desktop displays.

## Key Learning Outcomes

This project provided practical experience with:

- Structuring a frontend application using HTML.
- Building responsive layouts using CSS Grid, Flexbox, and media queries.
- Manipulating the DOM dynamically with JavaScript.
- Handling form submissions and validating user input.
- Using array methods such as `map()`, `filter()`, and `reduce()`.
- Implementing event delegation for dynamically generated elements.
- Persisting application data using `localStorage`.
- Organising project changes using Git and GitHub.
- Deploying a static frontend project through Netlify.

## Challenges & Learnings

- **Data Persistence:** Learned how to store and retrieve structured expense data using `JSON.stringify()`, `JSON.parse()`, and LocalStorage.
- **Dynamic DOM Updates:** Practised creating and updating expense elements without reloading the page.
- **Event Delegation:** Used a parent event listener to handle interactions with dynamically generated expense entries.
- **Responsive Design:** Applied CSS media queries and flexible layouts to make the application usable across different screen sizes.
- **Data Handling:** Used JavaScript array methods to calculate spending summaries and filter transactions.

## Future Enhancements

- Add expense editing functionality.
- Introduce monthly spending charts and visual analytics.
- Add CSV export for expense records.
- Implement dark and light theme switching.
- Integrate a backend API and database for synchronised data storage.
- Explore Progressive Web App functionality for offline access and installation.

---

**Developed as part of the Full Stack Development Internship at Cynaris Solutions.**