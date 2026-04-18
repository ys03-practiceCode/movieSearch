import { useState, useEffect } from 'react';
import { getWatchProviders, getMovieDetail } from '../lib/tmdb';
import type { WatchProvidersResponse, MovieDetail } from '../types';

export function useWatchProviders(movieId: number | null) {
  const [providers, setProviders] = useState<WatchProvidersResponse | null>(null);
  const [detail, setDetail] = useState<MovieDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!movieId) {
      setProviders(null);
      setDetail(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    Promise.all([getWatchProviders(movieId), getMovieDetail(movieId)])
      .then(([prov, det]) => {
        if (!cancelled) {
          setProviders(prov);
          setDetail(det);
        }
      })
      .catch(() => {
        if (!cancelled) setError('データの取得に失敗しました');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [movieId]);

  return { providers, detail, loading, error };
}
