import { useEffect, useState } from "react";
import { API_OPTIONS } from "../utils/constants";

const useTrailer = (movieID) => {
  const [trailerID, setTrailerID] = useState(null);

  // fetch trailer
  const getMovieTrailer = async () => {
    const data = await fetch(
      `https://api.themoviedb.org/3/movie/${movieID}/videos?language=en-US`,
      API_OPTIONS
    );
    const json = await data.json();
    console.log(json);
    const filterData = json.results.filter((video) => video.type == "Trailer");
    const trailer = filterData.length ? filterData[0] : json.results[0];
    setTrailerID(trailer.key);
  };
  useEffect(() => {
    getMovieTrailer();
  }, []);

  return trailerID;
};

export default useTrailer;
