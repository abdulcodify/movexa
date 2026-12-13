import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const MoviesDetails = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchMovieDetails = async () => {
            try {
                const response = await fetch(
                    `https://api.themoviedb.org/3/movie/${id}`,
                    {
                        headers: {
                            accept: "application/json",
                            Authorization: `Bearer ${import.meta.env.VITE_TMDB_ACCESS_TOKEN}`
                        }
                    }
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch movie details");
                }

                const data = await response.json();
                setMovie(data);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchMovieDetails();

    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-white">
                Loading movie details...
            </div>
        );
    }

    if (error || !movie) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-5 px-5 text-center">
                <p className="text-red-400 text-lg">
                    {error || "Movie not found!"}
                </p>

                <button
                    onClick={() => navigate(-1)}
                    className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded-lg transition"
                >
                    ← Go Back
                </button>
            </div>
        );
    }

    return (
        <section className="relative min-h-screen bg-[#0b0b14] pb-16 overflow-hidden">

            <img
                src={movie.backdrop_path
                    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
                    : movie.poster_path
                        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                        : ""
                }
                alt={movie.title}
                className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-linear-to-r from-[#0b0b14] via-[#0b0b14]/85 to-[#0b0b14]/40" />

            <div className="relative z-10 px-5 sm:px-8 md:px-12 lg:px-20 pt-10 md:pt-16">

                <button
                    onClick={() => navigate(-1)}
                    className="mb-8 flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold px-5 sm:px-6 py-3 rounded-lg transition"
                >
                    ← Back
                </button>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 items-start">

                    <div className="flex justify-center md:justify-start">
                        <img
                            src={movie.poster_path
                                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                                : "https://placehold.co/500x750/1b1b2a/ffffff?text=No+Poster"
                            }
                            alt={movie.title}
                            className="w-full max-w-xs sm:max-w-sm rounded-2xl shadow-2xl"
                        />
                    </div>

                    <div className="md:col-span-2">

                        <p className="text-purple-400 text-sm sm:text-base font-semibold tracking-widest uppercase">
                            Movie Details
                        </p>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-3">
                            {movie.title}
                        </h1>

                        {movie.tagline && (
                            <p className="text-gray-300 text-base sm:text-lg mt-3 italic">
                                {movie.tagline}
                            </p>
                        )}

                        <div className="flex flex-wrap gap-2 mt-6">
                            {movie.genres.map((genre) => (
                                <span
                                    key={genre.id}
                                    className="bg-purple-600/20 border border-purple-500/30 text-purple-300 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm"
                                >
                                    {genre.name}
                                </span>
                            ))}
                        </div>

                        <div className="flex flex-wrap gap-6 sm:gap-8 mt-8">

                            <div>
                                <p className="text-yellow-400 text-lg sm:text-xl font-bold">
                                    ★ {movie.vote_average.toFixed(1)}/10
                                </p>
                                <p className="text-gray-400 text-sm">
                                    TMDB Rating
                                </p>
                            </div>

                            <div>
                                <p className="text-white font-semibold">
                                    {movie.release_date || "N/A"}
                                </p>
                                <p className="text-gray-400 text-sm">
                                    Release Date
                                </p>
                            </div>

                            <div>
                                <p className="text-white font-semibold">
                                    {movie.runtime ? `${movie.runtime} min` : "N/A"}
                                </p>
                                <p className="text-gray-400 text-sm">
                                    Runtime
                                </p>
                            </div>

                        </div>

                        <div className="mt-8 sm:mt-10 max-w-2xl">

                            <h2 className="text-xl sm:text-2xl font-bold text-white">
                                About This Movie
                            </h2>

                            <p className="text-gray-300 text-sm sm:text-base leading-7 mt-4">
                                {movie.overview || "No overview available."}
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default MoviesDetails;
