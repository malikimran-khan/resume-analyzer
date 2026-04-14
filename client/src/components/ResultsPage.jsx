import React from 'react';
import { motion } from 'framer-motion';
import { User, Briefcase, BookOpen, Zap } from 'lucide-react';
import ScoreCard from './ScoreCard';
import DataCard from './DataCard';
import SuggestionsCard from './SuggestionsCard';
import './ResultsPage.css';

export default function ResultsPage({ data, onAnalyzeAnother }) {
  const parseData = (suggestions) => {
    if (!suggestions) return {};
    
    // This is a simple parser - adjust based on your backend response structure
    const sections = {
      contact: [],
      skills: [],
      experience: [],
      education: [],
      suggestions: suggestions,
      keywords: [],
    };

    // Parse the suggestions text to extract sections
    const lines = suggestions.split('\n');
    let currentSection = null;

    lines.forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed) return;

      if (trimmed.toLowerCase().includes('contact')) {
        currentSection = 'contact';
      } else if (trimmed.toLowerCase().includes('skill')) {
        currentSection = 'skills';
      } else if (trimmed.toLowerCase().includes('experience') || trimmed.toLowerCase().includes('employment')) {
        currentSection = 'experience';
      } else if (trimmed.toLowerCase().includes('education')) {
        currentSection = 'education';
      } else if (currentSection && trimmed !== '') {
        sections[currentSection].push(trimmed);
      }
    });

    return sections;
  };

  const parsedData = parseData(data?.suggestions);

  // Mock score - in production, this would come from backend
  const score = Math.floor(Math.random() * 40) + 60;

  return (
    <div className="results-page">
      <ScoreCard score={score} />

      <div className="results-grid">
        {parsedData.contact && parsedData.contact.length > 0 && (
          <DataCard
            title="Contact Information"
            icon={User}
            data={parsedData.contact}
            type="list"
          />
        )}

        {parsedData.skills && parsedData.skills.length > 0 && (
          <DataCard
            title="Skills Found"
            icon={Zap}
            data={parsedData.skills}
            type="tags"
          />
        )}

        {parsedData.experience && parsedData.experience.length > 0 && (
          <DataCard
            title="Experience"
            icon={Briefcase}
            data={parsedData.experience}
            type="list"
          />
        )}

        {parsedData.education && parsedData.education.length > 0 && (
          <DataCard
            title="Education"
            icon={BookOpen}
            data={parsedData.education}
            type="list"
          />
        )}
      </div>

      <SuggestionsCard suggestions={parsedData.suggestions} />

      <motion.div
        className="results-actions"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <button className="action-button primary" onClick={onAnalyzeAnother}>
          Analyze Another Resume
        </button>
        <button className="action-button secondary" onClick={() => window.print()}>
          Download Results
        </button>
      </motion.div>
    </div>
  );
}
