import './BulletGuidance.css';

const ACTION_VERBS = [
  'built', 'developed', 'designed', 'implemented', 'led', 
  'improved', 'created', 'optimized', 'automated', 'managed',
  'engineered', 'architected', 'delivered', 'launched', 'executed'
];

const NUMBER_PATTERN = /(\d+%|\d+k|\$\d+|\d+\.\d+|X\d+|\dx|\d+x|\d+)/i;

function BulletGuidance({ text }) {
  const suggestions = [];

  if (!text || text.trim() === '') return null;

  // Check for action verb
  const hasActionVerb = ACTION_VERBS.some(verb => 
    text.toLowerCase().startsWith(verb)
  );

  // Check for numbers
  const hasNumbers = NUMBER_PATTERN.test(text);

  if (!hasActionVerb) {
    suggestions.push('Start with a strong action verb.');
  }

  if (!hasNumbers) {
    suggestions.push('Add measurable impact (numbers).');
  }

  if (suggestions.length === 0) return null;

  return (
    <div className="bullet-guidance">
      {suggestions.map((suggestion, index) => (
        <div key={index} className="guidance-item">
          <span className="guidance-icon">💡</span>
          <span className="guidance-text">{suggestion}</span>
        </div>
      ))}
    </div>
  );
}

export default BulletGuidance;
