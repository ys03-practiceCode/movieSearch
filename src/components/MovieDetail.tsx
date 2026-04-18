import { useState } from 'react';
import { X, Star, Clock, Calendar, Loader2, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { getBackdropUrl, getPosterUrl } from '../lib/tmdb';
import { useWatchProviders } from '../hooks/useWatchProviders';
import { ProviderSection } from './ProviderSection';
import type { Movie } from '../types';

interface Props {
  movie: Movie;
  onClose: () => void;
}

export function MovieDetail({ movie, onClose }: Props) {
  const { providers, detail, loading, error } = useWatchProviders(movie.id);
  const [selectedCountry, setSelectedCountry] = useState('JP');
  const [overviewExpanded, setOverviewExpanded] = useState(false);

  const backdropUrl = getBackdropUrl(movie.backdrop_path);
  const posterUrl = getPosterUrl(movie.poster_path, 'w342');
  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : null;
  const runtime = detail?.runtime;
  const overview = detail?.overview || movie.overview;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/60 rounded-3xl overflow-hidden shadow-2xl shadow-black/60 max-h-[90vh] flex flex-col">
        <div className="relative h-48 flex-shrink-0 overflow-hidden bg-slate-800">
          {backdropUrl ? (
            <>
              <img
                src={backdropUrl}
                alt=""
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
            </>
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900" />
          )}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="overflow-y-auto flex-1">
          <div className="px-6 -mt-16 pb-6 space-y-5">
            <div className="flex gap-4">
              {posterUrl && (
                <div className="w-24 flex-shrink-0 rounded-xl overflow-hidden shadow-lg ring-2 ring-slate-700">
                  <img src={posterUrl} alt={movie.title} className="w-full" />
                </div>
              )}
              <div className="pt-16 flex flex-col gap-1">
                <h2 className="text-white font-bold text-xl leading-tight">{movie.title}</h2>
                {movie.title !== movie.original_title && (
                  <p className="text-slate-500 text-sm">{movie.original_title}</p>
                )}
                <div className="flex flex-wrap items-center gap-3 mt-2">
                  {year && (
                    <span className="flex items-center gap-1.5 text-slate-400 text-sm">
                      <Calendar size={13} /> {year}
                    </span>
                  )}
                  {runtime && runtime > 0 && (
                    <span className="flex items-center gap-1.5 text-slate-400 text-sm">
                      <Clock size={13} /> {runtime}分
                    </span>
                  )}
                  {movie.vote_average > 0 && (
                    <span className="flex items-center gap-1.5 text-amber-400 text-sm font-medium">
                      <Star size={13} fill="currentColor" /> {movie.vote_average.toFixed(1)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {detail?.genres && detail.genres.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {detail.genres.map((g) => (
                  <span
                    key={g.id}
                    className="px-2.5 py-1 rounded-full text-xs bg-slate-800 text-slate-400 border border-slate-700"
                  >
                    {g.name}
                  </span>
                ))}
              </div>
            )}

            {overview && (
              <div>
                <p className={`text-slate-400 text-sm leading-relaxed ${overviewExpanded ? '' : 'line-clamp-3'}`}>
                  {overview}
                </p>
                {overview.length > 200 && (
                  <button
                    onClick={() => setOverviewExpanded(!overviewExpanded)}
                    className="mt-1 flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {overviewExpanded ? <><ChevronUp size={13} /> 閉じる</> : <><ChevronDown size={13} /> 続きを読む</>}
                  </button>
                )}
              </div>
            )}

            <div className="border-t border-slate-800 pt-5">
              <h3 className="text-white font-semibold mb-4">配信サービス</h3>

              {loading && (
                <div className="flex items-center justify-center py-10 gap-3 text-slate-500">
                  <Loader2 size={20} className="animate-spin" />
                  <span className="text-sm">読み込み中...</span>
                </div>
              )}

              {error && (
                <div className="flex items-center gap-2 text-rose-400 text-sm py-4">
                  <AlertCircle size={16} /> {error}
                </div>
              )}

              {!loading && !error && providers && (
                <ProviderSection
                  results={providers.results}
                  selectedCountry={selectedCountry}
                  onCountryChange={setSelectedCountry}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
