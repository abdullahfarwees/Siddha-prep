'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { modules } from '@/data/modules';
import { quizQuestions as allQuizQuestions, getQuestionsByModule, getRandomQuestions, QuizQuestion } from '@/data/quizzes';
import { saveQuizResult } from '@/lib/storage';

function QuizEngine({
  deck,
  onComplete,
}: {
  deck: QuizQuestion[];
  onComplete: (score: number, total: number, answers: { qId: string; selected: number; correct: number }[]) => void;
}) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [answers, setAnswers] = useState<{ qId: string; selected: number; correct: number }[]>([]);
  const [timeLeft, setTimeLeft] = useState(120);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentQ]);

  const question = deck[currentQ];

  const handleSelect = (idx: number) => {
    if (showAnswer) return;
    setSelected(idx);
    setShowAnswer(true);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const goNext = useCallback(
    (timedOut = false) => {
      const answer = {
        qId: question.id,
        selected: timedOut ? -1 : (selected ?? -1),
        correct: question.correct,
      };
      const newAnswers = [...answers, answer];
      setAnswers(newAnswers);

      if (currentQ + 1 >= deck.length) {
        const score = newAnswers.filter((a) => a.selected === a.correct).length;
        onComplete(score, deck.length, newAnswers);
      } else {
        setCurrentQ((prev) => prev + 1);
        setSelected(null);
        setShowAnswer(false);
        setTimeLeft(120);
      }
    },
    [question, selected, answers, currentQ, deck, onComplete]
  );

  // Auto-advance on timeout
  useEffect(() => {
    if (timeLeft === 0 && !showAnswer) {
      goNext(true);
    }
  }, [timeLeft, showAnswer, goNext]);

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-500">
          Q{currentQ + 1}/{deck.length}
        </span>
        <span className={`text-sm font-mono font-bold ${timeLeft <= 15 ? 'timer-critical' : 'text-gray-600'}`}>
          ⏱ {formatTime(timeLeft)}
        </span>
      </div>
      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-siddha-500 rounded-full transition-all"
          style={{ width: `${((currentQ + 1) / deck.length) * 100}%` }}
        />
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <p className="text-base font-medium text-gray-800 leading-relaxed">{question.question}</p>
      </div>

      <div className="space-y-2.5">
        {question.options.map((opt, idx) => {
          let optionStyle = 'bg-white border-gray-200 text-gray-700';
          if (showAnswer) {
            if (idx === question.correct) {
              optionStyle = 'bg-green-50 border-green-400 text-green-800';
            } else if (idx === selected && idx !== question.correct) {
              optionStyle = 'bg-red-50 border-red-400 text-red-800';
            } else {
              optionStyle = 'bg-gray-50 border-gray-100 text-gray-400';
            }
          } else if (idx === selected) {
            optionStyle = 'bg-siddha-50 border-siddha-400 text-siddha-800';
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={showAnswer}
              className={`w-full text-left rounded-xl border-2 p-4 tap-target transition-all ${optionStyle} ${
                !showAnswer ? 'active:scale-[0.98]' : ''
              }`}
            >
              <span className="font-medium mr-2 text-xs opacity-50">
                {String.fromCharCode(65 + idx)}.
              </span>
              {opt}
            </button>
          );
        })}
      </div>

      {showAnswer && question.explanation && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm text-blue-800">
            <span className="font-semibold">💡 </span>
            {question.explanation}
          </p>
        </div>
      )}

      {showAnswer && (
        <button
          onClick={() => goNext()}
          className="w-full py-3 bg-siddha-600 text-white rounded-xl font-medium active:scale-[0.98] transition-transform"
        >
          {currentQ + 1 >= deck.length ? 'See Results' : 'Next Question →'}
        </button>
      )}
    </div>
  );
}

