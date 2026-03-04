/**
 * Generate plain text version of resume
 */
export const generatePlainTextResume = (resumeData) => {
  if (!resumeData) return '';

  const lines = [];

  // Name
  if (resumeData.personalInfo?.name) {
    lines.push(resumeData.personalInfo.name);
    lines.push('='.repeat(resumeData.personalInfo.name.length));
    lines.push('');
  }

  // Contact Information
  const contactParts = [];
  if (resumeData.personalInfo?.email) contactParts.push(resumeData.personalInfo.email);
  if (resumeData.personalInfo?.phone) contactParts.push(resumeData.personalInfo.phone);
  if (resumeData.personalInfo?.location) contactParts.push(resumeData.personalInfo.location);
  
  if (contactParts.length > 0) {
    lines.push(contactParts.join(' | '));
    lines.push('');
  }

  // Links
  if (resumeData.links?.github || resumeData.links?.linkedin) {
    const linkParts = [];
    if (resumeData.links.github) linkParts.push(`GitHub: ${resumeData.links.github}`);
    if (resumeData.links.linkedin) linkParts.push(`LinkedIn: ${resumeData.links.linkedin}`);
    lines.push(linkParts.join(' | '));
    lines.push('');
  }

  // Summary
  if (resumeData.summary) {
    lines.push('SUMMARY');
    lines.push('-'.repeat(7));
    lines.push(resumeData.summary);
    lines.push('');
  }

  // Education
  if (resumeData.education && resumeData.education.length > 0) {
    lines.push('EDUCATION');
    lines.push('-'.repeat(9));
    resumeData.education.forEach(edu => {
      const degree = edu.degree || '';
      const school = edu.school || '';
      const year = edu.year || '';
      
      if (degree || school) {
        lines.push(`${degree}${degree && school ? ' - ' : ''}${school}${year ? ` (${year})` : ''}`);
      }
    });
    lines.push('');
  }

  // Experience
  if (resumeData.experience && resumeData.experience.length > 0) {
    lines.push('EXPERIENCE');
    lines.push('-'.repeat(10));
    resumeData.experience.forEach(exp => {
      const position = exp.position || '';
      const company = exp.company || '';
      const duration = exp.duration || '';
      const description = exp.description || '';
      
      if (position || company) {
        lines.push(`${position}${position && company ? ' at ' : ''}${company} ${duration ? `[${duration}]` : ''}`);
        if (description) {
          lines.push(`  • ${description}`);
        }
      }
    });
    lines.push('');
  }

  // Projects
  if (resumeData.projects && resumeData.projects.length > 0) {
    lines.push('PROJECTS');
    lines.push('-'.repeat(8));
    resumeData.projects.forEach(proj => {
      const name = proj.name || '';
      const description = proj.description || '';
      
      if (name) {
        lines.push(name);
        if (description) {
          lines.push(`  • ${description}`);
        }
      }
    });
    lines.push('');
  }

  // Skills
  if (resumeData.skills && resumeData.skills.length > 0) {
    lines.push('SKILLS');
    lines.push('-'.repeat(6));
    lines.push(resumeData.skills.join(', '));
    lines.push('');
  }

  return lines.join('\n');
};

/**
 * Copy resume text to clipboard
 */
export const copyResumeToClipboard = async (resumeData) => {
  try {
    const plainText = generatePlainTextResume(resumeData);
    await navigator.clipboard.writeText(plainText);
    return { success: true };
  } catch (error) {
    console.error('Failed to copy resume:', error);
    return { 
      success: false, 
      error: 'Failed to copy to clipboard' 
    };
  }
};

/**
 * Validate resume for export
 */
export const validateResumeForExport = (resumeData) => {
  const warnings = [];

  if (!resumeData.personalInfo?.name || resumeData.personalInfo.name.trim() === '') {
    warnings.push('Name is missing');
  }

  const hasExperience = resumeData.experience && resumeData.experience.length > 0;
  const hasProjects = resumeData.projects && resumeData.projects.length > 0;

  if (!hasExperience && !hasProjects) {
    warnings.push('Add at least one project or experience entry');
  }

  return {
    isValid: warnings.length === 0,
    warnings
  };
};
