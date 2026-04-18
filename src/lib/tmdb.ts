import type { SearchResponse, WatchProvidersResponse, MovieDetail } from '../types';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
export const IMAGE_BASE = 'https://image.tmdb.org/t/p';

export const getPosterUrl = (path: string | null, size = 'w500') =>
  path ? `${IMAGE_BASE}/${size}${path}` : null;

export const getBackdropUrl = (path: string | null, size = 'w1280') =>
  path ? `${IMAGE_BASE}/${size}${path}` : null;

export async function searchMovies(query: string, page = 1): Promise<SearchResponse> {
  const res = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&language=ja-JP&page=${page}&include_adult=false`
  );
  if (!res.ok) throw new Error('検索に失敗しました');
  return res.json();
}

export async function getMovieDetail(id: number): Promise<MovieDetail> {
  const res = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=ja-JP`
  );
  if (!res.ok) throw new Error('映画情報の取得に失敗しました');
  return res.json();
}

export async function getWatchProviders(id: number): Promise<WatchProvidersResponse> {
  const res = await fetch(
    `${BASE_URL}/movie/${id}/watch/providers?api_key=${API_KEY}`
  );
  if (!res.ok) throw new Error('配信情報の取得に失敗しました');
  return res.json();
}

export const COUNTRY_LABELS: Record<string, string> = {
  JP: '日本',
  US: 'アメリカ',
  GB: 'イギリス',
  FR: 'フランス',
  DE: 'ドイツ',
  KR: '韓国',
  CA: 'カナダ',
  AU: 'オーストラリア',
};

export const PROVIDER_CATEGORIES: Record<string, string> = {
  flatrate: 'サブスク配信',
  free: '無料配信',
  rent: 'レンタル',
  buy: '購入',
};
