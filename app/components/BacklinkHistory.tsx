'use client';

import { format } from 'date-fns';

interface Backlink {
  id: number;
  website: string;
  targetUrl: string;
  anchorText: string;
  strategy: string;
  timestamp: string;
  status: string;
}

interface BacklinkHistoryProps {
  backlinks: Backlink[];
}

export default function BacklinkHistory({ backlinks }: BacklinkHistoryProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'successful':
        return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200';
      case 'pending':
        return 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200';
      case 'failed':
        return 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200';
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'successful':
        return '✅';
      case 'pending':
        return '⏳';
      case 'failed':
        return '❌';
      default:
        return '❓';
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        Backlink History
      </h2>

      {backlinks.length === 0 ? (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          <p className="text-lg">No backlinks created yet</p>
          <p className="text-sm mt-2">Start creating backlinks to see them here</p>
        </div>
      ) : (
        <div className="space-y-4">
          {backlinks.map((backlink) => (
            <div
              key={backlink.id}
              className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(backlink.status)}`}>
                      {getStatusIcon(backlink.status)} {backlink.status.toUpperCase()}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {format(new Date(backlink.timestamp), 'MMM dd, yyyy HH:mm')}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm">
                      <strong className="text-gray-700 dark:text-gray-300">Website:</strong>{' '}
                      <span className="text-gray-600 dark:text-gray-400">{backlink.website}</span>
                    </p>
                    <p className="text-sm">
                      <strong className="text-gray-700 dark:text-gray-300">Target URL:</strong>{' '}
                      <span className="text-gray-600 dark:text-gray-400">{backlink.targetUrl}</span>
                    </p>
                    <p className="text-sm">
                      <strong className="text-gray-700 dark:text-gray-300">Anchor Text:</strong>{' '}
                      <span className="text-gray-600 dark:text-gray-400">"{backlink.anchorText}"</span>
                    </p>
                    <p className="text-sm">
                      <strong className="text-gray-700 dark:text-gray-300">Strategy:</strong>{' '}
                      <span className="text-gray-600 dark:text-gray-400 capitalize">
                        {backlink.strategy.replace('_', ' ')}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {backlinks.length > 0 && (
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
          <p className="text-sm text-blue-800 dark:text-blue-200">
            💡 Tip: Monitor your backlinks regularly and remove any that might harm your SEO.
          </p>
        </div>
      )}
    </div>
  );
}
