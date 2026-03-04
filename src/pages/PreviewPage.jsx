import { useState, useEffect } from 'react';
import ResumePreview from '../components/ResumePreview';
import TemplateSelector from '../components/TemplateSelector';
import ExportControls from '../components/ExportControls';
import { loadResumeData } from '../utils/storage';
import { loadTemplatePreference } from '../utils/templates';
import './PreviewPage.css';

const sampleData = {
  personalInfo: {
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '(555) 123-4567',
    location: 'San Francisco, CA'
  },
  summary: 'Experienced software engineer with 5+ years of experience in building scalable web applications. Passionate about creating clean, efficient code and delivering exceptional user experiences.',
  education: [
    {
      degree: 'Bachelor of Science in Computer Science',
      school: 'University of California, Berkeley',
      year: '2018'
    }
  ],
  experience: [
    {
      position: 'Senior Software Engineer',
      company: 'Tech Company Inc.',
      duration: '2020 - Present',
      description: 'Led development of microservices architecture serving 1M+ users'
    },
    {
      position: 'Software Engineer',
      company: 'StartupXYZ',
      duration: '2018 - 2020',
      description: 'Built full-stack web applications using React and Node.js'
    }
  ],
  projects: [
    {
      name: 'E-commerce Platform',
      description: 'Built a complete e-commerce solution with payment integration'
    }
  ],
  skills: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS'],
  links: {
    github: 'github.com/johndoe',
    linkedin: 'linkedin.com/in/johndoe'
  }
};

function PreviewPage() {
  const [resumeData, setResumeData] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(() => {
    return loadTemplatePreference();
  });

  useEffect(() => {
    // Load from localStorage first, fallback to sample data
    const stored = loadResumeData();
    setResumeData(stored || sampleData);
  }, []);

  if (!resumeData) {
    return (
      <div className="preview-page">
        <div className="loading-state">Loading...</div>
      </div>
    );
  }

  return (
    <div className="preview-page">
      <div className="preview-page-container">
        <div className="preview-page-header">
          <h1>Resume Preview</h1>
          <p>Your saved resume with clean, professional layout</p>
        </div>
        
        {/* Template Selector */}
        <div style={{ marginBottom: '24px' }}>
          <TemplateSelector 
            currentTemplate={selectedTemplate}
            onTemplateChange={setSelectedTemplate}
          />
        </div>
        
        {/* Export Controls */}
        <ExportControls resumeData={resumeData} />
        
        <div className="preview-page-content">
          <div className="preview-sheet">
            <ResumePreview 
              data={resumeData} 
              template={selectedTemplate}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default PreviewPage;
