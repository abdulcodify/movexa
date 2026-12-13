import { useState, useEffect } from "react";
import { Search, LoaderCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Movies = () => {

    const [search, setSearch] = useState("");
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const response = await fetch(
                    "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",
                    {
                        headers: {
                            accept: "application/json",
                            Authorization: `Bearer ${import.meta.env.VITE_TMDB_ACCESS_TOKEN}`
                        }
                    }
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch movies");
                }

                const data = await response.json();
                setMovies(data.results);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchMovies();
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();

        const query = search.trim();
        if (!query) return;

        try {
            setLoading(true);
            setError("");

            const response = await fetch(
                `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}`,
                {
                    headers: {
                        accept: "application/json",
                        Authorization: `Bearer ${import.meta.env.VITE_TMDB_ACCESS_TOKEN}`
                    }
                }
            );

            if (!response.ok) {
                throw new Error("Failed to search movies");
            }

            const data = await response.json();
            setMovies(data.results);

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="min-h-screen px-5 sm:px-8 md:px-12 lg:px-20 pt-16 md:pt-20 pb-16">

            <div className="mb-8 md:mb-10">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
                    Explore <span className="text-purple-600">Movies</span>
                </h1>

                <p className="text-gray-400 mt-3 text-base sm:text-lg">
                    Discover movies and find your next favourite story.
                </p>
            </div>

            <form
                onSubmit={handleSearch}
                className="flex items-center max-w-2xl bg-[#1b1b2a] border border-gray-800 rounded-2xl p-2 focus-within:border-purple-500 transition"
            >
                <Search size={22} className="text-gray-500 shrink-0 mx-2" />

                <input
                    type="text"
                    placeholder="Search movies, titles..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full min-w-0 bg-transparent py-3 text-white placeholder:text-gray-500 outline-none text-sm sm:text-base"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-purple-600 hover:bg-purple-700 disabled:opacity-60 text-white font-semibold px-4 sm:px-7 py-3 rounded-xl transition text-sm sm:text-base"
                >
                    Search
                </button>
            </form>

            <p className="text-gray-500 text-sm mt-3 ml-2">
                Find your favourite movies and discover new stories.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6 mt-10 md:mt-15">

                {loading ? (
                    <div className="col-span-full flex items-center justify-center gap-3 py-16 text-white">
                        <LoaderCircle size={25} className="animate-spin text-purple-500" />
                        Loading movies...
                    </div>
                ) : error ? (
                    <p className="text-red-400 col-span-full text-center py-16">
                        {error}
                    </p>
                ) : movies.length > 0 ? (
                    movies.map((movie) => (
                        <div
                            key={movie.id}
                            className="bg-[#1b1b2a] rounded-xl overflow-hidden hover:scale-[1.03] transition duration-300"
                        >
                            <img
                                src={movie.poster_path
                                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                                    : "https://placehold.co/500x750/1b1b2a/ffffff?text=No+Poster"
                                }
                                alt={movie.title}
                                className="w-full aspect-2/3 object-cover"
                            />

                            <div className="p-3 sm:p-4">
                                <h2 className="text-white text-sm sm:text-base md:text-lg font-semibold line-clamp-1">
                                    {movie.title}
                                </h2>

                                <div className="flex justify-between items-center gap-2 mt-2">
                                    <span className="text-gray-400 text-xs sm:text-sm">
                                        {movie.release_date?.slice(0, 4) || "N/A"}
                                    </span>

                                    <span className="text-yellow-400 text-xs sm:text-sm">
                                        ★ {movie.vote_average?.toFixed(1) || "N/A"}
                                    </span>
                                </div>

                                <Link
                                    to={`/movies/${movie.id}`}
                                    className="flex items-center justify-center gap-1 sm:gap-2 bg-purple-600 hover:bg-purple-700 text-white text-xs sm:text-sm font-semibold py-2 px-2 rounded-lg mt-4 transition"
                                >
                                    View Details
                                    <ArrowRight size={16} />
                                </Link>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-400 text-lg col-span-full text-center py-16">
                        No movies found. Try another search!
                    </p>
                )}

            </div>
        </section>
    );
};

export default Movies;
