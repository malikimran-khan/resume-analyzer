import React from 'react';
import { motion } from 'framer-motion';
import { Badge } from 'lucide-react';
import './DataCard.css';

export default function DataCard({ title, icon: Icon, data, type = 'list' }) {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  return (
    <motion.div
      className="data-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="card-header">
        <div className="header-title">
          {Icon && <Icon size={24} className="card-icon" />}
          <h3>{title}</h3>
        </div>
      </div>

      <motion.div
        className={`card-content ${type}`}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {type === 'list' && Array.isArray(data) ? (
          <ul className="data-list">
            {data && data.length > 0 ? (
              data.map((item, idx) => (
                <motion.li key={idx} variants={itemVariants}>
                  <span className="list-marker">•</span>
                  {item}
                </motion.li>
              ))
            ) : (
              <motion.li variants={itemVariants} className="empty-state">
                No data available
              </motion.li>
            )}
          </ul>
        ) : type === 'tags' && Array.isArray(data) ? (
          <div className="tags-container">
            {data && data.length > 0 ? (
              data.map((tag, idx) => (
                <motion.span key={idx} variants={itemVariants} className="tag">
                  {tag}
                </motion.span>
              ))
            ) : (
              <motion.span variants={itemVariants} className="empty-state">
                No tags available
              </motion.span>
            )}
          </div>
        ) : type === 'text' ? (
          <motion.p variants={itemVariants} className="text-content">
            {data || 'No content available'}
          </motion.p>
        ) : null}
      </motion.div>
    </motion.div>
  );
}
