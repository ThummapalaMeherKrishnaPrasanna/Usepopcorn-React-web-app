import { useEffect, useState } from "react";

// const tempMovieData = [
//   {
//     imdbID: "tt1375666",
//     Title: "Inception",
//     Year: "2010",
//     Poster:
//       "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
//   },
//   {
//     imdbID: "tt0133093",
//     Title: "The Matrix",
//     Year: "1999",
//     Poster:
//       "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",
//   },
//   {
//     imdbID: "tt6751668",
//     Title: "Parasite",
//     Year: "2019",
//     Poster:
//       "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg",
//   },
// ];

// const tempWatchedData = [
//   {
//     imdbID: "tt1375666",
//     Title: "Inception",
//     Year: "2010",
//     Poster:
//       "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
//     runtime: 148,
//     imdbRating: 8.8,
//     userRating: 10,
//   },
//   {
//     imdbID: "tt0088763",
//     Title: "Back to the Future",
//     Year: "1985",
//     Poster:
//       "https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
//     runtime: 116,
//     imdbRating: 8.5,
//     userRating: 9,
//   },
// ];

const average = (arr) =>
  arr.reduce((acc, cur, i, arr) => acc + cur / arr.length, 0);

// Api key
const Key = "a9892a7b";

function App() {
  const [movieListFound, setMovieListFound] = useState([]);
  const [watched, setWatched] = useState([]);

  const [loader, setLoader] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("Khaleja");
  const [selectedMovie, setSelectedMovie] = useState("");

  function handleSelected(id) {
    setSelectedMovie((selectedMovie) => (id === selectedMovie ? null : id));
  }
  function handleClose(id) {
    setSelectedMovie(null);
  }

  function handleAddWatchMovies(movie) {
    setWatched((watched) => [...watched, movie]);
  }

  function handleWatchedDelete(id) {
    setWatched((watched) => watched.filter((movie) => movie.imdbID !== id));
  }

  useEffect(
    function () {
      async function movieFound() {
        try {
          setLoader(true);
          setError("");
          const res = await fetch(
            `http://www.omdbapi.com/?apikey=${Key}&s=${query}`,
          );

          if (!res.ok)
            throw new Error("Something went worng with movies fetching");

          const data = await res.json();
          if (data.Response === "False") throw new Error("Movie Not Found");
          setMovieListFound(data.Search);
          console.log(data.Search);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoader(false);
        }
        // .then((res) => res.json())
        // .then((data) => setMovieListFound(data.Search));
        // .then((data) => console.log(data.Search));
      }
      if (query.length < 3) {
        setMovieListFound([]);
        setError("");
        return;
      }
      movieFound();
    },
    [query],
  );

  function handleSearch(e) {
    e.preventDefault();
    setQuery(e.target.value);
  }

  return (
    <div>
      <Header>
        <div className="container-fluid d-flex justify-content-center">
          <div className="ms-5 d-flex justify-content-between w-50">
            <Logo />
            <button
              class="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
              <SearchInput
                query={query}
                setQuery={setQuery}
                OnHandleSearch={handleSearch}
              />
              <NumResult movieListFound={movieListFound} />
            </div>
          </div>
        </div>
      </Header>
      <MovieBody>
        <Box>
          {loader && <IsLoader />}
          {!loader &&
            !error &&
            movieListFound.map((item) => (
              <div
                key={item.imdbID}
                className="tempMovieDataOuter d-flex  rounded-2 m-3"
                onClick={() => handleSelected(item.imdbID)}
              >
                <img
                  className="m-2 poster"
                  src={item.Poster}
                  alt={item.imdbID}
                />
                <div className="ms-2 m-2">
                  <p className="fw-bold text-light mb-0">{item.Title}</p>
                  <p className="text-light ">📆 {item.Year}</p>
                </div>
              </div>
            ))}
          {error && <ErrorMessage message={error} />}
        </Box>
        <Box>
          {selectedMovie ? (
            <SelectedMovieId
              selectedMovie={selectedMovie}
              OnHandleClose={handleClose}
              OnAddWatchMovies={handleAddWatchMovies}
              watched={watched}
              loader={loader}
              setLoader={setLoader}
            />
          ) : (
            <>
              <div className="d-flex justify-content-end me-3 w-100">
                <WatchedSummary watched={watched} />
              </div>

              {watched.map((item) => (
                <div
                  key={item.year}
                  className="tempWatchedDataOuter d-flex rounded-2 m-3"
                >
                  <img
                    className="m-2 poster"
                    style={{ height: "70px", width: "55px" }}
                    src={item.poster}
                    alt={item.imdbID}
                  />
                  <div className="ms-2 m-2">
                    <div className="d-flex justify-content-between">
                      <p className="fw-bold text-light mb-0">{item.title}</p>
                      <button
                        className="btn mt-1"
                        onClick={() => handleWatchedDelete(item.imdbID)}
                      >
                        ❌
                      </button>
                    </div>
                    <div className="watchedMpvie d-flex justify-content-between mt-2 ">
                      <div className="d-flex">
                        <span>⭐</span>
                        <p className="text-light">{item.imdbRating}</p>
                      </div>
                      <div className="d-flex">
                        <span>🌟</span>
                        <p className="text-light">{item.userRating}</p>
                      </div>
                      <div className="d-flex">
                        <span>⌛</span>
                        <p className="text-light">{item.runtime} min</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </Box>
      </MovieBody>
    </div>
  );
}

function Header({ children }) {
  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{ backgroundColor: "#5D3A9B" }}
    >
      {children}
    </nav>
  );
}
function Logo() {
  return (
    <div>
      <p className="fw-bold mt-3 text-white me-5">🍿USEPOPCORN</p>
    </div>
  );
}
function SearchInput({ query, OnHandleSearch }) {
  return (
    <form role="search" className="me-5">
      <input
        className="form-control me-2 fw-semibold text-light"
        type="search"
        placeholder="Search"
        aria-label="Search"
        value={query}
        onChange={OnHandleSearch}
        style={{ backgroundColor: "#5D3A9B" }}
      />
    </form>
  );
}
function NumResult({ movieListFound }) {
  return (
    <p className="me-5 mt-2 text-white fw-bold">
      Find {movieListFound.length} results
    </p>
  );
}
function Star({ setRating, i, full, setTempRating }) {
  function handleRating() {
    setRating(i + 1);
  }
  return (
    <>
      {full ? (
        <ion-icon
          name="star"
          onClick={handleRating}
          onMouseEnter={() => setTempRating(i + 1)}
          onMouseLeave={() => setTempRating(0)}
          style={{
            color: "#ffbf10",
            fontSize: "20px",
            cursor: "pointer",
          }}
        ></ion-icon>
      ) : (
        <ion-icon
          name="star-outline"
          onClick={handleRating}
          onMouseEnter={() => setTempRating(i + 1)}
          onMouseLeave={() => setTempRating(0)}
          style={{
            color: "#ffbf10",
            fontSize: "20px",
            cursor: "pointer",
          }}
        ></ion-icon>
      )}
    </>
  );
}
function IsLoader() {
  return (
    <div className="d-flex justify-content-center p-3">
      <div class="spinner-border text-light" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
  );
}

function ErrorMessage({ message }) {
  return (
    <p className="text-light fw-bold d-flex justify-content-center mt-3">
      <span>⛔</span> {message}
    </p>
  );
}
function MovieBody({ children }) {
  return <div className="container-fluid MovieBody">{children}</div>;
}

function Box({ children }) {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className="tempMovieData shadow-lg m-5">
      <div className="col-lg-12 d-flex justify-content-end me-3">
        <button
          className="closeOpenbtn btn btn-dark"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "-" : "+"}
        </button>
      </div>
      {isOpen && children}
    </div>
  );
}

function WatchedSummary({ watched }) {
  const avgImdbRating = average(watched.map((movie) => movie.imdbRating));
  const avgRating = average(watched.map((movie) => movie.userRating));
  const avgRunTime = average(watched.map((movie) => movie.runtime));

  return (
    <div className="w-100 m-3 rounded-2 mb-0 shadow-lg">
      <div className="d-flex justify-content-between">
        <p className="text-white fw-semibold ms-2">MOVIES YOU WATCHED</p>
      </div>

      <div className="d-flex justify-content-between w-100 p-1">
        <div className="d-flex">
          <span>#️⃣</span>
          <p className="text-light">{watched.length}</p>
        </div>
        <div className="d-flex">
          <span>⭐</span>
          <p className="text-light">{avgImdbRating.toFixed(2)}</p>
        </div>
        <div className="d-flex">
          <span>🌟</span>
          <p className="text-light">{avgRating.toFixed(2)}</p>
        </div>
        <div className="d-flex">
          <span>⌛</span>
          <p className="text-light">{avgRunTime.toFixed(2)} min</p>
        </div>
      </div>
    </div>
  );
}

function SelectedMovieId({
  selectedMovie,
  OnHandleClose,
  OnAddWatchMovies,
  watched,
  loader,
  setLoader,
}) {
  const [rating, setRating] = useState(0);
  const [tempRating, setTempRating] = useState(0);
  const [movie, setMovie] = useState({});
  const [userRating, setUserRating] = useState(0);

  const isWatched = watched
    .map((movie) => movie.imdbID)
    .includes(selectedMovie);
  // console.log(isWatched);

  const watchedUserRating = watched.find(
    (movie) => movie.imdbID === selectedMovie,
  )?.userRating;

  const {
    Title: title,
    Poster: poster,
    Actors: actors,
    Director: director,
    Genre: genre,
    Plot: plot,
    Released: released,
    Runtime: runtime,
    Year: year,
    imdbRating,
  } = movie;

  function handleAdd() {
    const newWatchedMovies = {
      imdbID: selectedMovie,
      title,
      year,
      poster,
      userRating: rating,
      imdbRating: Number(imdbRating),
      runtime: Number(runtime.split(" ").at(0)),
    };
    setUserRating(rating);
    OnAddWatchMovies(newWatchedMovies);
    OnHandleClose();
  }

  useEffect(
    function () {
      async function getMovieDetails() {
        setLoader(true);
        const res = await fetch(
          `http://www.omdbapi.com/?apikey=${Key}&i=${selectedMovie}`,
        );
        const data = await res.json();
        setMovie(data);
        setLoader(false);
      }
      getMovieDetails();
    },
    [selectedMovie, setLoader],
  );

  return (
    <div>
      {loader ? (
        <IsLoader />
      ) : (
        <>
          <button className="btn btn-dark" onClick={OnHandleClose}>
            <ion-icon name="arrow-back"></ion-icon>
          </button>
          <header
            className="d-flex p-2 rounded m-2 mb-0"
            style={{ backgroundColor: "#2e2e2e" }}
          >
            <img
              className="w-25 h-25 ms-4 mt-2 "
              src={poster}
              alt={`Poster of ${movie}`}
            />
            <div className="text-light w-50 ms-4">
              <h3>{title}</h3>
              <p className="fs-6 ">
                {released} &bull; {runtime}
              </p>
              <p className="fs-6 ">{genre}</p>

              <p className="fs-6">
                <span>⭐</span>
                {imdbRating} IMDB rating
              </p>
            </div>
          </header>
          <div className="mt-4 mb-0">
            <div
              className="pb-4 m-2 rounded"
              style={{ backgroundColor: "#2b2b2a" }}
            >
              {!isWatched ? (
                <>
                  <div className="mb-0 pt-3  d-flex justify-content-center">
                    <div className="text-light d-flex gap-2">
                      {Array.from({ length: 10 }, (_, i) => (
                        <span key={i}>
                          <Star
                            setRating={setRating}
                            setTempRating={setTempRating}
                            i={i}
                            full={
                              tempRating ? tempRating >= i + 1 : rating >= i + 1
                            }
                          />
                        </span>
                      ))}
                      <p className="ms-2">{tempRating || rating}</p>
                    </div>
                  </div>
                  <div className="d-flex justify-content-center">
                    <button
                      className="btn w-75 rounded-5 text-light fw-semibold"
                      style={{ backgroundColor: "#7d25e1f0" }}
                      onClick={handleAdd}
                    >
                      Add Movie
                    </button>
                  </div>
                </>
              ) : (
                <div className="d-flex justify-content-center pt-3">
                  <p className="text-light fw-semibold">
                    You rated this movie {watchedUserRating}{" "}
                    <span className="fs-4">⭐</span>
                  </p>
                </div>
              )}
            </div>
          </div>
          <div className="text-light p-4 fs-6">
            <p>
              <em>{plot}</em>
            </p>
            <p>Starring {actors}</p>
            <p>Directed by {director}</p>
          </div>
        </>
      )}
    </div>
  );
}
export default App;
