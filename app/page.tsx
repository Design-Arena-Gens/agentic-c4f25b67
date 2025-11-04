'use client';

import { useState } from 'react';
import BacklinkForm from './components/BacklinkForm';
import BacklinkStrategy from './components/BacklinkStrategy';
import BacklinkHistory from './components/BacklinkHistory';
import BacklinkStats from './components/BacklinkStats';

export default function Home() {
  const [activeTab, setActiveTab] = useState('create');
  const [backlinks, setBacklinks] = useState<any[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    successful: 0,
    pending: 0,
    failed: 0
  });

  const addBacklink = (backlink: any) => {
    const newBacklink = {
      ...backlink,
      id: Date.now(),
      timestamp: new Date().toISOString(),
      status: 'pending'
    };
    setBacklinks(prev => [newBacklink, ...prev]);
    setStats(prev => ({
      ...prev,
      total: prev.total + 1,
      pending: prev.pending + 1
    }));
  };

  const updateBacklinkStatus = (id: number, status: string) => {
    setBacklinks(prev =>
      prev.map(bl => bl.id === id ? { ...bl, status } : bl)
    );
    setStats(prev => {
      const newStats = { ...prev };
      newStats.pending = Math.max(0, newStats.pending - 1);
      if (status === 'successful') newStats.successful += 1;
      if (status === 'failed') newStats.failed += 1;
      return newStats;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-3">
            🔗 Backlink Automation Agent
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Automate your backlink creation strategy and boost your SEO
          </p>
        </header>

        <BacklinkStats stats={stats} />

        <div className="mb-6">
          <div className="flex space-x-2 border-b border-gray-300 dark:border-gray-700">
            <button
              onClick={() => setActiveTab('create')}
              className={`px-6 py-3 font-semibold transition-colors ${
                activeTab === 'create'
                  ? 'border-b-2 border-blue-600 text-blue-600 dark:text-blue-400'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              Create Backlinks
            </button>
            <button
              onClick={() => setActiveTab('strategy')}
              className={`px-6 py-3 font-semibold transition-colors ${
                activeTab === 'strategy'
                  ? 'border-b-2 border-blue-600 text-blue-600 dark:text-blue-400'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              Strategies
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-6 py-3 font-semibold transition-colors ${
                activeTab === 'history'
                  ? 'border-b-2 border-blue-600 text-blue-600 dark:text-blue-400'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              History
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6">
          {activeTab === 'create' && (
            <BacklinkForm
              onSubmit={addBacklink}
              onStatusUpdate={updateBacklinkStatus}
            />
          )}
          {activeTab === 'strategy' && <BacklinkStrategy />}
          {activeTab === 'history' && <BacklinkHistory backlinks={backlinks} />}
        </div>

        <footer className="mt-12 text-center text-gray-600 dark:text-gray-400">
          <p className="text-sm">
            ⚠️ Use this tool responsibly and ethically. Always follow webmaster guidelines and terms of service.
          </p>
        </footer>
      </div>
    </div>
  );
}
