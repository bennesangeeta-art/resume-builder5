import { TEMPLATES, saveTemplatePreference } from '../utils/templates';
import './TemplateSelector.css';

function TemplateSelector({ currentTemplate, onTemplateChange }) {
  const handleChange = (template) => {
    saveTemplatePreference(template);
    onTemplateChange(template);
  };

  return (
    <div className="template-selector">
      <div className="template-label">Template:</div>
      <div className="template-options">
        <button
          className={`template-btn ${currentTemplate === TEMPLATES.CLASSIC ? 'active' : ''}`}
          onClick={() => handleChange(TEMPLATES.CLASSIC)}
        >
          Classic
        </button>
        <button
          className={`template-btn ${currentTemplate === TEMPLATES.MODERN ? 'active' : ''}`}
          onClick={() => handleChange(TEMPLATES.MODERN)}
        >
          Modern
        </button>
        <button
          className={`template-btn ${currentTemplate === TEMPLATES.MINIMAL ? 'active' : ''}`}
          onClick={() => handleChange(TEMPLATES.MINIMAL)}
        >
          Minimal
        </button>
      </div>
    </div>
  );
}

export default TemplateSelector;
