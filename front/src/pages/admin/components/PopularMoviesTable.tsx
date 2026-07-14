import { motion, type Variants } from "framer-motion";
import { Star, ArrowUpRight } from "lucide-react";

type MovieItem = {
  id: number;
  title: string;
  country: string;
  ratingAvg: number;
  duration: string;
  releaseDate: string;
};

type PopularMoviesTableProps = {
  movies: MovieItem[];
};

export const PopularMoviesTable = ({ movies }: PopularMoviesTableProps) => {
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeInOut" },
    },
  };

  return (
    <motion.div className="movies-panel glass-panel" variants={itemVariants}>
      <div className="panel-header-row">
        <div>
          <h2 className="panel-title">Popular Movies</h2>
          <p className="panel-subtitle">Top performing titles this week</p>
        </div>
        <button className="panel-link">
          View catalog <ArrowUpRight size={14} />
        </button>
      </div>
      <div className="movies-table-wrapper">
        <table className="movies-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Country</th>
              <th>Average Rating</th>
              <th>Duration</th>
              <th>Release Date</th>
            </tr>
          </thead>
          <tbody>
            {movies.map((movie) => (
              <tr key={movie.id}>
                <td className="movie-rank">{movie.id}</td>
                <td className="movie-title-cell">{movie.title}</td>
                <td className="movie-country">{movie.country}</td>
                <td>
                  <span className="rating-badge">
                    <Star size={11} />
                    {movie.ratingAvg}
                  </span>
                </td>
                <td className="movie-duration">{movie.duration}</td>
                <td className="movie-date">
                  <span className={`trend-indicator ${movie.releaseDate}`}>
                    {new Date(movie.releaseDate).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                    })}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};
