import { IMG_CDN_URL } from "../utils/constants";

const GPTMovieCard = ({ posterPath, movieTitle, movieRating }) => {
  return (
    <div className="w-45 pr-4">
      <img
        src={IMG_CDN_URL + posterPath}
        alt={movieTitle || "Movie poster"}
        className="rounded-md"
      />
      <div>
        <span className="block font-semibold">{movieTitle}</span>
        <span className="text-sm text-gray-400">{movieRating}</span>
      </div>
    </div>
  );
};

export default GPTMovieCard;