function QuizResults({
  score,
  total,
  answers,
  deck,
  onRestart,
  onBack,
}: {
  score: number;
  total: number;
  answers: { qId: string; selected: number; correct: number }[];
  deck: QuizQuestion[];
  onRestart: () => void;
  onBack: () => void;
}) {
  const pct = Math.round((score / total) * 100);
  const grade = pct >= 80 ? '🌟 Excellent!' : pct >= 60 ? '👍 Good!' : pct >= 40 ? '📖 Keep studying!' : '💪 You need more practice';

  return (
    <div className="space-y-6 text-center">
      <div className="text-5xl">{pct >= 60 ? '🎉' : '📚'}</div>
      <div>
        <h2 className="text-xl font-bold text-gray-800">{grade}</h2>
        <p className="text-4xl font-bold text-siddha-700 mt-2">
          {score}/{total}
        </p>
        <p className="text-sm text-gray-500 mt-1">{pct}% correct</p>
      </div>

      <div className="text-left space-y-3">
        <h3 className="text-sm font-semibold text-gray-500 uppercase">Review</h3>
        {answers.map((a, i) => {
          const q = deck[i];
          const isCorrect = a.selected === a.correct;
          return (
            <div
              key={a.qId}
              className={`rounded-xl border p-3 text-sm ${
                isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
              }`}
            >
              <p className="font-medium text-gray-700 mb-1">
                {isCorrect ? '✓' : '✗'} Q{i + 1}: {q.question}
              </p>
              {!isCorrect && (
                <p className="text-xs text-gray-600">
                  Your answer: {a.selected >= 0 ? q.options[a.selected] : 'Timed out'} → Correct: {q.options[a.correct]}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex gap-3 justify-center">
        <button onClick={onBack} className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium text-sm">
          ← Back
        </button>
        <button onClick={onRestart} className="px-6 py-3 bg-siddha-600 text-white rounded-xl font-medium text-sm">
          Try Again
        </button>
      </div>
    </div>
  );
}

export default function QuizPage() {
  const [mode, setMode] = useState<'select' | 'quiz' | 'results'>('select');
  const [currentDeck, setCurrentDeck] = useState<QuizQuestion[]>([]);
  const [results, setResults] = useState<{
    score: number;
    total: number;
    answers: { qId: string; selected: number; correct: number }[];
  } | null>(null);

  const startQuiz = (qs: QuizQuestion[]) => {
    const shuffled = [...qs].sort(() => Math.random() - 0.5);
    setCurrentDeck(shuffled);
    setMode('quiz');
  };

  const handleComplete = (score: number, total: number, answers: { qId: string; selected: number; correct: number }[]) => {
    setResults({ score, total, answers });
    setMode('results');

    saveQuizResult({
      id: `quiz-${Date.now()}`,
      module: currentDeck[0]?.module || 0,
      score,
      total,
      date: Date.now(),
      timeSpent: 0,
    });
  };

  if (mode === 'select') {
    return (
      <div className="px-4 pt-6 pb-24 space-y-4">
        <h1 className="text-xl font-bold text-siddha-800">📝 Quiz</h1>
        <p className="text-sm text-gray-500">
          Practice MCQs like the real exam. {allQuizQuestions.length} questions available.
        </p>

        <button
          onClick={() => startQuiz(getRandomQuestions(10))}
          className="w-full bg-siddha-600 text-white rounded-xl p-4 tap-target text-left active:scale-[0.98] transition-transform"
        >
          <div className="font-semibold">🎲 Quick Quiz (10 Qs)</div>
          <div className="text-sm text-siddha-200 mt-0.5">Random mix from all modules</div>
        </button>

        <button
          onClick={() => startQuiz(getRandomQuestions(25))}
          className="w-full bg-blue-600 text-white rounded-xl p-4 tap-target text-left active:scale-[0.98] transition-transform"
        >
          <div className="font-semibold">📋 Practice Test (25 Qs)</div>
          <div className="text-sm text-blue-200 mt-0.5">Simulate a portion of the exam</div>
        </button>

        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide pt-2">By Module</h2>
        <div className="space-y-2">
          {modules.map((m) => {
            const moduleQs = getQuestionsByModule(m.id);
            return (
              <button
                key={m.id}
                onClick={() => startQuiz(moduleQs)}
                disabled={moduleQs.length === 0}
                className="w-full bg-white rounded-xl border border-gray-100 p-4 tap-target text-left hover:bg-gray-50 active:scale-[0.98] transition-all flex items-center gap-3 disabled:opacity-50"
              >
                <span className="text-xl">{m.icon}</span>
                <div className="flex-1">
                  <div className="font-medium text-sm text-gray-800">{m.name}</div>
                  <div className="text-xs text-gray-400">{moduleQs.length} questions</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (mode === 'results' && results) {
    return (
      <div className="px-4 pt-6 pb-24">
        <QuizResults
          score={results.score}
          total={results.total}
          answers={results.answers}
          deck={currentDeck}
          onRestart={() => startQuiz(currentDeck)}
          onBack={() => setMode('select')}
        />
      </div>
    );
  }

  return (
    <div className="px-4 pt-6 pb-24">
      <QuizEngine deck={currentDeck} onComplete={handleComplete} />
    </div>
  );
}
