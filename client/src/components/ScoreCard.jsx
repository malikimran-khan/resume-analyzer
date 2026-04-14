import React from 'react';
import { motion } from 'framer-motion';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import './ScoreCard.css';

export default function ScoreCard({ score = 75 }) {
  const getScoreColor = (score) => {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'danger';
  };

  const scoreColor = getScoreColor(score);
  const colorMap = {
    success: 'var(--color-success)',
    warning: 'var(--color-warning)',
    danger: 'var(--color-danger)',
  };

  return (
    <motion.div
      className="score-card"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2>Resume Score</h2>
      
      <div className="score-circle">
        <CircularProgressbar
          value={score}
          text={`${score}%`}
          styles={buildStyles({
            rotation: 0.25,
            strokeLinecap: 'round',
            textSize: '28px',
            pathTransitionDuration: 1,
            pathColor: colorMap[scoreColor],
            textColor: colorMap[scoreColor],
            trailColor: '#E5E7EB',
            backgroundColor: '#ffffff',
          })}
        />
      </div>

      <motion.div
        className={`score-status ${scoreColor}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {scoreColor === 'success' && (
          <>
            <p className="status-title">Great Resume!</p>
            <p className="status-text">Your resume looks professional and well-structured.</p>
          </>
        )}
        {scoreColor === 'warning' && (
          <>
            <p className="status-title">Good Job!</p>
            <p className="status-text">You're on the right track. Check our suggestions below.</p>
          </>
        )}
        {scoreColor === 'danger' && (
          <>
            <p className="status-title">Room for Improvement</p>
            <p className="status-text">Follow our recommendations to strengthen your resume.</p>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
