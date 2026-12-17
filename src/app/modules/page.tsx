'use client';

import Link from 'next/link';
import { modules } from '@/data/modules';
import { getFlashcardsByModule } from '@/data/flashcards';
import { getQuestionsByModule } from '@/data/quizzes';
import { getModuleStats } from '@/lib/storage';

export default function ModulesPage() {
  return (
    <div className="px-4 pt-6 pb-24 space-y-4">
      <h1 className="text-xl font-bold text-siddha-800">📖 Exam Modules</h1>
      <p className="text-sm text-gray-500">
        14 modules · Paper 2: 100 marks · 100 MCQs
      </p>

      <div className="space-y-3">
        {modules.map((m) => {
          const cards = getFlashcardsByModule(m.id);
          const qs = getQuestionsByModule(m.id);
          const stats = getModuleStats(m.id);

          return (
            <Link
              key={m.id}
              href={`/modules/${m.id}`}
              className="block bg-white rounded-xl border border-gray-100 p-4 hover:bg-gray-50 active:scale-[0.98] transition-all"
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{m.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-800">{m.name}</h3>
                    <span className="text-xs bg-siddha-100 text-siddha-700 px-2 py-0.5 rounded-full font-medium">
                      {m.marks} marks
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">{m.tamilName}</p>
                  <p className="text-xs text-gray-400 mt-1">{m.description}</p>
                  <div className="flex gap-3 mt-2 text-xs text-gray-500">
                    <span>🃏 {cards.length} cards</span>
                    <span>📝 {qs.length} MCQs</span>
                    <span>✓ {stats.reviewed} reviewed</span>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
