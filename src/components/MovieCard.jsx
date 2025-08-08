import { IMG_CDN_URL } from "../utils/constants";

const MovieCard = ({ posterPath }) => {
  return (
    <div className="w-55 pr-4">
      <img
        src={IMG_CDN_URL + posterPath}
        alt="Img.jpg"
        className="rounded-md"
      />
    </div>
  );
};

export default MovieCard;
