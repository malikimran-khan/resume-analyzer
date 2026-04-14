import React from 'react';
import { motion } from 'framer-motion';
import './Navbar.css';
import { Menu, X } from 'lucide-react';

export default function Navbar({ onAnalyzeAnother }) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h1>Resume Analyzer</h1>
          <p>Powered by AI</p>
        </div>

        {onAnalyzeAnother && (
          <motion.button
            className="navbar-cta"
            onClick={onAnalyzeAnother}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Analyze Another Resume
          </motion.button>
        )}
      </div>
    </nav>
  );
}
