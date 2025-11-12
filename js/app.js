

const defaultMovies = ["Avengers", "Batman", "Inception", "Interstellar"];

document.addEventListener("DOMContentLoaded", () => {
  const searchBtn = document.getElementById("searchBtn");
  const searchInput = document.getElementById("searchInput");

  
  loadRecommendedMovies();

  
  searchBtn.addEventListener("click", () => {
    const query = searchInput.value.trim();
    if (!query) return;
    searchMovies(query);
  });

  
  searchInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
      const query = searchInput.value.trim();
      if (!query) return;
      searchMovies(query);
    }
  });

  
  document.getElementById("closeModal").onclick = () => {
    document.getElementById("movieModal").style.display = "none";
  };
});


async function loadRecommendedMovies() {
  let all = [];
  for (let title of defaultMovies) {
    const data = await fetchMovies(title);
    if (data && data.Search) {
      all.push(...data.Search.slice(0, 1));
    }
  }
  renderMovies(all);
}


async function searchMovies(query) {
  const data = await fetchMovies(query);
  if (data && data.Search) {
    renderMovies(data.Search);
  } else {
    document.getElementById("movies").innerHTML = "<p>No movies found.</p>";
  }
}


async function showMovieDetails(imdbID) {
  const data = await fetchMovieDetails(imdbID);
  if (!data) return;

  const modal = document.getElementById("movieModal");
  const body = document.getElementById("modalBody");

  body.innerHTML = `
    <h2>${data.Title}</h2>
    <p><strong>Year:</strong> ${data.Year}</p>
    <p><strong>Genre:</strong> ${data.Genre}</p>
    <p><strong>Actors:</strong> ${data.Actors}</p>
    <p><strong>Plot:</strong> ${data.Plot}</p>
  `;

  modal.style.display = "flex";
}
