// localStorage wrapper with type safety for Siddha Prep

export interface FlashcardProgress {
  cardId: string;
  box: number; // Leitner box 1-5
  nextReview: number; // timestamp
  lastReviewed: number;
  timesCorrect: number;
  timesIncorrect: number;
}

export interface QuizResult {
  id: string;
  module: number;
  score: number;
  total: number;
  date: number;
  timeSpent: number;
}

export interface Bookmark {
  id: string;
  type: string;
  title: string;
  date: number;
}

export interface CustomFlashcard {
  id: string;
  module: number;
  front: string;
  back: string;
  tags: string[];
  createdAt: number;
}

export interface CustomQuestion {
  id: string;
  module: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  tags: string[];
  createdAt: number;
}

export interface StudySession {
  date: number;
  minutes: number;
  module: number;
  type: 'flashcard' | 'quiz' | 'reading';
}

export interface UserSettings {
  examDate: string;
  dailyGoal: number;
  theme: 'light' | 'dark';
}

const KEYS = {
  flashcardProgress: 'siddha_fc_progress',
  quizResults: 'siddha_quiz_results',
  bookmarks: 'siddha_bookmarks',
  customFlashcards: 'siddha_custom_fc',
  customQuestions: 'siddha_custom_q',
  studySessions: 'siddha_sessions',
  settings: 'siddha_settings',
} as const;

function getItem<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function setItem<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    console.warn('localStorage full');
  }
}

// ── Flashcard progress ──

function getAllProgress(): Record<string, FlashcardProgress> {
  return getItem(KEYS.flashcardProgress, {});
}

export function getFlashcardProgress(cardId: string): FlashcardProgress | null {
  const all = getAllProgress();
  return all[cardId] || null;
}

export function updateCardProgress(cardId: string, correct: boolean): void {
  const all = getAllProgress();
  const existing = all[cardId] || {
    cardId,
    box: 1,
    nextReview: Date.now(),
    lastReviewed: Date.now(),
    timesCorrect: 0,
    timesIncorrect: 0,
  };

  if (correct) {
    existing.box = Math.min(existing.box + 1, 5);
    existing.timesCorrect++;
  } else {
    existing.box = 1;
    existing.timesIncorrect++;
  }

  // Leitner intervals: Box 1=1day, 2=3days, 3=7days, 4=14days, 5=30days
  const intervals = [0, 1, 3, 7, 14, 30];
  const msPerDay = 24 * 60 * 60 * 1000;
  existing.nextReview = Date.now() + intervals[existing.box] * msPerDay;
  existing.lastReviewed = Date.now();

  all[cardId] = existing;
  setItem(KEYS.flashcardProgress, all);
}

// ── Quiz results ──

export function getAllQuizResults(): QuizResult[] {
  return getItem(KEYS.quizResults, []);
}

export function saveQuizResult(result: QuizResult): void {
  const results = getAllQuizResults();
  results.push(result);
  setItem(KEYS.quizResults, results);
}

// ── Bookmarks ──

export function getBookmarks(): Bookmark[] {
  return getItem(KEYS.bookmarks, []);
}

export function toggleBookmark(bookmark: Bookmark): void {
  const bookmarks = getBookmarks();
  const idx = bookmarks.findIndex((b) => b.id === bookmark.id);
  if (idx >= 0) {
    bookmarks.splice(idx, 1);
  } else {
    bookmarks.push(bookmark);
  }
  setItem(KEYS.bookmarks, bookmarks);
}

export function isBookmarked(id: string): boolean {
  return getBookmarks().some((b) => b.id === id);
}

// ── Custom flashcards ──

export function getCustomFlashcards(): CustomFlashcard[] {
  return getItem(KEYS.customFlashcards, []);
}

export function saveCustomFlashcard(card: CustomFlashcard): void {
  const cards = getCustomFlashcards();
  cards.push(card);
  setItem(KEYS.customFlashcards, cards);
}

// ── Custom questions ──

export function getCustomQuestions(): CustomQuestion[] {
  return getItem(KEYS.customQuestions, []);
}

export function saveCustomQuestion(q: CustomQuestion): void {
  const qs = getCustomQuestions();
  qs.push(q);
  setItem(KEYS.customQuestions, qs);
}

// ── Study sessions ──

export function getStudySessions(): StudySession[] {
  return getItem(KEYS.studySessions, []);
}

export function logStudySession(session: StudySession): void {
  const sessions = getStudySessions();
  sessions.push(session);
  setItem(KEYS.studySessions, sessions);
}

// ── Settings ──

export function getUserSettings(): UserSettings {
  return getItem(KEYS.settings, {
    examDate: '',
    dailyGoal: 20,
    theme: 'light' as const,
  });
}

export function saveUserSettings(settings: UserSettings): void {
  setItem(KEYS.settings, settings);
}

// ── Module stats ──

export function getModuleStats(moduleId: number) {
  const progress = getAllProgress();
  const results = getAllQuizResults();

  const moduleCards = Object.values(progress).filter((p) =>
    p.cardId.startsWith(`m${moduleId}-`)
  );
  const moduleQuizzes = results.filter((r) => r.module === moduleId);

  const mastered = moduleCards.filter((c) => c.box >= 4).length;
  const learning = moduleCards.filter((c) => c.box >= 2 && c.box < 4).length;
  const reviewed = moduleCards.length;

  const avgScore =
    moduleQuizzes.length > 0
      ? moduleQuizzes.reduce((sum, q) => sum + (q.score / q.total) * 100, 0) /
        moduleQuizzes.length
      : 0;

  return { mastered, learning, reviewed, avgScore, quizCount: moduleQuizzes.length };
}

// ── Export / Import (backup) ──

export function exportAllData(): string {
  if (typeof window === 'undefined') return '{}';
  const data: Record<string, unknown> = {};
  Object.entries(KEYS).forEach(([name, key]) => {
    const raw = localStorage.getItem(key);
    if (raw) data[name] = JSON.parse(raw);
  });
  return JSON.stringify(data, null, 2);
}

export function importAllData(json: string): void {
  const data = JSON.parse(json);
  Object.entries(KEYS).forEach(([name, key]) => {
    if (data[name]) {
      localStorage.setItem(key, JSON.stringify(data[name]));
    }
  });
}
