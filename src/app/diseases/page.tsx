'use client';

import { useState } from 'react';
import { diseases, Disease, searchDiseases, getDiseasesByCategory } from '@/data/diseases';
import { toggleBookmark, isBookmarked } from '@/lib/storage';

function DiseaseDetail({ disease, onBack }: { disease: Disease; onBack: () => void }) {
  const [bookmarked, setBookmarked] = useState(isBookmarked(disease.id));

  const handleBookmark = () => {
    toggleBookmark({ id: disease.id, type: 'disease', title: disease.tamilName, date: Date.now() });
    setBookmarked(!bookmarked);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="text-sm text-siddha-600 font-medium tap-target">← Back</button>
        <button onClick={handleBookmark} className="text-xl tap-target">{bookmarked ? '⭐' : '☆'}</button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 space-y-5">
        <div>
          <h2 className="text-xl font-bold text-siddha-800">{disease.tamilName}</h2>
          <p className="text-sm text-gray-500">{disease.englishName}</p>
          <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full mt-1 inline-block">{disease.category}</span>
        </div>

        <Section title="🔍 Nidanam (Causes)" items={disease.nidanam} color="red" />
        <Section title="📋 Kurikunam (Symptoms)" items={disease.kurikunam} color="orange" />
        <Section title="💊 Maruthuvam (Treatment)" items={disease.maruthuvam} color="green" />
        <Section title="✅ Pathiyam (Do's)" items={disease.pathiyam} color="blue" />
        <Section title="❌ Apathiyam (Don'ts)" items={disease.apathiyam} color="gray" />
      </div>
    </div>
  );
}

function Section({ title, items, color }: { title: string; items: string[]; color: string }) {
  const bgMap: Record<string, string> = {
    red: 'bg-red-50 border-red-100',
    orange: 'bg-orange-50 border-orange-100',
    green: 'bg-green-50 border-green-100',
    blue: 'bg-blue-50 border-blue-100',
    gray: 'bg-gray-50 border-gray-100',
  };

  return (
    <div className={`rounded-xl border p-3 ${bgMap[color] || bgMap.gray}`}>
      <h3 className="text-sm font-semibold text-gray-700 mb-2">{title}</h3>
      <ul className="space-y-1">
        {items.map((item, i) => (
          <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
            <span className="text-xs mt-1 text-gray-400">•</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function DiseasesPage() {
  const [query, setQuery] = useState('');
  const [selectedDisease, setSelectedDisease] = useState<Disease | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('all');

  if (selectedDisease) {
    return (
      <div className="px-4 pt-6 pb-24">
        <DiseaseDetail disease={selectedDisease} onBack={() => setSelectedDisease(null)} />
      </div>
    );
  }

  const categories = Array.from(new Set(diseases.map((d) => d.category)));
  let filtered = query ? searchDiseases(query) : diseases;
  if (filterCategory !== 'all') {
    filtered = filtered.filter((d) => d.category === filterCategory);
  }

  return (
    <div className="px-4 pt-6 pb-24 space-y-4">
      <h1 className="text-xl font-bold text-siddha-800">🏥 Disease Cards</h1>
      <p className="text-sm text-gray-500">Diagnosis and treatment cards with Nidanam, Kurikunam, Maruthuvam</p>

      <div className="relative">
        <input
          type="text"
          placeholder="Search diseases, symptoms, treatments..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 pl-10 text-sm focus:outline-none focus:border-siddha-400 focus:ring-1 focus:ring-siddha-200"
        />
        <span className="absolute left-3 top-3.5 text-gray-400">🔍</span>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        <button
          onClick={() => setFilterCategory('all')}
          className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
            filterCategory === 'all' ? 'bg-siddha-600 text-white' : 'bg-gray-100 text-gray-600'
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
              filterCategory === cat ? 'bg-siddha-600 text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {filtered.map((disease) => (
          <button
            key={disease.id}
            onClick={() => setSelectedDisease(disease)}
            className="w-full bg-white rounded-xl border border-gray-100 p-4 tap-target text-left hover:bg-gray-50 active:scale-[0.98] transition-all"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="font-semibold text-sm text-gray-800">{disease.tamilName}</div>
                <div className="text-xs text-gray-500">{disease.englishName}</div>
              </div>
              <span className="text-[10px] bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full">{disease.category}</span>
            </div>
            <div className="flex flex-wrap gap-1 mt-2">
              {disease.maruthuvam.slice(0, 2).map((m) => (
                <span key={m} className="text-[10px] bg-green-50 text-green-600 px-1.5 py-0.5 rounded">{m}</span>
              ))}
            </div>
          </button>
        ))}
        {filtered.length === 0 && (
          <p className="text-center text-sm text-gray-400 py-8">No diseases found</p>
        )}
      </div>
    </div>
  );
}
