import './main.css';

const resources = [
  {
    name: 'MDN Web Docs',
    category: 'Documentation',
    link: 'https://developer.mozilla.org',
    icon: 'https://developer.mozilla.org/favicon-48x48.png',
  },
  {
    name: 'Vite',
    category: 'Build Tool',
    link: 'https://vitejs.dev',
    icon: 'https://vitejs.dev/logo.svg',
  },
  {
    name: 'ESLint',
    category: 'Linter',
    link: 'https://eslint.org',
    icon: 'https://upload.wikimedia.org/wikipedia/commons/e/e3/ESLint_logo.svg',
  },
  {
    name: 'Prettier',
    category: 'Formatter',
    link: 'https://prettier.io',
    icon: 'https://prettier.io/icon.png',
  },
  {
    name: 'React',
    category: 'Library',
    link: 'https://reactjs.org',
    icon: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
  },
  {
    name: 'Vue.js',
    category: 'Framework',
    link: 'https://vuejs.org',
    icon: 'https://vuejs.org/images/logo.png',
  },
  {
    name: 'Angular',
    category: 'Framework',
    link: 'https://angular.io',
    icon: 'https://angular.io/assets/images/logos/angular/angular.svg',
  },
  {
    name: 'Svelte',
    category: 'Framework',
    link: 'https://svelte.dev',
    icon: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/Svelte_Logo.svg',
  },
];

const app = document.querySelector('#app');

app.innerHTML = `
  <div class="container">
    <h1>Developer Dashboard</h1>
    <input type="text" id="search" placeholder="Search resources..." />
    <div id="resource-grid" class="grid"></div>
  </div>
`;

const grid = document.querySelector('#resource-grid');
const searchInput = document.querySelector('#search');

function renderResources(items) {
  if (items.length === 0) {
    grid.innerHTML = '<p>No resources found.</p>';
    return;
  }

  grid.innerHTML = items
    .map(
      (item) => `
    <a href="${item.link}" target="_blank" class="card">
      <img src="${item.icon}" alt="${item.name} icon" class="icon" />
      <div class="card-content">
        <h3>${item.name}</h3>
        <span class="category">${item.category}</span>
      </div>
    </a>
  `
    )
    .join('');
}

// Initial render
renderResources(resources);

// Search functionality
searchInput.addEventListener('input', (e) => {
  const term = e.target.value.toLowerCase();
  const filtered = resources.filter(
    (item) =>
      item.name.toLowerCase().includes(term) ||
      item.category.toLowerCase().includes(term)
  );
  renderResources(filtered);
});
