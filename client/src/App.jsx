import React, { useState } from 'react';
import axios from 'axios';
import { Toaster, toast } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import LoadingState from './components/LoadingState';
import ResultsPage from './components/ResultsPage';
import './styles/theme.css';
import './App.css';

export default function App() {
  const [currentState, setCurrentState] = useState('upload'); // 'upload', 'loading', 'results'
  const [analysisData, setAnalysisData] = useState(null);

  const handleFileSelect = async (file) => {
    setCurrentState('loading');

    const formData = new FormData();
    formData.append('resume', file);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const response = await axios.post(`${apiUrl}/resume/analyze`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setAnalysisData(response.data);
      
      // Simulate analysis time for better UX
      setTimeout(() => {
        setCurrentState('results');
        toast.success('Resume analyzed successfully!');
      }, 1500);
    } catch (error) {
      console.error('Error:', error);
      toast.error(error.response?.data?.message || 'Failed to analyze resume. Please try again.');
      setCurrentState('upload');
    }
  };

  const handleAnalyzeAnother = () => {
    setCurrentState('upload');
    setAnalysisData(null);
  };

  return (
    <div className="app">
      <Toaster position="top-right" />
      <Navbar onAnalyzeAnother={currentState === 'results' ? handleAnalyzeAnother : null} />

      <main className="app-main">
        {currentState === 'upload' && (
          <Hero onFileSelect={handleFileSelect} isLoading={currentState === 'loading'} />
        )}

        {currentState === 'loading' && <LoadingState />}

        {currentState === 'results' && analysisData && (
          <ResultsPage data={analysisData} onAnalyzeAnother={handleAnalyzeAnother} />
        )}
      </main>

      <Footer />
    </div>
  );
}
