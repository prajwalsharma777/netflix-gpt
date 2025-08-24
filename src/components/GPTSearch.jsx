import { WavyBackgroundDemo } from "./ui/WavyBackground";
import { GlowingEffectDemo } from "./ui/GlowingEffectDemo";
import { useRef } from "react";
import { API_OPTIONS, URL } from "../utils/constants";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addGptMovieResult } from "../utils/gptSlice";
import GPTMovieList from "./GPTMovieList";

const GPTSearch = () => {
  const dispatch = useDispatch();
  const searchText = useRef(null);
  const [result, setResult] = useState();

  // search GPT result in TMDB
  const searchMovieTMDB = async (movie) => {
    const data = await fetch(
      "https://api.themoviedb.org/3/search/movie?query=" +
        movie +
        "&include_adult=false&language=en-US&page=1",
      API_OPTIONS
    );
    const json = await data.json();
    return json.results;
  };

  const handleGPTsearchClick = async () => {
    const gptQuery =
      `You are an intelligent movie recommendation system. Based on the following user query: "${searchText?.current?.value}", return a list of the 20 most relevant movie titles. ` +
      `The response must be a single line of movie names, comma-separated, and nothing else. ` +
      `Only include popular or critically relevant movies that match the user's intent. ` +
      `Example: Inception, Interstellar, The Dark Knight, Tenet, Memento, The Prestige, Dunkirk, Avatar, The Matrix, Blade Runner`;

    const payload = {
      contents: [
        {
          parts: [
            {
              text: gptQuery,
            },
          ],
        },
      ],
    };

    console.log(searchText?.current?.value);
    let response = await fetch(URL, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    response = await response.json();
    setResult(response?.candidates[0]?.content?.parts[0]?.text);

    const gptMovies =
      response?.candidates[0]?.content?.parts[0]?.text.split(", ");

    //search movie in TMDB now
    const promiseArray = gptMovies.map((movie) => searchMovieTMDB(movie));
    // it will return array of Promises [Promise,Promise,Promise,Promise,Promise,Promise]

    const tmdbResults = await Promise.all(promiseArray);
    dispatch(
      addGptMovieResult({ movieNames: gptMovies, movieResults: tmdbResults })
    );
  };

  return (
    <div className="relative w-full h-screen">
      {/* Background fixed behind */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <WavyBackgroundDemo />
      </div>

      {/* Foreground content */}
      <div className="relative z-10 flex flex-col items-center min-h-screen px-4 pt-8 text-white">
        <h1 className="mt-15 text-4xl font-bold mb-4">Welcome to GPT Search</h1>

        <div className="flex w-full max-w-xl rounded-lg border border-white mb-6">
          <input
            ref={searchText}
            type="text"
            placeholder="Search something..."
            className="flex-grow rounded-l-lg bg-gray-900/80 px-6 py-4 text-white placeholder:text-neutral-400"
          />
          <button
            onClick={handleGPTsearchClick}
            type="button"
            className="bg-gradient-to-r from-purple-800 to-red-500 hover:from-red-600 hover:to-purple-800 text-white font-semibold py-1 px-5 rounded-r-lg shadow-md transition-all duration-300 ease-in-out"
          >
            Search
          </button>
        </div>

        <div className="w-full max-w-full">
          <GPTMovieList />
        </div>
      </div>
    </div>
  );
};

export default GPTSearch;
