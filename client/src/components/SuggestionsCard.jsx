import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle } from 'lucide-react';
import './SuggestionsCard.css';

export default function SuggestionsCard({ suggestions }) {
  const parseSuggestions = (text) => {
    if (!text) return [];
    
    // Split by newlines and filter empty lines
    const lines = text.split('\n').filter(line => line.trim());
    
    return lines.map((line, idx) => {
      const trimmed = line.trim();
      const isStrong = trimmed.includes('strong') || trimmed.includes('critical') || trimmed.toLowerCase().includes('error');
      const isPositive = trimmed.includes('good') || trimmed.includes('excellent') || trimmed.includes('✓');
      
      return {
        id: idx,
        text: trimmed.replace(/^[•\-\*]\s*/, ''),
        type: isPositive ? 'positive' : isStrong ? 'critical' : 'warning',
      };
    });
  };

  const parsedSuggestions = parseSuggestions(suggestions);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <motion.div
      className="suggestions-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="suggestions-header">
        <h3>Suggestions & Improvements</h3>
        <p className="suggestions-subtitle">{parsedSuggestions.length} suggestions to improve your resume</p>
      </div>

      <motion.div
        className="suggestions-list"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {parsedSuggestions.length > 0 ? (
          parsedSuggestions.map((suggestion) => (
            <motion.div
              key={suggestion.id}
              className={`suggestion-item ${suggestion.type}`}
              variants={itemVariants}
            >
              <div className="suggestion-icon">
                {suggestion.type === 'positive' ? (
                  <CheckCircle size={20} />
                ) : (
                  <AlertCircle size={20} />
                )}
              </div>
              <p className="suggestion-text">{suggestion.text}</p>
            </motion.div>
          ))
        ) : (
          <motion.div variants={itemVariants} className="no-suggestions">
            <CheckCircle size={48} />
            <p>No suggestions at this time. Your resume looks great!</p>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
