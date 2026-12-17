'use client';

import { useState } from 'react';
import { drugs, Drug, searchDrugs } from '@/data/drugs';
import { toggleBookmark, isBookmarked } from '@/lib/storage';

function DrugDetail({ drug, onBack }: { drug: Drug; onBack: () => void }) {
  const [bookmarked, setBookmarked] = useState(isBookmarked(drug.id));

  const handleBookmark = () => {
    toggleBookmark({ id: drug.id, type: 'drug', title: drug.tamilName, date: Date.now() });
    setBookmarked(!bookmarked);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="text-sm text-siddha-600 font-medium tap-target">
          ← Back
        </button>
        <button onClick={handleBookmark} className="text-xl tap-target">
          {bookmarked ? '⭐' : '☆'}
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 space-y-4">
        <div>
          <h2 className="text-xl font-bold text-siddha-800">{drug.tamilName}</h2>
          <p className="text-sm text-gray-500 italic">{drug.botanicalName}</p>
          <p className="text-sm text-gray-600">{drug.englishName}</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <InfoBadge label="Family" value={drug.family} />
          <InfoBadge label="Part Used" value={drug.partUsed} />
        </div>

        <div className="bg-siddha-50 rounded-xl p-4 space-y-2">
          <h3 className="text-sm font-semibold text-siddha-700">Pharmacology (Gunapadam)</h3>
          <div className="grid grid-cols-1 gap-2 text-sm">
            <div><span className="font-medium text-gray-600">Suvai (Taste):</span> <span className="text-gray-800">{drug.suvai}</span></div>
            <div><span className="font-medium text-gray-600">Thanmai (Potency):</span> <span className="text-gray-800">{drug.thanmai}</span></div>
            <div><span className="font-medium text-gray-600">Pirivu (Post-digestive):</span> <span className="text-gray-800">{drug.pirivu}</span></div>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Seikai (Actions)</h3>
          <div className="flex flex-wrap gap-1.5">
            {drug.seikai.map((s) => (
              <span key={s} className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full border border-green-200">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Uses</h3>
          <div className="flex flex-wrap gap-1.5">
            {drug.uses.map((u) => (
              <span key={u} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full border border-blue-200">
                {u}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Formulations</h3>
          <div className="flex flex-wrap gap-1.5">
            {drug.formulations.map((f) => (
              <span key={f} className="text-xs bg-earth-50 text-earth-700 px-2 py-1 rounded-full border border-earth-200">
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoBadge({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-gray-50 rounded-lg p-2.5">
      <div className="text-[10px] text-gray-400 uppercase tracking-wide">{label}</div>
      <div className="text-sm font-medium text-gray-700 mt-0.5">{value}</div>
    </div>
  );
}

export default function DrugsPage() {
  const [query, setQuery] = useState('');
  const [selectedDrug, setSelectedDrug] = useState<Drug | null>(null);
  const [filterThanmai, setFilterThanmai] = useState<string>('all');

  if (selectedDrug) {
    return (
      <div className="px-4 pt-6 pb-24">
        <DrugDetail drug={selectedDrug} onBack={() => setSelectedDrug(null)} />
      </div>
    );
  }

  let filtered = query ? searchDrugs(query) : drugs;
  if (filterThanmai !== 'all') {
    filtered = filtered.filter((d) => d.thanmai.toLowerCase().includes(filterThanmai));
  }

  return (
    <div className="px-4 pt-6 pb-24 space-y-4">
      <h1 className="text-xl font-bold text-siddha-800">🌿 Drug Database</h1>
      <p className="text-sm text-gray-500">{drugs.length} Siddha drugs with Gunapadam details</p>

      {/* Search */}
      <div className="relative">
        <input
          type="text"
          placeholder="Search by name, use, action..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 pl-10 text-sm focus:outline-none focus:border-siddha-400 focus:ring-1 focus:ring-siddha-200"
        />
        <span className="absolute left-3 top-3.5 text-gray-400">🔍</span>
      </div>

      {/* Thanmai Filter */}
      <div className="flex gap-2">
        {['all', 'veppam', 'thatpam'].map((t) => (
          <button
            key={t}
            onClick={() => setFilterThanmai(t)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              filterThanmai === t
                ? 'bg-siddha-600 text-white'
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            {t === 'all' ? 'All' : t === 'veppam' ? '🔥 Hot (Veppam)' : '❄️ Cold (Thatpam)'}
          </button>
        ))}
      </div>

      {/* Drug List */}
      <div className="space-y-2">
        {filtered.map((drug) => (
          <button
            key={drug.id}
            onClick={() => setSelectedDrug(drug)}
            className="w-full bg-white rounded-xl border border-gray-100 p-4 tap-target text-left hover:bg-gray-50 active:scale-[0.98] transition-all"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="font-semibold text-sm text-gray-800">{drug.tamilName}</div>
                <div className="text-xs text-gray-500 italic">{drug.botanicalName}</div>
              </div>
              <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                {drug.family}
              </span>
            </div>
            <div className="flex flex-wrap gap-1 mt-2">
              {drug.seikai.slice(0, 3).map((s) => (
                <span key={s} className="text-[10px] bg-green-50 text-green-600 px-1.5 py-0.5 rounded">
                  {s}
                </span>
              ))}
            </div>
          </button>
        ))}
        {filtered.length === 0 && (
          <p className="text-center text-sm text-gray-400 py-8">No drugs found for &ldquo;{query}&rdquo;</p>
        )}
      </div>
    </div>
  );
}
