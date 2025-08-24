import { useSelector } from "react-redux";
import GPTMovieCard from "./GPTMovieCards";

const GPTMovieList = () => {
  const { movieResults, movieNames } = useSelector((store) => store.gpt);
  if (!movieNames) return null;

  return (
    <div className="p-6 mt-15">
      <div className="flex overflow-x-auto whitespace-nowrap max-w-full">
        <div className="flex">
          {movieResults?.map((movieArr, index) => {
            const movie = movieArr?.[0];
            if (!movie) return null; // Skip if no movie data

            return (
              <GPTMovieCard
                key={movie.id || index}
                posterPath={movie.poster_path}
                movieTitle={movie.title}
                movieRating={movie.vote_average}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default GPTMovieList;
