import { useNavigate } from 'react-router-dom';
import './HomePage.css';

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-headline">Build a Resume That Gets Read.</h1>
          <p className="hero-subheadline">
            Create a professional, ATS-friendly resume with our AI-powered builder.
          </p>
          <button className="cta-button" onClick={() => navigate('/builder')}>
            Start Building
          </button>
        </div>
        <div className="hero-visual">
          <div className="resume-mockup">
            <div className="mockup-header"></div>
            <div className="mockup-section"></div>
            <div className="mockup-section short"></div>
            <div className="mockup-section"></div>
          </div>
        </div>
      </div>
      
      <div className="features-section">
        <div className="feature-card">
          <div className="feature-icon">📝</div>
          <h3>Easy to Build</h3>
          <p>Simple form-based interface to capture your experience</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">👁️</div>
          <h3>Live Preview</h3>
          <p>See your resume take shape in real-time</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">✨</div>
          <h3>Premium Design</h3>
          <p>Clean, professional templates that stand out</p>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
