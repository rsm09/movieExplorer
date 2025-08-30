import { useEffect, useState } from "react";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

const categories = {
  "Now Playing": "now_playing",
  Popular: "popular",
  "Top Rated": "top_rated",
  Upcoming: "upcoming",
};

export default function App() {
  const [movies, setMovies] = useState([]);
  const [category, setCategory] = useState("Now Playing");
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedQuery(query), 500);
    return () => clearTimeout(handler);
  }, [query]);

  
  useEffect(() => {
    const fetchMovies = async () => {
      let url = "";
      if (debouncedQuery) {
        url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${debouncedQuery}`;
      } else {
        url = `${BASE_URL}/movie/${categories[category]}?api_key=${API_KEY}`;
      }

      const res = await fetch(url);
      const data = await res.json();
      setMovies(data.results || []);
    };

    fetchMovies();
  }, [category, debouncedQuery]);

  return (
    <div className="min-h-screen text-white px-6 py-8">
      <h1 className="text-3xl font-bold mb-6 text-center text-black">Movie Explorer</h1>

      {/* Category Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-6">
        {Object.keys(categories).map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-md transition ${
              category === cat
                ? "bg-blue-600"
                : "bg-gray-700 hover:bg-gray-600"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search for a movie..."
          className="w-full md:w-1/2 px-4 py-2 rounded-md text-black border"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {/* Movie Grid */}
      {movies.length > 0 ? (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="bg-gray-800 rounded-md overflow-hidden shadow hover:scale-105 transition"
            >
              <img
                src={
                  movie.poster_path
                    ? `${IMG_URL}${movie.poster_path}`
                    : "https://via.placeholder.com/500x750?text=No+Image"
                }
                alt={movie.title}
                className="w-full h-80 object-cover"
              />
              <div className="p-4">
                <h2 className="text-lg font-semibold truncate">
                  {movie.title}
                </h2>
                <p className="text-sm text-gray-400">
                  {movie.release_date?.slice(0, 4) || "N/A"}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-400">No movies found.</p>
      )}
    </div>
  );
}
