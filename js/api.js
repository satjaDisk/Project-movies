

// ✅ ใส่ API key ของ OMDB (สามารถสมัครฟรีที่ https://www.omdbapi.com/apikey.aspx)
const API_KEY = "thewdb"; // หรือใช้ key ของคุณเอง

async function fetchMovies(query) {
  try {
    const res = await fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${API_KEY}`);
    return await res.json();
  } catch (error) {
    console.error("Error fetching movies:", error);
    return null;
  }
}

async function fetchMovieDetails(id) {
  try {
    const url = `https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`;
    const res = await fetch(url);
    return await res.json();
  } catch (error) {
    console.error("Error fetching movie details:", error);
    return null;
  }
}
