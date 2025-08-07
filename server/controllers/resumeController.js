const { analyzeResume } = require('../ai/resumeAnalyzer');
const Resume = require('../models/Resume');
const pdfParse = require('pdf-parse');

exports.analyze = async (req, res) => {
  try {
    const file = req.file;

    let text = '';
    if (file.mimetype === 'application/pdf') {
      const data = await pdfParse(file.buffer);
      text = data.text;
    } else {
      text = file.buffer.toString();
    }

    const suggestions = await analyzeResume(text);

    const saved = await Resume.create({
      text,
      suggestions,
    });

    res.json({ suggestions, saved });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to analyze resume' });
  }
};
