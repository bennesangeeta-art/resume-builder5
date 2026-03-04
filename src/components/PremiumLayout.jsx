import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './PremiumLayout.css';

const steps = [
  { id: '01-problem', name: 'Problem', number: 1 },
  { id: '02-market', name: 'Market', number: 2 },
  { id: '03-architecture', name: 'Architecture', number: 3 },
  { id: '04-hld', name: 'HLD', number: 4 },
  { id: '05-lld', name: 'LLD', number: 5 },
  { id: '06-build', name: 'Build', number: 6 },
  { id: '07-test', name: 'Test', number: 7 },
  { id: '08-ship', name: 'Ship', number: 8 }
];

function PremiumLayout({ step, totalSteps }) {
  const navigate = useNavigate();
  const params = useParams();
  const currentStepIndex = steps.findIndex(s => s.id === step.id);
  
  const [artifactUploaded, setArtifactUploaded] = useState(false);
  const [screenshotUploaded, setScreenshotUploaded] = useState(false);
  const [buildStatus, setBuildStatus] = useState(null); // null, 'success', 'error'
  const [copySuccess, setCopySuccess] = useState(false);

  // Check if previous step has artifact (for gating)
  useEffect(() => {
    if (currentStepIndex > 0) {
      const prevStep = steps[currentStepIndex - 1];
      const prevArtifact = localStorage.getItem(`rb_step_${prevStep.number}_artifact`);
      
      if (!prevArtifact && currentStepIndex > 0) {
        // Navigate back to previous step if no artifact
        navigate(`/rb/${prevStep.id}`);
      }
    }
  }, [currentStepIndex, navigate]);

  const handleNext = () => {
    if (!artifactUploaded) return;
    
    if (currentStepIndex < steps.length - 1) {
      navigate(`/rb/${steps[currentStepIndex + 1].id}`);
    } else {
      navigate('/rb/proof');
    }
  };

  const handleCopyToLovable = () => {
    const promptText = `Build step ${step.number}: ${step.name} for AI Resume Builder`;
    navigator.clipboard.writeText(promptText);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const handleBuildInLovable = () => {
    window.open('https://lovable.dev', '_blank');
  };

  const handleArtifactUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const artifactKey = `rb_step_${step.number}_artifact`;
      localStorage.setItem(artifactKey, file.name);
      setArtifactUploaded(true);
    }
  };

  const handleScreenshotUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setScreenshotUploaded(true);
      setBuildStatus('success');
    }
  };

  const handleItWorked = () => {
    setBuildStatus('success');
  };

  const handleError = () => {
    setBuildStatus('error');
  };

  return (
    <div className="premium-layout">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="top-bar-left">AI Resume Builder</div>
        <div className="top-bar-center">
          Project 3 — Step {step.number} of {totalSteps}
        </div>
        <div className="top-bar-right">
          <span className={`status-badge ${artifactUploaded ? 'complete' : 'pending'}`}>
            {artifactUploaded ? '✓ Complete' : '○ In Progress'}
          </span>
        </div>
      </div>

      {/* Context Header */}
      <div className="context-header">
        <h1>Step {step.number}: {step.name}</h1>
        <p className="step-description">
          {getStepDescription(step.id)}
        </p>
      </div>

      {/* Main Content Area */}
      <div className="main-content">
        {/* Main Workspace (70%) */}
        <div className="main-workspace">
          <div className="workspace-content">
            <h2>{step.name} Phase</h2>
            <p>Complete this step to unlock the next phase.</p>
            
            {!artifactUploaded && (
              <div className="gating-message">
                <p>⚠️ Upload your artifact to proceed to the next step</p>
              </div>
            )}
            
            {artifactUploaded && (
              <div className="success-message">
                <p>✅ Artifact uploaded successfully!</p>
              </div>
            )}
          </div>
        </div>

        {/* Secondary Build Panel (30%) */}
        <div className="secondary-panel">
          <div className="panel-header">Build Tools</div>
          
          <div className="panel-content">
            <div className="form-group">
              <label>Copy This Into Lovable</label>
              <textarea 
                readOnly 
                value={`Build step ${step.number}: ${step.name} for AI Resume Builder. Focus on creating a professional, production-ready implementation.`}
                rows={4}
              />
              <button 
                className={`copy-btn ${copySuccess ? 'success' : ''}`}
                onClick={handleCopyToLovable}
              >
                {copySuccess ? 'Copied!' : 'Copy'}
              </button>
            </div>

            <button className="build-btn" onClick={handleBuildInLovable}>
              🚀 Build in Lovable
            </button>

            <div className="feedback-section">
              <div className="feedback-buttons">
                <button 
                  className="feedback-btn success" 
                  onClick={handleItWorked}
                  disabled={buildStatus === 'success'}
                >
                  ✓ It Worked
                </button>
                <button 
                  className="feedback-btn error" 
                  onClick={handleError}
                  disabled={buildStatus === 'error'}
                >
                  ✗ Error
                </button>
              </div>

              {buildStatus && (
                <div className="screenshot-upload">
                  <label>Add Screenshot (Optional)</label>
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={handleScreenshotUpload}
                    disabled={screenshotUploaded}
                  />
                  {screenshotUploaded && (
                    <p className="upload-success">✓ Screenshot uploaded</p>
                  )}
                </div>
              )}
            </div>

            <div className="artifact-upload">
              <label>Upload Artifact (Required)</label>
              <input 
                type="file" 
                onChange={handleArtifactUpload}
                disabled={artifactUploaded}
              />
              {artifactUploaded && (
                <p className="upload-success">✓ Artifact uploaded</p>
              )}
            </div>

            <button 
              className="next-btn" 
              onClick={handleNext}
              disabled={!artifactUploaded}
            >
              {currentStepIndex < steps.length - 1 ? 'Next Step →' : 'Go to Proof →'}
            </button>
          </div>
        </div>
      </div>

      {/* Proof Footer */}
      <div className="proof-footer">
        <div className="progress-tracker">
          {steps.map((s, index) => {
            const isComplete = index <= currentStepIndex && artifactUploaded;
            const isCurrent = index === currentStepIndex;
            
            return (
              <div 
                key={s.id}
                className={`step-indicator ${isComplete ? 'complete' : ''} ${isCurrent ? 'current' : ''}`}
              >
                <div className="step-dot">{isComplete ? '✓' : index + 1}</div>
                <div className="step-label">{s.name}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function getStepDescription(stepId) {
  const descriptions = {
    '01-problem': 'Define the problem statement and user pain points',
    '02-market': 'Analyze market size, competition, and opportunity',
    '03-architecture': 'Design system architecture and tech stack',
    '04-hld': 'Create high-level design with components and APIs',
    '05-lld': 'Detail low-level design with data structures',
    '06-build': 'Implement the core functionality',
    '07-test': 'Write tests and validate functionality',
    '08-ship': 'Deploy and ship to production'
  };
  return descriptions[stepId] || 'Complete this step';
}

export default PremiumLayout;
