import { calculateATSScore, getScoreLabel, getScoreColor } from '../utils/atsCalculator';
import ImprovementPanel from './ImprovementPanel';
import './ATSScoreMeter.css';

function ATSScoreMeter({ resumeData }) {
  const { score, suggestions } = calculateATSScore(resumeData);
  const scoreLabel = getScoreLabel(score);
  const scoreColor = getScoreColor(score);

  return (
    <div className="ats-score-meter">
      <div className="score-header">
        <h3 className="score-title">ATS Readiness Score</h3>
        <div 
          className="score-badge" 
          style={{ borderColor: scoreColor }}
        >
          <span 
            className="score-value" 
            style={{ color: scoreColor }}
          >
            {score}
          </span>
          <span className="score-max">/100</span>
        </div>
      </div>

      <div className="score-meter-bar">
        <div 
          className="score-meter-fill"
          style={{ 
            width: `${score}%`,
            backgroundColor: scoreColor
          }}
        />
      </div>

      <div className="score-labels">
        <span className="label-current" style={{ color: scoreColor }}>
          {scoreLabel}
        </span>
      </div>

      {suggestions.length > 0 && (
        <div className="suggestions-section">
          <h4 className="suggestions-title">Suggestions to Improve:</h4>
          <ul className="suggestions-list">
            {suggestions.map((suggestion, index) => (
              <li key={index} className="suggestion-item">
                <span className="bullet">•</span>
                {suggestion}
              </li>
            ))}
          </ul>
        </div>
      )}

      {suggestions.length === 0 && (
        <div className="success-message">
          ✓ Your resume is optimized for ATS!
        </div>
      )}

      {/* Improvement Panel */}
      <ImprovementPanel resumeData={resumeData} />
    </div>
  );
}

export default ATSScoreMeter;
