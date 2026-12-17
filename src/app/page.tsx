'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { modules } from '@/data/modules';
import { flashcards } from '@/data/flashcards';
import { quizQuestions } from '@/data/quizzes';
import { drugs } from '@/data/drugs';
import { getUserSettings, getModuleStats, getAllQuizResults } from '@/lib/storage';

function DaysUntilExam({ examDate }: { examDate: string | null }) {
  if (!examDate) return null;
  const now = new Date();
  const exam = new Date(examDate);
  const diff = Math.ceil((exam.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  if (diff < 0) return <span className="text-red-500 font-bold">Exam passed</span>;
  return (
    <div className="text-center">
      <div className="text-4xl font-bold text-siddha-700">{diff}</div>
      <div className="text-xs text-gray-500 uppercase tracking-wide">days to exam</div>
    </div>
  );
}

export default function Dashboard() {
  const [examDate, setExamDate] = useState<string | null>(null);
  const [totalReviewed, setTotalReviewed] = useState(0);
  const [quizzesTaken, setQuizzesTaken] = useState(0);
  const [avgScore, setAvgScore] = useState(0);

  useEffect(() => {
    const settings = getUserSettings();
    setExamDate(settings.examDate || null);

    let reviewed = 0;
    modules.forEach(m => {
      const stats = getModuleStats(m.id);
      reviewed += stats.reviewed;
    });
    setTotalReviewed(reviewed);

    const results = getAllQuizResults();
    setQuizzesTaken(results.length);
    if (results.length > 0) {
      const avg = results.reduce((sum, r) => sum + (r.score / r.total) * 100, 0) / results.length;
      setAvgScore(Math.round(avg));
    }
  }, []);

  const features = [
    { href: '/flashcards', icon: '🃏', title: 'Flashcards', desc: `${flashcards.length} cards · Spaced repetition`, color: 'bg-siddha-50 border-siddha-200' },
    { href: '/quiz', icon: '📝', title: 'Quiz', desc: `${quizQuestions.length} MCQs · Timed practice`, color: 'bg-blue-50 border-blue-200' },
    { href: '/drugs', icon: '🌿', title: 'Drug Database', desc: `${drugs.length} drugs · Search & filter`, color: 'bg-emerald-50 border-emerald-200' },
    { href: '/diseases', icon: '🏥', title: 'Disease Cards', desc: 'Diagnosis & treatment', color: 'bg-orange-50 border-orange-200' },
    { href: '/modules', icon: '📖', title: 'By Module', desc: '14 exam modules', color: 'bg-purple-50 border-purple-200' },
    { href: '/custom', icon: '✏️', title: 'Add Content', desc: 'Your own cards & MCQs', color: 'bg-earth-50 border-earth-200' },
  ];

  return (
    <div className="px-4 pt-6 pb-24 space-y-6">
      {/* Header */}
      <div className="text-center space-y-1">
        <h1 className="text-2xl font-bold text-siddha-800">🌿 Siddha Prep</h1>
        <p className="text-sm text-gray-500">MRB AMO Exam Preparation</p>
      </div>

      {/* Exam Countdown + Stats */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center justify-around">
          <DaysUntilExam examDate={examDate} />
          <div className="w-px h-12 bg-gray-200" />
          <div className="text-center">
            <div className="text-2xl font-bold text-earth-600">{totalReviewed}</div>
            <div className="text-xs text-gray-500">Cards reviewed</div>
          </div>
          <div className="w-px h-12 bg-gray-200" />
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{quizzesTaken > 0 ? `${avgScore}%` : '—'}</div>
            <div className="text-xs text-gray-500">Avg score</div>
          </div>
        </div>
        {!examDate && (
          <Link href="/settings" className="block mt-3 text-center text-sm text-siddha-600 font-medium">
            Set your exam date →
          </Link>
        )}
      </div>

      {/* Quick Actions */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide px-1">Study Tools</h2>
        <div className="grid grid-cols-2 gap-3">
          {features.map((f) => (
            <Link
              key={f.href}
              href={f.href}
              className={`${f.color} border rounded-xl p-4 tap-target transition-transform active:scale-95`}
            >
              <div className="text-2xl mb-2">{f.icon}</div>
              <div className="font-semibold text-sm text-gray-800">{f.title}</div>
              <div className="text-xs text-gray-500 mt-0.5">{f.desc}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Module Progress Overview */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide px-1">Exam Modules</h2>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-50">
          {modules.map((m) => (
            <Link
              key={m.id}
              href={`/modules/${m.id}`}
              className="flex items-center gap-3 px-4 py-3 tap-target hover:bg-gray-50 transition-colors"
            >
              <span className="text-lg">{m.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-800 truncate">{m.name}</div>
                <div className="text-xs text-gray-400">{m.marks} marks</div>
              </div>
              <svg className="w-4 h-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="text-center space-y-2 pt-4">
        <Link href="/settings" className="text-sm text-siddha-600 font-medium">
          ⚙️ Settings & Backup
        </Link>
        <p className="text-xs text-gray-400">
          Paper 1: Tamil (50 marks) · Paper 2: Siddha (100 marks) · 180 mins
        </p>
      </div>
    </div>
  );
}
