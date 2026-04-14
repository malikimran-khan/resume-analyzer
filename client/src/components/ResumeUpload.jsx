import React, { useState } from 'react';
import axios from 'axios';
import { FaCloudUploadAlt } from 'react-icons/fa';
import { MdOutlineTipsAndUpdates } from 'react-icons/md';
import { ImSpinner2 } from 'react-icons/im';

export default function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [suggestions, setSuggestions] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      alert('Please select a file first.');
      return;
    }

    const formData = new FormData();
    formData.append('resume', file);
    setLoading(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const res = await axios.post(
        `${apiUrl}/resume/analyze`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
        }
      );
      setSuggestions(res.data.suggestions);
    } catch (err) {
      alert('Error analyzing resume');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#013A63] via-[#03506F] to-[#012E40] text-white flex justify-center items-center px-4">
      <div className="bg-[#021d30] p-8 rounded-xl shadow-2xl w-full max-w-xl transition duration-300 hover:shadow-cyan-500/30">
        <div className="flex items-center justify-center gap-2 mb-6">
          <FaCloudUploadAlt className="text-4xl text-cyan-400 animate-bounce" />
          <h2 className="text-3xl font-bold text-cyan-300">Resume Analyzer</h2>
        </div>

        <input
          type="file"
          accept=".pdf,.txt"
          onChange={handleFileChange}
          className="block w-full mb-4 p-2 text-sm text-white bg-[#023047] border border-cyan-700 rounded focus:outline-none file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-cyan-600 file:text-white hover:file:bg-cyan-700"
        />

        <button
          onClick={handleUpload}
          disabled={loading}
          className={`w-full flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-700 transition duration-200 text-white px-4 py-2 font-semibold rounded ${
            loading ? 'opacity-70 cursor-not-allowed' : ''
          }`}
        >
          {loading ? (
            <>
              <ImSpinner2 className="animate-spin text-lg" />
              Analyzing...
            </>
          ) : (
            'Analyze Resume'
          )}
        </button>

        {suggestions && (
          <div className="mt-8 animate-fade-in">
            <div className="flex items-center gap-2 mb-2">
              <MdOutlineTipsAndUpdates className="text-2xl text-lime-300" />
              <h3 className="text-xl font-semibold text-lime-300">Suggestions:</h3>
            </div>
            <pre className="bg-[#012a38] text-green-300 p-4 rounded whitespace-pre-wrap border border-cyan-500">
              {suggestions}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
