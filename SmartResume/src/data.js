export const emptyResume = {
  id: '', title: 'My Resume',
  personal: { fullName: '', jobTitle: '', email: '', phone: '', location: '', linkedin: '', github: '', website: '', summary: '' },
  experience: [{ role: '', company: '', location: '', start: '', end: '', description: '' }],
  education: [{ degree: '', institution: '', location: '', start: '', end: '', details: '' }],
  skills: 'JavaScript, React, HTML, CSS',
  projects: [{ name: '', technologies: '', link: '', description: '' }],
  certifications: [{ name: '', issuer: '', date: '' }],
  languages: 'English, Hindi'
};

export const templates = [
  { id: 'classic', name: 'Classic Professional', category: 'Professional', description: 'Traditional single-column layout for broad industry use.' },
  { id: 'modern', name: 'Modern Professional', category: 'Professional', description: 'Contemporary typography with restrained visual accents.' },
  { id: 'fresher', name: 'Fresher / Graduate', category: 'Entry Level', description: 'Highlights education, projects, coursework and potential.' },
  { id: 'developer', name: 'Software Developer', category: 'Technology', description: 'Prioritizes technical skills, projects and engineering experience.' },
  { id: 'executive', name: 'Executive Resume', category: 'Leadership', description: 'Emphasizes leadership, scope and business achievements.' },
  { id: 'minimal', name: 'Minimalist Resume', category: 'Minimal', description: 'Clean monochrome layout with minimal decoration.' },
  { id: 'analyst', name: 'Data Analyst', category: 'Analytics', description: 'Makes analytical tools, projects and measurable impact easy to find.' },
  { id: 'admin', name: 'Business / Administration', category: 'Business', description: 'Focuses on operations, coordination and administration.' }
];
