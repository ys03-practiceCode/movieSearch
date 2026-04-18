import { useState } from 'react';
import { Film, AlertCircle, Clapperboard } from 'lucide-react';
import { SearchBar } from './components/SearchBar';
import { MovieCard } from './components/MovieCard';
import { MovieDetail } from './components/MovieDetail';
import { useMovieSearch } from './hooks/useMovieSearch';
import type { Movie } from './types';

function App() {
  const { results, loading, error, query, search, clear } = useMovieSearch();
  const [selected, setSelected] = useState<Movie | null>(null);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 40% at 50% -10%, rgba(251,191,36,0.08) 0%, transparent 70%)',
        }}
      />

      <header className="relative border-b border-slate-800/60 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 py-5 flex items-center gap-3">
          <div className="p-2 bg-amber-400/10 rounded-xl">
            <Clapperboard size={22} className="text-amber-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight">StreamFinder</h1>
            <p className="text-xs text-slate-500">映画の配信サービスを検索</p>
          </div>
        </div>
      </header>

      <main className="relative max-w-4xl mx-auto px-4 py-10 space-y-8">
        <div className="text-center space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-white tracking-tight">
              どのサブスクで見られる?
            </h2>
            <p className="text-slate-400 text-sm">
              映画タイトルを入力して、配信中のサービスを確認しましょう
            </p>
          </div>
          <SearchBar query={query} loading={loading} onChange={search} onClear={clear} />
        </div>

        {error && (
          <div className="flex items-center gap-2 text-rose-400 text-sm bg-rose-400/10 border border-rose-400/20 rounded-xl px-4 py-3">
            <AlertCircle size={16} className="flex-shrink-0" />
            {error}
          </div>
        )}

        {!query && !loading && (
          <div className="text-center py-16 space-y-3">
            <div className="inline-flex p-5 bg-slate-800/50 rounded-3xl">
              <Film size={40} className="text-slate-600" />
            </div>
            <p className="text-slate-600 text-sm">映画タイトルを入力してください</p>
          </div>
        )}

        {query && !loading && results.length === 0 && !error && (
          <div className="text-center py-16 space-y-3">
            <div className="inline-flex p-5 bg-slate-800/50 rounded-3xl">
              <Film size={40} className="text-slate-600" />
            </div>
            <p className="text-slate-500 text-sm">「{query}」に一致する映画が見つかりませんでした</p>
          </div>
        )}

        {results.length > 0 && (
          <div className="space-y-3">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider pl-1">
              {results.length} 件の結果
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {results.map((movie) => (
                <MovieCard key={movie.id} movie={movie} onClick={setSelected} />
              ))}
            </div>
          </div>
        )}
      </main>

      {selected && (
        <MovieDetail movie={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}

export default App;
