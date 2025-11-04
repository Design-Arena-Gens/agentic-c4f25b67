'use client';

import { useState } from 'react';

interface BacklinkFormProps {
  onSubmit: (backlink: any) => void;
  onStatusUpdate: (id: number, status: string) => void;
}

export default function BacklinkForm({ onSubmit, onStatusUpdate }: BacklinkFormProps) {
  const [website, setWebsite] = useState('');
  const [targetUrl, setTargetUrl] = useState('');
  const [anchorText, setAnchorText] = useState('');
  const [strategy, setStrategy] = useState('directory');
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setResult(null);

    const backlinkData = {
      website,
      targetUrl,
      anchorText,
      strategy
    };

    onSubmit(backlinkData);

    try {
      const response = await fetch('/api/create-backlink', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(backlinkData)
      });

      const data = await response.json();

      if (data.success) {
        setResult(`✅ ${data.message}`);
        onStatusUpdate(Date.now(), 'successful');
      } else {
        setResult(`❌ ${data.message}`);
        onStatusUpdate(Date.now(), 'failed');
      }
    } catch (error) {
      setResult('❌ Failed to create backlink. Please try again.');
      onStatusUpdate(Date.now(), 'failed');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        Create New Backlinks
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Your Website URL
          </label>
          <input
            type="url"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder="https://yourwebsite.com"
            required
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Target URL (specific page to link to)
          </label>
          <input
            type="url"
            value={targetUrl}
            onChange={(e) => setTargetUrl(e.target.value)}
            placeholder="https://yourwebsite.com/page"
            required
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Anchor Text
          </label>
          <input
            type="text"
            value={anchorText}
            onChange={(e) => setAnchorText(e.target.value)}
            placeholder="Click here to learn more"
            required
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Backlink Strategy
          </label>
          <select
            value={strategy}
            onChange={(e) => setStrategy(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          >
            <option value="directory">Directory Submission</option>
            <option value="social">Social Bookmarking</option>
            <option value="forum">Forum Posting</option>
            <option value="blog_comment">Blog Commenting</option>
            <option value="guest_post">Guest Post Outreach</option>
            <option value="web2">Web 2.0</option>
            <option value="profile">Profile Creation</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isProcessing}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isProcessing ? 'Processing...' : 'Create Backlink'}
        </button>
      </form>

      {result && (
        <div className={`mt-6 p-4 rounded-lg ${
          result.includes('✅')
            ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
            : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
        }`}>
          {result}
        </div>
      )}
    </div>
  );
}
