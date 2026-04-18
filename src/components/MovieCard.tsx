import { Star } from 'lucide-react';
import { getPosterUrl } from '../lib/tmdb';
import type { Movie } from '../types';

interface Props {
  movie: Movie;
  onClick: (movie: Movie) => void;
}

export function MovieCard({ movie, onClick }: Props) {
  const posterUrl = getPosterUrl(movie.poster_path, 'w342');
  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : null;

  return (
    <button
      onClick={() => onClick(movie)}
      className="group bg-slate-800/60 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-600 rounded-2xl overflow-hidden flex gap-4 text-left transition-all duration-200 hover:shadow-xl hover:shadow-black/30 hover:-translate-y-0.5"
    >
      <div className="w-20 flex-shrink-0 bg-slate-700/50">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full min-h-[80px] flex items-center justify-center text-slate-600">
            <span className="text-2xl">🎬</span>
          </div>
        )}
      </div>
      <div className="py-3 pr-4 flex flex-col justify-center gap-1 min-w-0">
        <h3 className="text-white font-semibold text-sm leading-snug line-clamp-2 group-hover:text-amber-300 transition-colors">
          {movie.title}
        </h3>
        {movie.title !== movie.original_title && (
          <p className="text-slate-500 text-xs line-clamp-1">{movie.original_title}</p>
        )}
        <div className="flex items-center gap-3 mt-1">
          {year && <span className="text-slate-400 text-xs">{year}</span>}
          {movie.vote_average > 0 && (
            <span className="flex items-center gap-1 text-amber-400 text-xs">
              <Star size={11} fill="currentColor" />
              {movie.vote_average.toFixed(1)}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
