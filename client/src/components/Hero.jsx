import React from 'react';
import { motion } from 'framer-motion';
import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Cloud, FileText, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import './Hero.css';

export default function Hero({ onFileSelect, isLoading }) {
  const onDrop = useCallback(
    (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        
        // Validate file type
        const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
        
        if (!validTypes.includes(file.type)) {
          toast.error('Please upload a PDF, DOC, DOCX, or TXT file');
          return;
        }
        
        onFileSelect(file);
      }
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt'],
    },
    multiple: false,
    disabled: isLoading,
  });

  return (
    <div className="hero-container">
      {/* Animated Background */}
      <div className="hero-background">
        <div className="gradient-blob blob-1"></div>
        <div className="gradient-blob blob-2"></div>
        <div className="gradient-blob blob-3"></div>
      </div>

      <div className="hero-content">
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="hero-headline"
        >
          <h1>Analyze Your Resume with AI</h1>
          <p>Get instant feedback and actionable insights to improve your resume</p>
        </motion.div>

        {/* Upload Zone */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="upload-zone-wrapper"
        >
          <div
            {...getRootProps()}
            className={`upload-zone ${isDragActive ? 'active' : ''} ${isLoading ? 'disabled' : ''}`}
          >
            <input {...getInputProps()} />
            
            <div className="upload-icon">
              <Cloud size={48} />
            </div>

            <h2>Drop your resume here</h2>
            <p>or click to browse from your computer</p>

            <div className="file-formats">
              <span className="format-badge">PDF</span>
              <span className="format-badge">DOC</span>
              <span className="format-badge">DOCX</span>
              <span className="format-badge">TXT</span>
            </div>

            {isDragActive && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="drag-overlay"
              >
                <p>Drop your resume here</p>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* CTA Button Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="cta-info"
        >
          <p>
            <ArrowRight size={16} />
            Secure and fast analysis
          </p>
        </motion.div>
      </div>
    </div>
  );
}
