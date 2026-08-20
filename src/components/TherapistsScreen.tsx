import { useState, useMemo } from 'react';
import { useApp } from '@/store';
import { therapists, allSpecialties } from '@/data';
import { Avatar, Stars, Badge, Card } from '@/components/ui';
import { Button } from '@/components/Button';
import { Search, SlidersHorizontal, X, Check, BadgeCheck as Verify } from '@/components/Icons';

type SortKey = 'rating' | 'experience' | 'priceLow' | 'priceHigh';

export function TherapistsScreen() {
  const { selectTherapist, favoriteIds, toggleFavorite } = useApp();
  const [query, setQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(100);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState<SortKey>('rating');

  const filtered = useMemo(() => {
    let list = therapists.filter((t) => {
      const matchesQuery = query === '' || t.name.toLowerCase().includes(query.toLowerCase()) || t.specialties.some((s) => s.toLowerCase().includes(query.toLowerCase()));
      const matchesSpec = selectedSpecialties.length === 0 || selectedSpecialties.some((s) => t.specialties.includes(s));
      const matchesPrice = t.pricePerSession <= maxPrice;
      const matchesRating = t.rating >= minRating;
      return matchesQuery && matchesSpec && matchesPrice && matchesRating;
    });
    list = [...list].sort((a, b) => {
      if (sort === 'rating') return b.rating - a.rating;
      if (sort === 'experience') return b.experienceYears - a.experienceYears;
      if (sort === 'priceLow') return a.pricePerSession - b.pricePerSession;
      return b.pricePerSession - a.pricePerSession;
    });
    return list;
  }, [query, selectedSpecialties, maxPrice, minRating, sort]);

  const toggleSpec = (s: string) =>
    setSelectedSpecialties((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  const clearFilters = () => {
    setSelectedSpecialties([]);
    setMaxPrice(100);
    setMinRating(0);
    setSort('rating');
  };

  const activeFilterCount = selectedSpecialties.length + (maxPrice < 100 ? 1 : 0) + (minRating > 0 ? 1 : 0);

  return (
    <div className="pb-4">
      {/* Search bar */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-xl px-5 pt-12 pb-3 border-b border-ink-100">
        <h1 className="text-xl font-bold text-ink-900 font-display mb-3">Find a therapist</h1>
        <div className="flex items-center gap-2.5">
          <div className="flex-1 flex items-center gap-2.5 h-12 px-4 rounded-2xl bg-ink-50 border border-ink-200 focus-within:border-primary-400 focus-within:bg-white transition">
            <Search className="w-5 h-5 text-ink-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Name or specialty..."
              className="flex-1 bg-transparent outline-none text-[15px] text-ink-800 placeholder:text-ink-400"
            />
            {query && (
              <button onClick={() => setQuery('')}><X className="w-4 h-4 text-ink-400" /></button>
            )}
          </div>
          <button
            onClick={() => setShowFilters(true)}
            className="relative w-12 h-12 rounded-2xl bg-primary-600 flex items-center justify-center active:scale-95 transition"
          >
            <SlidersHorizontal className="w-5 h-5 text-white" />
            {activeFilterCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-error-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center ring-2 ring-white">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Sort chips */}
        <div className="flex gap-2 mt-3 overflow-x-auto no-scrollbar">
          {([
            { k: 'rating', l: 'Top rated' },
            { k: 'experience', l: 'Most experienced' },
            { k: 'priceLow', l: 'Price: low to high' },
            { k: 'priceHigh', l: 'Price: high to low' },
          ] as { k: SortKey; l: string }[]).map((s) => (
            <button
              key={s.k}
              onClick={() => setSort(s.k)}
              className={`shrink-0 px-3.5 h-9 rounded-full text-xs font-semibold transition ${sort === s.k ? 'bg-primary-600 text-white' : 'bg-ink-100 text-ink-600'}`}
            >
              {s.l}
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 pt-4">
        <p className="text-xs text-ink-500 mb-3">{filtered.length} therapists available</p>

        <div className="space-y-3">
          {filtered.map((t) => (
            <Card key={t.id} className="p-4 animate-fade-up" onClick={() => selectTherapist(t.id)}>
              <div className="flex gap-3.5">
                <div className="relative shrink-0">
                  <Avatar src={t.avatar} name={t.name} size={64} />
                  {t.verified && (
                    <span className="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm">
                      <Verify className="w-4 h-4 text-primary-600" />
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-bold text-ink-900 truncate font-display">{t.name}</p>
                      <p className="text-xs text-ink-500 truncate">{t.title}</p>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleFavorite(t.id); }}
                      className="shrink-0 active:scale-90 transition"
                      aria-label="Favorite"
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill={favoriteIds.includes(t.id) ? '#ef4444' : 'none'} stroke={favoriteIds.includes(t.id) ? '#ef4444' : '#94a3b8'} strokeWidth="2">
                        <path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 00-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 000-7.8z" />
                      </svg>
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1 mt-2">
                    {t.specialties.slice(0, 2).map((s) => (
                      <Badge key={s} color="primary">{s}</Badge>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 mt-2.5 text-xs text-ink-600">
                    <span className="flex items-center gap-1">
                      <Stars rating={t.rating} size={12} />
                      <span className="font-bold">{t.rating}</span>
                      <span className="text-ink-400">({t.reviewCount})</span>
                    </span>
                    <span className="text-ink-300">·</span>
                    <span className="font-semibold">{t.experienceYears} yrs</span>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div>
                      <span className="text-lg font-extrabold text-primary-700">${t.pricePerSession}</span>
                      <span className="text-xs text-ink-400"> /session</span>
                    </div>
                    <span className="text-xs font-semibold text-success-600 bg-success-50 px-2.5 py-1.5 rounded-full">
                      {t.nextAvailable}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          ))}

          {filtered.length === 0 && (
            <div className="flex flex-col items-center py-16 text-center">
              <div className="w-16 h-16 rounded-full bg-ink-100 flex items-center justify-center">
                <Search className="w-7 h-7 text-ink-400" />
              </div>
              <p className="font-bold text-ink-800 mt-4">No therapists found</p>
              <p className="text-sm text-ink-500 mt-1">Try adjusting your filters</p>
              <Button variant="secondary" size="sm" className="mt-4" onClick={clearFilters}>Clear filters</Button>
            </div>
          )}
        </div>
      </div>

      {/* Filter sheet */}
      {showFilters && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div className="absolute inset-0 bg-ink-900/40 backdrop-blur-sm animate-fade-in" onClick={() => setShowFilters(false)} />
          <div className="relative w-full max-w-[480px] bg-white rounded-t-[2rem] max-h-[88vh] overflow-y-auto animate-fade-up pb-8">
            <div className="sticky top-0 bg-white px-5 pt-5 pb-3 flex items-center justify-between border-b border-ink-100">
              <h2 className="text-lg font-bold text-ink-900 font-display">Filters</h2>
              <button onClick={() => setShowFilters(false)} className="w-9 h-9 rounded-full bg-ink-100 flex items-center justify-center">
                <X className="w-5 h-5 text-ink-600" />
              </button>
            </div>

            <div className="px-5 pt-5 space-y-6">
              {/* Specialty */}
              <div>
                <p className="font-semibold text-ink-800 text-sm mb-3">Specialty</p>
                <div className="flex flex-wrap gap-2">
                  {allSpecialties.map((s) => (
                    <button
                      key={s}
                      onClick={() => toggleSpec(s)}
                      className={`px-3.5 h-9 rounded-full text-xs font-semibold border transition flex items-center gap-1.5 ${selectedSpecialties.includes(s) ? 'bg-primary-600 text-white border-primary-600' : 'bg-white text-ink-600 border-ink-200'}`}
                    >
                      {selectedSpecialties.includes(s) && <Check className="w-3.5 h-3.5" />}
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="font-semibold text-ink-800 text-sm">Max price / session</p>
                  <span className="text-sm font-bold text-primary-700">${maxPrice}</span>
                </div>
                <input
                  type="range"
                  min={30}
                  max={100}
                  step={5}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-ink-400 mt-1.5">
                  <span>$30</span><span>$100</span>
                </div>
              </div>

              {/* Rating */}
              <div>
                <p className="font-semibold text-ink-800 text-sm mb-3">Minimum rating</p>
                <div className="flex gap-2">
                  {[0, 4, 4.5, 4.8].map((r) => (
                    <button
                      key={r}
                      onClick={() => setMinRating(r)}
                      className={`flex-1 h-10 rounded-xl text-xs font-semibold border transition ${minRating === r ? 'bg-primary-600 text-white border-primary-600' : 'bg-white text-ink-600 border-ink-200'}`}
                    >
                      {r === 0 ? 'Any' : `${r}+ ★`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-white px-5 pt-3 pb-5 border-t border-ink-100 flex gap-3">
              <Button variant="outline" onClick={clearFilters}>Clear all</Button>
              <Button full onClick={() => setShowFilters(false)}>Show {filtered.length} results</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
