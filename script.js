// ---------- Data ----------
// My own learning log from the first days of the internship. Hours are approximate.
const topics = [
  { name: 'Git, SSH keys and GitHub', category: 'tools', hours: 2 },
  { name: 'VS Code, Prettier and extensions', category: 'tools', hours: 1 },
  { name: 'Node.js and npm setup', category: 'backend', hours: 1 },
  { name: 'ESLint configuration', category: 'tools', hours: 1 },
  { name: 'HTML5 semantics and ARIA', category: 'frontend', hours: 2 },
  { name: 'CSS Flexbox and Grid', category: 'frontend', hours: 2 },
  { name: 'JavaScript ES6+', category: 'frontend', hours: 2 },
];

// ---------- Pure helpers (arrow functions, destructuring, template literals) ----------

// Destructuring in the parameter list pulls the fields out directly
const describeTopic = ({ name, category, hours }) => `${name} (${category}, ${hours} h)`;

// filter() keeps only the topics that match both the category and the search text
const filterTopics = (list, { category, search }) =>
  list.filter(
    (topic) =>
      (category === 'all' || topic.category === category) &&
      topic.name.toLowerCase().includes(search.toLowerCase()),
  );

// reduce() collapses the list into one number
const totalHours = (list) => list.reduce((sum, { hours }) => sum + hours, 0);

// reduce() can also build an object. The spread operator copies the previous totals.
const hoursByCategory = (list) =>
  list.reduce(
    (totals, { category, hours }) => ({
      ...totals,
      [category]: (totals[category] ?? 0) + hours,
    }),
    {},
  );

// ---------- DOM ----------
const state = { category: 'all', search: '' };

const searchInput = document.querySelector('#search');
const filterBar = document.querySelector('#filters');
const resultsList = document.querySelector('#results');
const summary = document.querySelector('#summary');

// Build items with textContent instead of innerHTML, so user input can never inject HTML
const createItem = (topic) => {
  const item = document.createElement('li');
  item.className = 'card';
  item.textContent = describeTopic(topic);
  return item;
};

const render = () => {
  const results = filterTopics(topics, state);
  // map() turns each topic into a DOM element
  resultsList.replaceChildren(...results.map(createItem));

  // Array destructuring: grab the first match, if there is one
  const [firstMatch] = results;
  const breakdown = Object.entries(hoursByCategory(results))
    .map(([category, hours]) => `${category}: ${hours} h`)
    .join(', ');

  summary.textContent = firstMatch
    ? `${results.length} topic(s), ${totalHours(results)} h in total (${breakdown})`
    : 'No topics match your search.';
};

// ---------- Event listeners ----------
searchInput.addEventListener('input', (event) => {
  state.search = event.target.value.trim();
  render();
});

// Event delegation: one listener on the container handles every button
filterBar.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;

  const { category } = button.dataset;
  state.category = category;

  filterBar.querySelectorAll('button').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn === button));
  });
  render();
});

render();