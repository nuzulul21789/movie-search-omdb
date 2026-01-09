const searchButton = document.querySelector(".search-button");
const inputKeyword = document.querySelector(".input-keyword");

async function searchMovies() {
  const keyword = inputKeyword.value;
  if (!keyword.trim()) return; // ga dicari kalau input kosong

  const movies = await getFetch(keyword);
  console.log(movies);
  updateUI(movies);
}

searchButton.addEventListener("click", async function () {
  const inputKeyword = document.querySelector(".input-keyword").value;

  const movies = await getFetch(inputKeyword);
  console.log(movies);

  updateUI(movies);
});

// event binding
document.addEventListener("click", async function (e) {
  if (e.target.classList.contains("modal-detail-button")) {
    console.log("ok");
    const imdbid = e.target.dataset.imdbid;
    const detail = await getMovieDetail(imdbid);
  }
});

inputKeyword.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
    searchMovies();
  }
});

function getFetch(keyword) {
  return fetch("http://www.omdbapi.com/?&apikey=20232aa1&s=" + keyword)
    .then((response) => {
      return response.json();
    })
    .then((response) => {
      // console.log(response.Search);
      return response.Search;
    });
}

function updateUI(movies) {
  let card = "";
  movies.forEach((m) => {
    card += showCards(m);
    const movieContainer = document.querySelector(".movie-container");
    return (movieContainer.innerHTML = card);
  });
}

function getMovieDetail(ID) {
  fetch("http://www.omdbapi.com/?&apikey=20232aa1&i=" + ID)
    .then((response) => {
      return response.json();
    })
    .then((response) => {
      const movieDetail = showMovie(response);
      const modalBody = document.querySelector(".modal-body");
      modalBody.innerHTML = movieDetail;
    });
}

function updateDetail(imdb) {}

function showCards(m) {
  return `<div class="col-md-4 my-5">
                        <div class="card">
                            <img src="${m.Poster}" class="card-img-top" />
                            <div class="card-body">
                                <h5 class="card-title">${m.Title}</h5>
                                <h6 class="card-subtitle mb-2 text-muted">${m.Year}</h6>
                                <a href="#" class="btn btn-primary modal-detail-button" data-bs-toggle="modal" data-bs-target="#movieDetailModal" data-imdbid="${m.imdbID}"> Show Detail </a>

                            </div>
                        </div>
                 </div>`;
}
function showMovie(m) {
  return `<div class="container-fluid">
                                    <div class="row">
                                        <div class="col-md-3">
                                        <img src="${m.Poster}" class="img-fluid" />
                                        </div>
                                        <div class="col-md">
                                        <ul class="list-group">
                                            <li class="list-group-item">
                                            <h4>${m.Title}(${m.Year})</h4>
                                            </li>
                                            <li class="list-group-item">
                                            Director : <strong>${m.Director}</strong>
                                            </li>
                                            <li class="list-group-item">
                                            Actor : <strong>${m.Actors}</strong>
                                            </li>
                                            <li class="list-group-item">
                                            Writer : <strong>${m.Writer}</strong>
                                            </li>
                                            <li class="list-group-item">
                                            Sinopsis : <br />
                                            <strong>${m.Plot}</strong>
                                            </li>
                                        </ul>
                                        </div>
                                    </div>
                                </div>`;
}
