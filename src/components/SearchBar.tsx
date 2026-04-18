import { useRef } from 'react';
import { Search, X, Loader2 } from 'lucide-react';

interface Props {
  query: string;
  loading: boolean;
  onChange: (q: string) => void;
  onClear: () => void;
}

export function SearchBar({ query, loading, onChange, onClear }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative flex items-center group">
        <div className="absolute left-4 text-slate-400 transition-colors group-focus-within:text-amber-400">
          {loading ? (
            <Loader2 size={20} className="animate-spin" />
          ) : (
            <Search size={20} />
          )}
        </div>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          placeholder="映画タイトルを入力..."
          className="w-full bg-slate-800/80 border border-slate-700 focus:border-amber-400/70 focus:bg-slate-800 text-white placeholder-slate-500 rounded-2xl pl-12 pr-12 py-4 text-lg outline-none transition-all duration-200 shadow-lg shadow-black/20"
        />
        {query && (
          <button
            onClick={() => {
              onClear();
              inputRef.current?.focus();
            }}
            className="absolute right-4 text-slate-500 hover:text-slate-300 transition-colors"
          >
            <X size={20} />
          </button>
        )}
      </div>
    </div>
  );
}
