// Storage key for resume data
const RESUME_DATA_KEY = 'resumeBuilderData';

/**
 * Save resume data to localStorage
 */
export const saveResumeData = (data) => {
  try {
    localStorage.setItem(RESUME_DATA_KEY, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error('Failed to save resume data:', error);
    return false;
  }
};

/**
 * Load resume data from localStorage
 */
export const loadResumeData = () => {
  try {
    const stored = localStorage.getItem(RESUME_DATA_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.error('Failed to load resume data:', error);
    return null;
  }
};

/**
 * Clear resume data from localStorage
 */
export const clearResumeData = () => {
  try {
    localStorage.removeItem(RESUME_DATA_KEY);
    return true;
  } catch (error) {
    console.error('Failed to clear resume data:', error);
    return false;
  }
};
