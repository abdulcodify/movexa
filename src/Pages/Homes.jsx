import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

const Homes = () => {

    const [activeSlide, setActiveSlide] = useState(0);
    const [featuredMovies, setFeaturedMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchFeaturedMovies = async () => {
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
                setFeaturedMovies(data.results.slice(0, 7));

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchFeaturedMovies();
    }, []);

    useEffect(() => {
        if (featuredMovies.length === 0) return;

        const interval = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % featuredMovies.length);
        }, 3000);

        return () => clearInterval(interval);
    }, [featuredMovies.length]);

    const currentMovie = featuredMovies[activeSlide];

    return (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 px-5 sm:px-8 md:px-12 lg:px-20 py-12 md:py-16 items-center min-h-[calc(100vh-80px)]">

            <div className="max-w-2xl">

                <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold text-white leading-tight tracking-tight">
                    Discover Your Next Favourite{" "}
                    <span className="text-purple-500">Movies.</span>
                </h1>

                <p className="mt-5 md:mt-6 text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed max-w-lg">
                    Explore thousands of movies and find stories worth watching.
                </p>

                <Link
                    to="/movies"
                    className="inline-flex items-center gap-3 mt-7 rounded-full bg-purple-700 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-bold text-white hover:bg-purple-800 hover:scale-105 transition duration-300"
                >
                    Explore Movies
                    <ArrowRight size={22} />
                </Link>

            </div>

            <div className="relative w-full h-100 sm:h-120 lg:h-137.5 overflow-hidden rounded-2xl bg-black">

                {loading ? (
                    <div className="absolute inset-0 flex items-center justify-center text-white">
                        Loading Movies...
                    </div>
                ) : error ? (
                    <div className="absolute inset-0 flex items-center justify-center text-red-400 px-5 text-center">
                        {error}
                    </div>
                ) : currentMovie ? (
                    <div
                        key={currentMovie.id}
                        className="absolute inset-0 animate-[slideIn_0.7s_ease]"
                    >
                        <img
                            src={`https://image.tmdb.org/t/p/original${currentMovie.backdrop_path}`}
                            alt={currentMovie.title}
                            className="absolute inset-0 w-full h-full object-cover"
                        />

                        <div className="absolute inset-0 bg-linear-to-t from-[#090910] via-black/30 to-transparent" />

                        <div className="absolute bottom-0 left-0 w-full p-5 sm:p-7 md:p-9">

                            <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-purple-400">
                                Featured Movie
                            </span>

                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mt-3">
                                {currentMovie.title}
                            </h2>

                            <p className="text-gray-300 text-sm md:text-base mt-3 max-w-md leading-relaxed line-clamp-3">
                                {currentMovie.overview}
                            </p>

                            <div className="flex flex-wrap items-center gap-4 mt-5">

                                <span className="bg-yellow-400/15 border border-yellow-400/30 text-yellow-400 px-3 py-2 rounded-lg text-sm font-semibold">
                                    ⭐ {currentMovie.vote_average.toFixed(1)} / 10
                                </span>

                                <Link
                                    to="/movies"
                                    className="text-white text-sm sm:text-base font-semibold hover:text-purple-400 transition"
                                >
                                    Explore Movie →
                                </Link>

                            </div>

                        </div>
                    </div>
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-white">
                        No Movies Available
                    </div>
                )}

                {!loading && !error && featuredMovies.length > 0 && (
                    <div className="absolute bottom-5 right-5 sm:right-8 flex items-center gap-2 z-10">
                        {featuredMovies.map((movie, index) => (
                            <button
                                key={movie.id}
                                onClick={() => setActiveSlide(index)}
                                className={`h-2.5 rounded-full transition-all duration-300 ${
                                    activeSlide === index
                                        ? "w-7 bg-purple-500"
                                        : "w-2.5 bg-gray-400 hover:bg-white"
                                }`}
                                aria-label={`Go to ${movie.title}`}
                            />
                        ))}
                    </div>
                )}

            </div>

        </section>
    );
};

export default Homes;
