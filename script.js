// script.js

const timeline =
  document.getElementById("timeline");

const progressFill =
  document.getElementById("progressFill");

const progressText =
  document.getElementById("progressText");

let moviesData = [];

async function loadMovies(){

  try{

    const response =
      await fetch("movies.json");

    if(!response.ok){
      throw new Error(
        "No se pudo cargar movies.json"
      );
    }

    const movies =
      await response.json();

    moviesData = movies;

    renderMovies(movies);

  }catch(error){

    console.error(error);

    timeline.innerHTML = `
      <div class="error-box">
        ❌ Error cargando movies.json
      </div>
    `;
  }
}

function renderMovies(movies){

  timeline.innerHTML = "";

  movies.forEach((movie,index)=>{

    const movieId =
      movie.title.replace(/\s+/g,"_");

    const watched =
      localStorage.getItem(movieId)
      === "true";

    const card =
      document.createElement("div");

    card.className =
      `movie-card
      ${index % 2 === 0 ? "left":"right"}
      ${watched ? "completed":""}`;

    card.innerHTML = `

      <div class="movie-header">

        <div>

          <div class="movie-title">
            ${movie.title}
          </div>

          <div class="movie-year">
            ${movie.year}
          </div>

        </div>

        <div class="
          status
          ${watched ? "watched":"pending"}
        ">
          ${watched
            ? "✅ VISTO"
            : "🎬 PENDIENTE"}
        </div>

      </div>

      <button class="watch-btn">

        ${watched
          ? "Marcar como pendiente"
          : "Marcar como visto"}

      </button>
    `;

    const button =
      card.querySelector(".watch-btn");

    button.addEventListener("click",()=>{

      localStorage.setItem(
        movieId,
        !watched
      );

      renderMovies(moviesData);
    });

    timeline.appendChild(card);
  });

  updateProgress(movies);
}

function updateProgress(movies){

  let watchedCount = 0;

  movies.forEach(movie=>{

    const movieId =
      movie.title.replace(/\s+/g,"_");

    const watched =
      localStorage.getItem(movieId)
      === "true";

    if(watched){
      watchedCount++;
    }
  });

  const percentage =
    (watchedCount / movies.length) * 100;

  progressFill.style.width =
    `${percentage}%`;

  progressText.innerText =
    `${watchedCount} / ${movies.length} vistas`;
}

loadMovies();