// 🔑 Clave y URLs base
const API_KEY = '0b0878ff75e6a39a2cc11fb32ef956a5';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_URL = 'https://image.tmdb.org/t/p/w500';

// 🎬 Elementos del DOM
const trendingContainer = document.getElementById('trendingMovies');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const searchResults = document.getElementById('searchResults');
const categoryButtons = document.querySelectorAll('.category-btn');

// 📈 Obtener películas en tendencia
async function getTrendingMovies() {
  try {
    const res = await fetch(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}&language=es-ES`);
    const data = await res.json();
    displayMovies(data.results, trendingContainer);
  } catch (error) {
    console.error('Error al obtener tendencias:', error);
  }
}

// 🔍 Buscar películas
async function searchMovies(query) {
  try {
    const res = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&language=es-ES&query=${query}`);
    const data = await res.json();
    displayMovies(data.results, searchResults);
  } catch (error) {
    console.error('Error al buscar películas:', error);
  }
}

// 🎭 Filtrar por categoría (género)
async function getMoviesByCategory(category) {
  const categories = {
    action: 28,
    comedy: 35,
    drama: 18,
    horror: 27,
    romance: 10749,
  };

  const genreId = categories[category];
  if (!genreId) return;

  try {
    const res = await fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&language=es-ES&with_genres=${genreId}`);
    const data = await res.json();
    displayMovies(data.results, searchResults);
  } catch (error) {
    console.error('Error al obtener por categoría:', error);
  }
}

// 🧩 Mostrar películas
function displayMovies(movies, container) {
  container.innerHTML = '';

  if (!movies || movies.length === 0) {
    container.innerHTML = '<p>No se encontraron resultados 😕</p>';
    return;
  }


  movies.forEach(movie => {
    const div = document.createElement('div');
    div.classList.add('movie-card');
    div.innerHTML = `
      <img src="${movie.poster_path ? IMG_URL + movie.poster_path : 'https://via.placeholder.com/500x750?text=Sin+Imagen'}" alt="${movie.title}">
      <h3>${movie.title}</h3>
    `;
    container.appendChild(div);
  });
}

// 🔘 Listeners
searchBtn.addEventListener('click', () => {
  const query = searchInput.value.trim();
  if (query) searchMovies(query);
});

categoryButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const category = btn.dataset.category;
    getMoviesByCategory(category);
  });
});

// 🚀 Inicialización
getTrendingMovies();
















// const API_URL = 'https://www.peliculas.com';
// const API_KEY = '0b0878ff75e6a39a2cc11fb32ef956a5';

// // ==========================
// // Selectores principales
// // ==========================
// const trendingContainer = document.getElementById('trending-container');
// const categoriesContainer = document.getElementById('categories-container');
// const searchResults = document.getElementById('search-results');
// const searchInput = document.getElementById('search-input');
// const searchBtn = document.getElementById('search-btn');
// const navButtons = document.querySelectorAll('.nav-btn');
// const sections = document.querySelectorAll('.section');

// // ==========================
// // Navegación SPA
// // ==========================
// navButtons.forEach(btn => {
//   btn.addEventListener('click', () => {
//     const target = btn.getAttribute('data-section');
//     sections.forEach(sec => sec.classList.remove('active'));
//     document.getElementById(target).classList.add('active');

//     if (target === 'trending') loadTrendingMovies();
//     if (target === 'categories') loadCategories();
//   });
// });

// // ==========================
// // Fetch general
// // ==========================
// async function fetchData(endpoint) {
//   try {
//     const response = await fetch(`${API_URL}/${endpoint}?api_key=${API_KEY}`);
//     if (!response.ok) throw new Error('Error al obtener datos');
//     const data = await response.json();
//     return data;
//   } catch (error) {
//     console.error(error);
//     return null;
//   }
// }

// // ==========================
// // Tendencias
// // ==========================
// async function loadTrendingMovies() {
//   trendingContainer.innerHTML = '<p>Cargando...</p>';
//   const data = await fetchData('trending');

//   if (!data || !data.results) {
//     trendingContainer.innerHTML = '<p>No se pudieron cargar las películas.</p>';
//     return;
//   }

//   trendingContainer.innerHTML = '';
//   data.results.forEach(movie => {
//     const card = document.createElement('div');
//     card.classList.add('movie-card');
//     card.innerHTML = `
//       <img src="${movie.poster_path}" alt="${movie.title}">
//       <h3>${movie.title}</h3>
//     `;
//     trendingContainer.appendChild(card);
//   });
// }

// // ==========================
// // Categorías
// // ==========================
// async function loadCategories() {
//   categoriesContainer.innerHTML = '<p>Cargando...</p>';
//   const data = await fetchData('categories');

//   if (!data || !data.genres) {
//     categoriesContainer.innerHTML = '<p>No se pudieron cargar las categorías.</p>';
//     return;
//   }

//   categoriesContainer.innerHTML = '';
//   data.genres.forEach(cat => {
//     const btn = document.createElement('button');
//     btn.textContent = cat.name;
//     btn.classList.add('category-btn');
//     btn.addEventListener('click', () => loadMoviesByCategory(cat.id));
//     categoriesContainer.appendChild(btn);
//   });
// }

// // ==========================
// // Películas por categoría
// // ==========================
// async function loadMoviesByCategory(categoryId) {
//   categoriesContainer.innerHTML = '<p>Cargando películas...</p>';
//   const data = await fetchData(`discover?with_genres=${categoryId}`);

//   if (!data || !data.results) {
//     categoriesContainer.innerHTML = '<p>No hay películas disponibles.</p>';
//     return;
//   }

//   categoriesContainer.innerHTML = '';
//   data.results.forEach(movie => {
//     const card = document.createElement('div');
//     card.classList.add('movie-card');
//     card.innerHTML = `
//       <img src="${movie.poster_path}" alt="${movie.title}">
//       <h3>${movie.title}</h3>
//     `;
//     categoriesContainer.appendChild(card);
//   });
// }

// // ==========================
// // Buscador
// // ==========================
// searchBtn.addEventListener('click', async () => {
//   const query = searchInput.value.trim();
//   if (!query) return;

//   searchResults.innerHTML = '<p>Buscando...</p>';
//   const data = await fetchData(`search?query=${encodeURIComponent(query)}`);

//   if (!data || !data.results) {
//     searchResults.innerHTML = '<p>No se encontraron resultados.</p>';
//     return;
//   }

//   searchResults.innerHTML = '';
//   data.results.forEach(movie => {
//     const card = document.createElement('div');
//     card.classList.add('movie-card');
//     card.innerHTML = `
//       <img src="${movie.poster_path}" alt="${movie.title}">
//       <h3>${movie.title}</h3>
//     `;
//     searchResults.appendChild(card);
//   });
// });

// // ==========================
// // Cargar por defecto
// // ==========================
// loadTrendingMovies();
