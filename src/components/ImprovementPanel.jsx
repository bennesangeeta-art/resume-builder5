import './ImprovementPanel.css';

function ImprovementPanel({ resumeData }) {
  const improvements = [];

  // Check projects
  if (!resumeData.projects || resumeData.projects.length < 2) {
    improvements.push({
      priority: 1,
      text: 'Add at least 2 projects to showcase your work.'
    });
  }

  // Check for numbers in experience/projects
  const hasNumbers = checkForNumbers(resumeData.experience) || 
                     checkForNumbers(resumeData.projects);
  if (!hasNumbers) {
    improvements.push({
      priority: 2,
      text: 'Add measurable impact (numbers, %, $, k) in your bullets.'
    });
  }

  // Check summary length
  if (resumeData.summary) {
    const wordCount = resumeData.summary.trim().split(/\s+/).length;
    if (wordCount < 40) {
      improvements.push({
        priority: 3,
        text: 'Expand your summary to 40–120 words.'
      });
    }
  } else {
    improvements.push({
      priority: 3,
      text: 'Add a professional summary.'
    });
  }

  // Check skills
  if (!resumeData.skills || resumeData.skills.length < 8) {
    improvements.push({
      priority: 4,
      text: `Add more skills (target 8+, currently have ${resumeData.skills?.length || 0}).`
    });
  }

  // Check experience
  if (!resumeData.experience || resumeData.experience.length === 0) {
    improvements.push({
      priority: 5,
      text: 'Add work experience or internship/project work.'
    });
  }

  // Sort by priority and take top 3
  const topImprovements = improvements
    .sort((a, b) => a.priority - b.priority)
    .slice(0, 3)
    .map(imp => imp.text);

  if (topImprovements.length === 0) {
    return (
      <div className="improvement-panel success">
        <div className="success-icon">✓</div>
        <div className="success-text">Your resume is well-structured!</div>
      </div>
    );
  }

  return (
    <div className="improvement-panel">
      <h4 className="panel-title">Top 3 Improvements</h4>
      <ul className="improvements-list">
        {topImprovements.map((improvement, index) => (
          <li key={index} className="improvement-item">
            <span className="number">{index + 1}</span>
            <span className="text">{improvement}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const checkForNumbers = (items) => {
  if (!items || items.length === 0) return false;
  
  const numberPattern = /(\d+%|\d+k|\$\d+|\d+\.\d+|X\d+|\dx|\d+x)/i;
  
  return items.some(item => {
    const text = Object.values(item).join(' ');
    return numberPattern.test(text);
  });
};

export default ImprovementPanel;
