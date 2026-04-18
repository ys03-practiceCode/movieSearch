import { IMAGE_BASE, PROVIDER_CATEGORIES } from '../lib/tmdb';
import type { WatchProvider } from '../types';

interface ProviderGroupProps {
  category: string;
  providers: WatchProvider[];
}

function ProviderGroup({ category, providers }: ProviderGroupProps) {
  const label = PROVIDER_CATEGORIES[category] ?? category;
  const accent =
    category === 'flatrate'
      ? 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10'
      : category === 'free'
      ? 'text-sky-400 border-sky-400/30 bg-sky-400/10'
      : category === 'rent'
      ? 'text-amber-400 border-amber-400/30 bg-amber-400/10'
      : 'text-rose-400 border-rose-400/30 bg-rose-400/10';

  return (
    <div>
      <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full border ${accent} mb-3`}>
        {label}
      </span>
      <div className="flex flex-wrap gap-3">
        {providers.map((p) => (
          <div
            key={p.provider_id}
            className="flex flex-col items-center gap-1.5 group"
            title={p.provider_name}
          >
            <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-700 ring-1 ring-slate-600 group-hover:ring-amber-400/50 transition-all">
              <img
                src={`${IMAGE_BASE}/w92${p.logo_path}`}
                alt={p.provider_name}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-slate-400 text-xs text-center max-w-[56px] leading-tight line-clamp-2 group-hover:text-slate-300 transition-colors">
              {p.provider_name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface Props {
  results: Record<string, { flatrate?: WatchProvider[]; rent?: WatchProvider[]; buy?: WatchProvider[]; free?: WatchProvider[]; link: string }>;
  selectedCountry: string;
  onCountryChange: (c: string) => void;
}

const COUNTRY_ORDER = ['JP', 'US', 'GB', 'FR', 'DE', 'KR', 'CA', 'AU'];
const COUNTRY_NAMES: Record<string, string> = {
  JP: '日本', US: 'US', GB: 'UK', FR: 'FR', DE: 'DE', KR: '韓国', CA: 'CA', AU: 'AU',
};

export function ProviderSection({ results, selectedCountry, onCountryChange }: Props) {
  const availableCountries = COUNTRY_ORDER.filter((c) => results[c]);
  const otherCountries = Object.keys(results).filter(
    (c) => !COUNTRY_ORDER.includes(c)
  );
  const allCountries = [...availableCountries, ...otherCountries];

  if (allCountries.length === 0) {
    return (
      <div className="text-center py-8 text-slate-500">
        <p className="text-sm">この映画の配信情報は見つかりませんでした</p>
      </div>
    );
  }

  const current = results[selectedCountry];
  const categoryOrder = ['flatrate', 'free', 'rent', 'buy'] as const;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {allCountries.map((c) => (
          <button
            key={c}
            onClick={() => onCountryChange(c)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              selectedCountry === c
                ? 'bg-amber-400 text-slate-900'
                : 'bg-slate-700/60 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
            }`}
          >
            {COUNTRY_NAMES[c] ?? c}
          </button>
        ))}
      </div>

      {current ? (
        <div className="space-y-5">
          {categoryOrder.map((cat) => {
            const list = current[cat];
            if (!list || list.length === 0) return null;
            return <ProviderGroup key={cat} category={cat} providers={list} />;
          })}
          {current.link && (
            <a
              href={current.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs text-slate-500 hover:text-amber-400 transition-colors"
            >
              JustWatch で詳細を見る →
            </a>
          )}
        </div>
      ) : (
        <div className="text-center py-8 text-slate-500">
          <p className="text-sm">選択した地域での配信情報はありません</p>
        </div>
      )}
    </div>
  );
}
