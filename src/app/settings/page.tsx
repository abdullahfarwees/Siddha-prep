'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getUserSettings, saveUserSettings, exportAllData, importAllData, UserSettings } from '@/lib/storage';

export default function SettingsPage() {
  const [settings, setSettings] = useState<UserSettings>({
    examDate: '',
    dailyGoal: 20,
    theme: 'light',
  });
  const [importStatus, setImportStatus] = useState<string>('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSettings(getUserSettings());
  }, []);

  const handleSave = () => {
    saveUserSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleExport = () => {
    const data = exportAllData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `siddha-prep-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const json = evt.target?.result as string;
        importAllData(json);
        setImportStatus('✅ Data imported successfully! Refresh the page to see changes.');
        setSettings(getUserSettings());
      } catch {
        setImportStatus('❌ Invalid backup file. Please try again.');
      }
    };
    reader.readAsText(file);
  };

  const handleClearData = () => {
    if (confirm('Are you sure you want to clear ALL data? This cannot be undone! Export your data first.')) {
      const keys = Object.keys(localStorage).filter((k) => k.startsWith('siddha_'));
      keys.forEach((k) => localStorage.removeItem(k));
      setImportStatus('All data cleared. Refresh the page.');
    }
  };

  return (
    <div className="px-4 pt-6 pb-24 space-y-6">
      <Link href="/" className="text-sm text-siddha-600 font-medium tap-target">← Home</Link>
      <h1 className="text-xl font-bold text-siddha-800">⚙️ Settings</h1>

      {/* Exam Date */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 space-y-4">
        <h2 className="font-semibold text-gray-700">Exam Date</h2>
        <input
          type="date"
          value={settings.examDate || ''}
          onChange={(e) => setSettings({ ...settings, examDate: e.target.value })}
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-siddha-400"
        />

        <h2 className="font-semibold text-gray-700">Daily Card Goal</h2>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min="5"
            max="100"
            step="5"
            value={settings.dailyGoal}
            onChange={(e) => setSettings({ ...settings, dailyGoal: Number(e.target.value) })}
            className="flex-1 accent-siddha-600"
          />
          <span className="text-sm font-bold text-siddha-700 w-12 text-right">{settings.dailyGoal}</span>
        </div>

        <button
          onClick={handleSave}
          className="w-full py-3 bg-siddha-600 text-white rounded-xl font-medium active:scale-[0.98] transition-transform"
        >
          {saved ? '✓ Saved!' : 'Save Settings'}
        </button>
      </div>

      {/* Backup & Restore */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 space-y-4">
        <h2 className="font-semibold text-gray-700">📦 Backup & Restore</h2>
        <p className="text-xs text-gray-500">
          Your data is stored on this device only. Export regularly to avoid losing progress.
        </p>

        <button
          onClick={handleExport}
          className="w-full py-3 bg-blue-600 text-white rounded-xl font-medium active:scale-[0.98] transition-transform"
        >
          📤 Export Data
        </button>

        <label className="block w-full py-3 bg-gray-100 text-gray-700 rounded-xl font-medium text-center cursor-pointer active:scale-[0.98] transition-transform">
          📥 Import Data
          <input type="file" accept=".json" onChange={handleImport} className="hidden" />
        </label>

        {importStatus && (
          <p className="text-sm text-center">{importStatus}</p>
        )}
      </div>

      {/* Danger Zone */}
      <div className="bg-white rounded-2xl shadow-sm border border-red-100 p-5 space-y-3">
        <h2 className="font-semibold text-red-600">⚠️ Danger Zone</h2>
        <button
          onClick={handleClearData}
          className="w-full py-3 bg-red-50 text-red-600 border border-red-200 rounded-xl font-medium active:scale-[0.98] transition-transform"
        >
          Clear All Data
        </button>
      </div>

      {/* App Info */}
      <div className="text-center text-xs text-gray-400 space-y-1">
        <p>Siddha Prep v1.0</p>
        <p>MRB AMO Exam Preparation App</p>
        <p>Data stored locally on this device</p>
      </div>
    </div>
  );
}
