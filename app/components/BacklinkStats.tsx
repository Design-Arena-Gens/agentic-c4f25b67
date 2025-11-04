'use client';

interface Stats {
  total: number;
  successful: number;
  pending: number;
  failed: number;
}

interface BacklinkStatsProps {
  stats: Stats;
}

export default function BacklinkStats({ stats }: BacklinkStatsProps) {
  const successRate = stats.total > 0
    ? Math.round((stats.successful / stats.total) * 100)
    : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Backlinks</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
              {stats.total}
            </p>
          </div>
          <div className="text-4xl">🔗</div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Successful</p>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400 mt-1">
              {stats.successful}
            </p>
          </div>
          <div className="text-4xl">✅</div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Pending</p>
            <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400 mt-1">
              {stats.pending}
            </p>
          </div>
          <div className="text-4xl">⏳</div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Success Rate</p>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-1">
              {successRate}%
            </p>
          </div>
          <div className="text-4xl">📊</div>
        </div>
      </div>
    </div>
  );
}
