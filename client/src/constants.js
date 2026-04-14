// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const RESUME_ANALYZE_ENDPOINT = `${API_BASE_URL}/resume/analyze`;

// File Upload Configuration
export const SUPPORTED_FILE_TYPES = {
  'application/pdf': ['.pdf'],
  'application/msword': ['.doc'],
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
  'text/plain': ['.txt'],
};

export const FILE_SIZE_LIMIT = 10 * 1024 * 1024; // 10MB

// Animation Timings (in seconds)
export const ANIMATION_TIMINGS = {
  fast: 0.3,
  normal: 0.6,
  slow: 0.8,
};

// Toast Messages
export const TOAST_MESSAGES = {
  success: 'Resume analyzed successfully!',
  error: 'Failed to analyze resume. Please try again.',
  invalidFile: 'Please upload a PDF, DOC, DOCX, or TXT file',
  fileTooBig: 'File size exceeds 10MB limit',
};

// Score Ranges
export const SCORE_RANGES = {
  excellent: { min: 80, color: 'success' },
  good: { min: 60, color: 'warning' },
  needsImprovement: { min: 0, color: 'danger' },
};
