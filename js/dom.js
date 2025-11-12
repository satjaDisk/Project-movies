


function renderMovies(movies) {
  const container = document.getElementById("movies");
  container.innerHTML = "";

  if (!movies || movies.length === 0) {
    container.innerHTML = "<p>No movies found.</p>";
    return;
  }

  movies.forEach(movie => {
    const card = createMovieCard(movie);
    container.appendChild(card);
  });
}


function createMovieCard(movie) {
  const card = document.createElement("div");
  card.classList.add("movie-card");

  const poster = movie.Poster !== "N/A"
    ? movie.Poster
    : "https://via.placeholder.com/120x180?text=No+Image";

  card.innerHTML = `
    <img src="${poster}" alt="${movie.Title}" />
    <div>
      <h3>${movie.Title}</h3>
      <p>Year: ${movie.Year}</p>
      <button class="details-btn">View Details</button>
    </div>
  `;

  
  const detailsBtn = card.querySelector(".details-btn");
  detailsBtn.addEventListener("click", () => {
    showMovieDetails(movie.imdbID);
  });

  return card;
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


document.addEventListener("DOMContentLoaded", () => {
  const closeModal = document.getElementById("closeModal");
  if (closeModal) {
    closeModal.addEventListener("click", () => {
      document.getElementById("movieModal").style.display = "none";
    });
  }

 
  const modal = document.getElementById("movieModal");
  window.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  });
});
