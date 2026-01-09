const searchForm = document.querySelector('form');
const moviecontainer = document.querySelector('.movie-container');
const inputBox = document.querySelector('.inputBox');

const getMovieInfo = async (movie) => {
    try{const myapikey = "61e5e342";

    const url = `https://www.omdbapi.com/?apikey=${myapikey}&t=${encodeURIComponent(movie)}&plot=full`;

    const response = await fetch(url);
    const data = await response.json();

    console.log(data); 

    if (data.Response === "False") {
        moviecontainer.innerHTML = "<h2>Movie not found</h2>";
        return;
    }
    showMovieData(data);
} catch{
     moviecontainer.innerHTML = "<h2>Something went wrong</h2>";
        console.error(error);
}
};

const showMovieData = (data) => {
    moviecontainer.innerHTML = "";

    const {
        Title,
        imdbRating,
        Genre,
        Released,
        Runtime,
        Actors,
        Plot,
        Poster
    } = data;

    const movieElement = document.createElement('div');
    movieElement.classList.add('movie-info');

    movieElement.innerHTML = `
        <h2>${Title}</h2>
        <p><strong>⭐ Rating:</strong> ${imdbRating}</p>
    `;

    const movieGenreElement = document.createElement('div');
    movieGenreElement.classList.add('movie-genre');

    Genre.split(",")
    .map(g => `<p>${g.trim()}</p>`)
    .join("");

    ;

    movieElement.appendChild(movieGenreElement);

    // ✅ FIX: safe DOM update + N/A handling
    movieElement.insertAdjacentHTML('beforeend', `
        <p><strong>Released Date:</strong> ${Released !== "N/A" ? Released : "Not available"}</p>
        <p><strong>Duration:</strong> ${Runtime !== "N/A" ? Runtime : "Not available"}</p>
        <p><strong>Cast:</strong> ${Actors !== "N/A" ? Actors : "Not available"}</p>
        <p><strong>Plot:</strong> ${Plot !== "N/A" ? Plot : "Not available"}</p>
    `);

    const moviePosterElement = document.createElement('div');
    moviePosterElement.classList.add('movie-poster');
    moviePosterElement.innerHTML = `<img src="${Poster}" alt="Movie Poster">`;

    moviecontainer.appendChild(moviePosterElement);
    moviecontainer.appendChild(movieElement);
};

searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const movieName = inputBox.value.trim();

    if (movieName !== "") {
        getMovieInfo(movieName);
    } else {
        moviecontainer.innerHTML = `<h2>Enter Movie Name To Get Movie Information</h2>`;
    }
});
