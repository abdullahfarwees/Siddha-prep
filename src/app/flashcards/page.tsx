'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { modules } from '@/data/modules';
import { flashcards, getFlashcardsByModule, Flashcard } from '@/data/flashcards';
import {
  getFlashcardProgress,
  updateCardProgress,
  getModuleStats,
  FlashcardProgress,
} from '@/lib/storage';

function FlashCard({
  card,
  progress,
  onResult,
}: {
  card: Flashcard;
  progress: FlashcardProgress | null;
  onResult: (known: boolean) => void;
}) {
  const [flipped, setFlipped] = useState(false);

  const handleFlip = () => setFlipped(!flipped);

  const boxLabel = progress ? `Box ${progress.box}` : 'New';
  const boxColor = progress
    ? ['', 'bg-red-100 text-red-700', 'bg-orange-100 text-orange-700', 'bg-yellow-100 text-yellow-700', 'bg-blue-100 text-blue-700', 'bg-green-100 text-green-700'][progress.box]
    : 'bg-gray-100 text-gray-600';

  return (
    <div className="w-full">
      <div className="flip-card w-full" style={{ minHeight: '280px' }}>
        <div
          className={`flip-card-inner cursor-pointer ${flipped ? 'flipped' : ''}`}
          onClick={handleFlip}
          style={{ minHeight: '280px' }}
        >
          {/* Front */}
          <div className="flip-card-front bg-white rounded-2xl shadow-md border border-gray-100 p-6 flex flex-col items-center justify-center">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full mb-4 ${boxColor}`}>
              {boxLabel}
            </span>
            <p className="text-lg font-medium text-center text-gray-800 leading-relaxed">
              {card.front}
            </p>
            <p className="text-xs text-gray-400 mt-4">Tap to reveal answer</p>
          </div>

          {/* Back */}
          <div className="flip-card-back bg-siddha-50 rounded-2xl shadow-md border border-siddha-200 p-6 flex flex-col items-center justify-center">
            <p className="text-base text-center text-siddha-800 leading-relaxed whitespace-pre-line">
              {card.back}
            </p>
            <div className="flex gap-3 mt-6">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onResult(false);
                  setFlipped(false);
                }}
                className="px-6 py-2.5 bg-red-500 text-white rounded-xl font-medium text-sm active:scale-95 transition-transform"
              >
                Again ✗
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onResult(true);
                  setFlipped(false);
                }}
                className="px-6 py-2.5 bg-siddha-600 text-white rounded-xl font-medium text-sm active:scale-95 transition-transform"
              >
                Got it ✓
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mt-3 justify-center">
        {card.tags.map((tag) => (
          <span key={tag} className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function FlashcardsPage() {
  const [selectedModule, setSelectedModule] = useState<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [deck, setDeck] = useState<Flashcard[]>([]);
  const [sessionStats, setSessionStats] = useState({ correct: 0, wrong: 0 });

  useEffect(() => {
    if (selectedModule !== null) {
      const cards = getFlashcardsByModule(selectedModule);
      // Sort: due cards first (by Leitner schedule)
      const now = Date.now();
      const sorted = [...cards].sort((a, b) => {
        const pa = getFlashcardProgress(a.id);
        const pb = getFlashcardProgress(b.id);
        const dueA = pa ? pa.nextReview - now : -Infinity;
        const dueB = pb ? pb.nextReview - now : -Infinity;
        return dueA - dueB;
      });
      setDeck(sorted);
      setCurrentIndex(0);
      setSessionStats({ correct: 0, wrong: 0 });
    }
  }, [selectedModule]);

  const handleResult = useCallback(
    (known: boolean) => {
      if (!deck[currentIndex]) return;
      updateCardProgress(deck[currentIndex].id, known);
      setSessionStats((prev) => ({
        correct: prev.correct + (known ? 1 : 0),
        wrong: prev.wrong + (known ? 0 : 1),
      }));
      setCurrentIndex((prev) => prev + 1);
    },
    [deck, currentIndex]
  );

  // Module selection view
  if (selectedModule === null) {
    return (
      <div className="px-4 pt-6 pb-24 space-y-4">
        <h1 className="text-xl font-bold text-siddha-800">🃏 Flashcards</h1>
        <p className="text-sm text-gray-500">Choose a module to study. Cards use spaced repetition (Leitner system).</p>

        {/* Study All Due */}
        <button
          onClick={() => {
            const now = Date.now();
            const dueCards = flashcards.filter((c) => {
              const p = getFlashcardProgress(c.id);
              return !p || p.nextReview <= now;
            });
            if (dueCards.length === 0) {
              alert('No cards due for review! Great job! 🎉');
              return;
            }
            setDeck(dueCards);
            setCurrentIndex(0);
            setSessionStats({ correct: 0, wrong: 0 });
            setSelectedModule(-1); // special value for "all due"
          }}
          className="w-full bg-siddha-600 text-white rounded-xl p-4 tap-target text-left active:scale-[0.98] transition-transform"
        >
          <div className="font-semibold">📅 Review Due Cards</div>
          <div className="text-sm text-siddha-200 mt-0.5">Study cards that need review today</div>
        </button>

        <div className="space-y-2">
          {modules.map((m) => {
            const moduleCards = getFlashcardsByModule(m.id);
            const stats = getModuleStats(m.id);
            return (
              <button
                key={m.id}
                onClick={() => setSelectedModule(m.id)}
                className="w-full bg-white rounded-xl border border-gray-100 p-4 tap-target text-left hover:bg-gray-50 active:scale-[0.98] transition-all flex items-center gap-3"
                disabled={moduleCards.length === 0}
              >
                <span className="text-xl">{m.icon}</span>
                <div className="flex-1">
                  <div className="font-medium text-sm text-gray-800">{m.name}</div>
                  <div className="text-xs text-gray-400">
                    {moduleCards.length} cards · {stats.reviewed} reviewed
                  </div>
                </div>
                {moduleCards.length === 0 && (
                  <span className="text-xs text-gray-300">No cards yet</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Session complete
  if (currentIndex >= deck.length) {
    const total = sessionStats.correct + sessionStats.wrong;
    return (
      <div className="px-4 pt-12 pb-24 text-center space-y-6">
        <div className="text-5xl">🎉</div>
        <h2 className="text-xl font-bold text-siddha-800">Session Complete!</h2>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-3">
          <div className="flex justify-around">
            <div>
              <div className="text-2xl font-bold text-siddha-600">{sessionStats.correct}</div>
              <div className="text-xs text-gray-500">Correct</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-red-500">{sessionStats.wrong}</div>
              <div className="text-xs text-gray-500">Again</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-700">
                {total > 0 ? Math.round((sessionStats.correct / total) * 100) : 0}%
              </div>
              <div className="text-xs text-gray-500">Accuracy</div>
            </div>
          </div>
        </div>
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => {
              setSelectedModule(null);
            }}
            className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium text-sm"
          >
            ← Modules
          </button>
          <button
            onClick={() => {
              setCurrentIndex(0);
              setSessionStats({ correct: 0, wrong: 0 });
            }}
            className="px-6 py-3 bg-siddha-600 text-white rounded-xl font-medium text-sm"
          >
            Study Again
          </button>
        </div>
      </div>
    );
  }

  const currentCard = deck[currentIndex];
  const progress = getFlashcardProgress(currentCard.id);

  return (
    <div className="px-4 pt-6 pb-24 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setSelectedModule(null)}
          className="text-sm text-siddha-600 font-medium tap-target"
        >
          ← Back
        </button>
        <span className="text-sm text-gray-500 font-medium">
          {currentIndex + 1} / {deck.length}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-siddha-500 rounded-full transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / deck.length) * 100}%` }}
        />
      </div>

      {/* Card */}
      <FlashCard card={currentCard} progress={progress} onResult={handleResult} />

      {/* Session stats */}
      <div className="flex justify-center gap-6 text-sm text-gray-500">
        <span>✓ {sessionStats.correct}</span>
        <span>✗ {sessionStats.wrong}</span>
      </div>
    </div>
  );
}
