'use client';

export default function BacklinkStrategy() {
  const strategies = [
    {
      name: 'Directory Submission',
      description: 'Submit your website to web directories for quality backlinks',
      effectiveness: 'Medium',
      difficulty: 'Easy',
      icon: '📁',
      tips: [
        'Choose high-quality directories',
        'Use varied anchor text',
        'Complete all profile fields',
        'Avoid spammy directories'
      ]
    },
    {
      name: 'Social Bookmarking',
      description: 'Share your content on social bookmarking sites',
      effectiveness: 'Medium',
      difficulty: 'Easy',
      icon: '🔖',
      tips: [
        'Use relevant tags',
        'Write compelling descriptions',
        'Engage with community',
        'Share valuable content'
      ]
    },
    {
      name: 'Forum Posting',
      description: 'Participate in forums and include links in signatures',
      effectiveness: 'High',
      difficulty: 'Medium',
      icon: '💬',
      tips: [
        'Provide genuine value',
        'Follow forum rules',
        'Build reputation first',
        'Use signature links wisely'
      ]
    },
    {
      name: 'Blog Commenting',
      description: 'Leave thoughtful comments on relevant blogs',
      effectiveness: 'Medium',
      difficulty: 'Easy',
      icon: '💭',
      tips: [
        'Add genuine insights',
        'Avoid generic comments',
        'Target relevant blogs',
        'Build relationships'
      ]
    },
    {
      name: 'Guest Post Outreach',
      description: 'Write guest posts for other websites in your niche',
      effectiveness: 'Very High',
      difficulty: 'Hard',
      icon: '✍️',
      tips: [
        'Create high-quality content',
        'Personalize outreach emails',
        'Build relationships',
        'Follow guidelines'
      ]
    },
    {
      name: 'Web 2.0',
      description: 'Create content on Web 2.0 platforms',
      effectiveness: 'Medium',
      difficulty: 'Medium',
      icon: '🌐',
      tips: [
        'Use platforms like Medium, Tumblr',
        'Create quality content',
        'Link naturally',
        'Maintain profiles'
      ]
    },
    {
      name: 'Profile Creation',
      description: 'Create profiles on various platforms with backlinks',
      effectiveness: 'Low-Medium',
      difficulty: 'Easy',
      icon: '👤',
      tips: [
        'Complete profiles fully',
        'Use real information',
        'Add value to platforms',
        'Maintain profiles'
      ]
    }
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        Backlink Strategies
      </h2>

      <div className="space-y-6">
        {strategies.map((strategy, index) => (
          <div
            key={index}
            className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start space-x-4">
              <div className="text-4xl">{strategy.icon}</div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {strategy.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-3">
                  {strategy.description}
                </p>

                <div className="flex space-x-4 mb-3">
                  <span className="text-sm">
                    <strong className="text-gray-700 dark:text-gray-300">Effectiveness:</strong>{' '}
                    <span className={`font-semibold ${
                      strategy.effectiveness === 'Very High' ? 'text-green-600' :
                      strategy.effectiveness === 'High' ? 'text-blue-600' :
                      'text-yellow-600'
                    }`}>
                      {strategy.effectiveness}
                    </span>
                  </span>
                  <span className="text-sm">
                    <strong className="text-gray-700 dark:text-gray-300">Difficulty:</strong>{' '}
                    <span className={`font-semibold ${
                      strategy.difficulty === 'Easy' ? 'text-green-600' :
                      strategy.difficulty === 'Medium' ? 'text-yellow-600' :
                      'text-red-600'
                    }`}>
                      {strategy.difficulty}
                    </span>
                  </span>
                </div>

                <div>
                  <strong className="text-sm text-gray-700 dark:text-gray-300">Tips:</strong>
                  <ul className="mt-2 space-y-1">
                    {strategy.tips.map((tip, tipIndex) => (
                      <li key={tipIndex} className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                        <span className="mr-2">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-6 bg-yellow-50 dark:bg-yellow-900 rounded-lg border border-yellow-200 dark:border-yellow-700">
        <h3 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100 mb-2">
          ⚠️ Best Practices
        </h3>
        <ul className="space-y-2 text-sm text-yellow-800 dark:text-yellow-200">
          <li>• Focus on quality over quantity</li>
          <li>• Diversify your backlink profile</li>
          <li>• Avoid black-hat SEO tactics</li>
          <li>• Build links gradually and naturally</li>
          <li>• Monitor your backlink profile regularly</li>
          <li>• Create valuable content that earns links</li>
        </ul>
      </div>
    </div>
  );
}
