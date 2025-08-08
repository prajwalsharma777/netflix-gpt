import MovieList from "./MovieList";
import { useSelector } from "react-redux";

const SecondaryContainer = () => {
  const movies = useSelector((store) => store.movies);

  return (
    <div className="relative z-20 -mt-[22vw] bg-transparent">
      <MovieList title={"Now Playing"} movies={movies.NowPlayingMovies} />
      <MovieList title={"Popular"} movies={movies.PopularMovies} />
      <MovieList title={"Top Rated Series"} movies={movies.TopRatedSeries} />
      <MovieList title={"Top Rated Movies"} movies={movies.TopRatedMovies} />
      <MovieList title={"Upcoming"} movies={movies.UpcomingMovies} />
    </div>
  );
};

export default SecondaryContainer;

// MovieList - Trending
// MovieList - Now Playing
// MovieList - Popular
