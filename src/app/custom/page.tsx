'use client';

import { useState, useEffect } from 'react';
import { saveCustomFlashcard, saveCustomQuestion, getCustomFlashcards, getCustomQuestions, CustomFlashcard, CustomQuestion } from '@/lib/storage';
import { modules } from '@/data/modules';

function AddFlashcardForm({ onSave }: { onSave: () => void }) {
  const [module, setModule] = useState(1);
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [tags, setTags] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!front.trim() || !back.trim()) return;

    saveCustomFlashcard({
      id: `custom-fc-${Date.now()}`,
      module,
      front: front.trim(),
      back: back.trim(),
      tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
      createdAt: Date.now(),
    });

    setFront('');
    setBack('');
    setTags('');
    onSave();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <select
        value={module}
        onChange={(e) => setModule(Number(e.target.value))}
        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-siddha-400"
      >
        {modules.map((m) => (
          <option key={m.id} value={m.id}>{m.icon} {m.name}</option>
        ))}
      </select>

      <textarea
        placeholder="Front (Question / Term)"
        value={front}
        onChange={(e) => setFront(e.target.value)}
        rows={2}
        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-siddha-400 resize-none"
      />

      <textarea
        placeholder="Back (Answer / Definition)"
        value={back}
        onChange={(e) => setBack(e.target.value)}
        rows={3}
        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-siddha-400 resize-none"
      />

      <input
        type="text"
        placeholder="Tags (comma separated, optional)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-siddha-400"
      />

      <button
        type="submit"
        disabled={!front.trim() || !back.trim()}
        className="w-full py-3 bg-siddha-600 text-white rounded-xl font-medium disabled:bg-gray-300 active:scale-[0.98] transition-transform"
      >
        Add Flashcard
      </button>
    </form>
  );
}

function AddQuestionForm({ onSave }: { onSave: () => void }) {
  const [module, setModule] = useState(1);
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [correct, setCorrect] = useState(0);
  const [explanation, setExplanation] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || options.some((o) => !o.trim())) return;

    saveCustomQuestion({
      id: `custom-q-${Date.now()}`,
      module,
      question: question.trim(),
      options: options.map((o) => o.trim()),
      correct,
      explanation: explanation.trim(),
      tags: [],
      createdAt: Date.now(),
    });

    setQuestion('');
    setOptions(['', '', '', '']);
    setCorrect(0);
    setExplanation('');
    onSave();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <select
        value={module}
        onChange={(e) => setModule(Number(e.target.value))}
        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-siddha-400"
      >
        {modules.map((m) => (
          <option key={m.id} value={m.id}>{m.icon} {m.name}</option>
        ))}
      </select>

      <textarea
        placeholder="Question"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        rows={2}
        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-siddha-400 resize-none"
      />

      {options.map((opt, i) => (
        <div key={i} className="flex gap-2 items-center">
          <button
            type="button"
            onClick={() => setCorrect(i)}
            className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold flex-shrink-0 ${
              correct === i ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300 text-gray-400'
            }`}
          >
            {String.fromCharCode(65 + i)}
          </button>
          <input
            type="text"
            placeholder={`Option ${String.fromCharCode(65 + i)}`}
            value={opt}
            onChange={(e) => {
              const newOpts = [...options];
              newOpts[i] = e.target.value;
              setOptions(newOpts);
            }}
            className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-siddha-400"
          />
        </div>
      ))}
      <p className="text-xs text-gray-400">Tap a letter to mark the correct answer</p>

      <textarea
        placeholder="Explanation (optional)"
        value={explanation}
        onChange={(e) => setExplanation(e.target.value)}
        rows={2}
        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-siddha-400 resize-none"
      />

      <button
        type="submit"
        disabled={!question.trim() || options.some((o) => !o.trim())}
        className="w-full py-3 bg-blue-600 text-white rounded-xl font-medium disabled:bg-gray-300 active:scale-[0.98] transition-transform"
      >
        Add Question
      </button>
    </form>
  );
}

export default function CustomContentPage() {
  const [tab, setTab] = useState<'cards' | 'questions'>('cards');
  const [customCards, setCustomCards] = useState<CustomFlashcard[]>([]);
  const [customQuestions, setCustomQuestions] = useState<CustomQuestion[]>([]);
  const [showForm, setShowForm] = useState(false);

  const refresh = () => {
    setCustomCards(getCustomFlashcards());
    setCustomQuestions(getCustomQuestions());
  };

  useEffect(refresh, []);

  return (
    <div className="px-4 pt-6 pb-24 space-y-4">
      <h1 className="text-xl font-bold text-siddha-800">✏️ Your Content</h1>
      <p className="text-sm text-gray-500">Add your own flashcards and MCQ questions from textbooks</p>

      {/* Tabs */}
      <div className="flex bg-gray-100 rounded-xl p-1">
        <button
          onClick={() => { setTab('cards'); setShowForm(false); }}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
            tab === 'cards' ? 'bg-white text-siddha-700 shadow-sm' : 'text-gray-500'
          }`}
        >
          🃏 Flashcards ({customCards.length})
        </button>
        <button
          onClick={() => { setTab('questions'); setShowForm(false); }}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
            tab === 'questions' ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-500'
          }`}
        >
          📝 MCQs ({customQuestions.length})
        </button>
      </div>

      {/* Add Button */}
      <button
        onClick={() => setShowForm(!showForm)}
        className={`w-full py-3 rounded-xl font-medium text-sm active:scale-[0.98] transition-all ${
          showForm
            ? 'bg-gray-100 text-gray-600'
            : tab === 'cards'
            ? 'bg-siddha-600 text-white'
            : 'bg-blue-600 text-white'
        }`}
      >
        {showForm ? '✕ Cancel' : tab === 'cards' ? '+ Add Flashcard' : '+ Add Question'}
      </button>

      {/* Form */}
      {showForm && (
        <div className="bg-gray-50 rounded-2xl p-4">
          {tab === 'cards' ? (
            <AddFlashcardForm onSave={() => { refresh(); setShowForm(false); }} />
          ) : (
            <AddQuestionForm onSave={() => { refresh(); setShowForm(false); }} />
          )}
        </div>
      )}

      {/* List */}
      {tab === 'cards' && (
        <div className="space-y-2">
          {customCards.length === 0 ? (
            <p className="text-center text-sm text-gray-400 py-8">No custom flashcards yet. Add your first one!</p>
          ) : (
            customCards.map((card) => (
              <div key={card.id} className="bg-white rounded-xl border border-gray-100 p-4">
                <p className="text-sm font-medium text-gray-700">{card.front}</p>
                <p className="text-xs text-gray-500 mt-1">{card.back}</p>
                <div className="flex gap-1 mt-2">
                  {card.tags.map((t) => (
                    <span key={t} className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">{t}</span>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'questions' && (
        <div className="space-y-2">
          {customQuestions.length === 0 ? (
            <p className="text-center text-sm text-gray-400 py-8">No custom questions yet. Add your first one!</p>
          ) : (
            customQuestions.map((q) => (
              <div key={q.id} className="bg-white rounded-xl border border-gray-100 p-4">
                <p className="text-sm font-medium text-gray-700">{q.question}</p>
                <p className="text-xs text-green-600 mt-1">✓ {q.options[q.correct]}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
