'use client';

import Link from 'next/link';
import { getBookmarks, Bookmark } from '@/lib/storage';
import { useState, useEffect } from 'react';

export default function MorePage() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);

  useEffect(() => {
    setBookmarks(getBookmarks());
  }, []);

  const links = [
    { href: '/diseases', icon: '🏥', title: 'Disease Cards', desc: 'Diagnosis & treatment reference' },
    { href: '/modules', icon: '📖', title: 'All Modules', desc: 'Browse all 14 exam modules' },
    { href: '/custom', icon: '✏️', title: 'Add Your Content', desc: 'Create your own cards & MCQs' },
    { href: '/settings', icon: '⚙️', title: 'Settings & Backup', desc: 'Exam date, goals, data export' },
  ];

  return (
    <div className="px-4 pt-6 pb-24 space-y-5">
      <h1 className="text-xl font-bold text-siddha-800">📚 More</h1>

      <div className="space-y-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="flex items-center gap-3 bg-white rounded-xl border border-gray-100 p-4 tap-target hover:bg-gray-50 active:scale-[0.98] transition-all"
          >
            <span className="text-xl">{link.icon}</span>
            <div className="flex-1">
              <div className="font-medium text-sm text-gray-800">{link.title}</div>
              <div className="text-xs text-gray-400">{link.desc}</div>
            </div>
            <svg className="w-4 h-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        ))}
      </div>

      {/* Bookmarks */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">⭐ Bookmarks</h2>
        {bookmarks.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-4">
            No bookmarks yet. Star drugs or diseases to save them here.
          </p>
        ) : (
          <div className="space-y-2">
            {bookmarks.map((b) => (
              <div key={b.id} className="bg-white rounded-xl border border-gray-100 p-3 flex items-center gap-3">
                <span className="text-sm">{b.type === 'drug' ? '🌿' : '🏥'}</span>
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-700">{b.title}</div>
                  <div className="text-xs text-gray-400 capitalize">{b.type}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Reference */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">📋 Quick Reference</h2>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 space-y-3 text-sm">
          <div>
            <h3 className="font-semibold text-siddha-700">Exam Pattern</h3>
            <p className="text-gray-600 text-xs mt-1">150 MCQs · 150 marks · 180 minutes · Computer-based</p>
          </div>
          <div className="border-t border-gray-100 pt-3">
            <h3 className="font-semibold text-siddha-700">Paper 1 — Tamil</h3>
            <p className="text-gray-600 text-xs mt-1">50 questions · 50 marks · Eligibility test</p>
          </div>
          <div className="border-t border-gray-100 pt-3">
            <h3 className="font-semibold text-siddha-700">Paper 2 — Siddha</h3>
            <p className="text-gray-600 text-xs mt-1">100 questions · 100 marks · 14 modules</p>
          </div>
          <div className="border-t border-gray-100 pt-3">
            <h3 className="font-semibold text-siddha-700">Key Numbers</h3>
            <ul className="text-gray-600 text-xs mt-1 space-y-1">
              <li>• 18 Siddhars</li>
              <li>• 96 Thathuvam (Tattvas)</li>
              <li>• 3 Humours (Vaatham, Pitham, Kabam)</li>
              <li>• 10 Vaatham + 5 Pitham + 5 Kabam types</li>
              <li>• 7 Udal Thathukkal (Body tissues)</li>
              <li>• 6 Suvai (Tastes)</li>
              <li>• 5 Panchabhootham</li>
              <li>• 8 Envagai Thervu</li>
              <li>• 32+32 Internal+External formulations</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
