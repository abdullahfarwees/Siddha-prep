'use client';

import Link from 'next/link';
import { modules } from '@/data/modules';
import { getFlashcardsByModule } from '@/data/flashcards';
import { getQuestionsByModule } from '@/data/quizzes';

export default function ModuleDetailClient({ id }: { id: string }) {
  const moduleId = Number(id);
  const module = modules.find((m) => m.id === moduleId);

  if (!module) {
    return (
      <div className="px-4 pt-12 pb-24 text-center">
        <p className="text-gray-500">Module not found</p>
        <Link href="/modules" className="text-siddha-600 text-sm mt-2 inline-block">← Back to modules</Link>
      </div>
    );
  }

  const cards = getFlashcardsByModule(moduleId);
  const qs = getQuestionsByModule(moduleId);

  return (
    <div className="px-4 pt-6 pb-24 space-y-5">
      <Link href="/modules" className="text-sm text-siddha-600 font-medium tap-target">← Modules</Link>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{module.icon}</span>
          <div>
            <h1 className="text-xl font-bold text-gray-800">{module.name}</h1>
            <p className="text-sm text-gray-500">{module.tamilName}</p>
          </div>
        </div>
        <div className="flex gap-3 mt-3">
          <span className="text-xs bg-siddha-100 text-siddha-700 px-2 py-1 rounded-full font-medium">
            {module.marks} marks
          </span>
        </div>
        <p className="text-sm text-gray-600 mt-3">{module.description}</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Link
          href="/flashcards"
          className="bg-siddha-50 border border-siddha-200 rounded-xl p-4 text-center tap-target active:scale-95 transition-transform"
        >
          <div className="text-2xl mb-1">🃏</div>
          <div className="text-sm font-medium text-siddha-700">Flashcards</div>
          <div className="text-xs text-siddha-500">{cards.length} cards</div>
        </Link>
        <Link
          href="/quiz"
          className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center tap-target active:scale-95 transition-transform"
        >
          <div className="text-2xl mb-1">📝</div>
          <div className="text-sm font-medium text-blue-700">Quiz</div>
          <div className="text-xs text-blue-500">{qs.length} MCQs</div>
        </Link>
      </div>

      {cards.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Key Topics</h2>
          <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-50">
            {cards.slice(0, 8).map((card) => (
              <div key={card.id} className="px-4 py-3">
                <p className="text-sm font-medium text-gray-700">{card.front}</p>
                <p className="text-xs text-gray-400 mt-1 line-clamp-2">{card.back}</p>
              </div>
            ))}
          </div>
          {cards.length > 8 && (
            <p className="text-xs text-gray-400 text-center">+{cards.length - 8} more cards</p>
          )}
        </div>
      )}
    </div>
  );
}
