# Resume Analyzer - Project Overview

## Project Description
A full-stack web application that analyzes resumes and provides AI-powered suggestions for improvement.

## Technology Stack
- **Frontend**: React 19 + Vite + Tailwind CSS
- **Backend**: Express.js + Node.js
- **Database**: MongoDB
- **AI/ML**: LangChain + OpenAI API
- **File Upload**: Multer
- **Styling**: Tailwind CSS + React Icons

## Project Structure

```
resume-analyzer/
├── client/                    # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   └── ResumeUpload.jsx    # Main upload & analysis component
│   │   ├── App.jsx                 # Main app component
│   │   └── main.jsx                # Entry point
│   ├── vite.config.js              # Vite configuration
│   └── package.json
│
└── server/                    # Express Backend
    ├── ai/
    │   └── resumeAnalyzer.js       # LangChain + OpenAI integration
    ├── controllers/
    │   └── resumeController.js     # API logic
    ├── models/
    │   └── Resume.js               # MongoDB schema
    ├── routes/
    │   └── resumeRoutes.js         # API routes
    ├── config/
    │   └── db.js                   # MongoDB connection
    ├── server.js                   # Express server entry
    └── package.json
```

## Features
- **Resume Upload**: Users can upload PDF or TXT resumes
- **AI Analysis**: Uses OpenAI API via LangChain to analyze resume quality
- **Suggestions**: Provides actionable suggestions for resume improvement
- **Persistent Storage**: Stores uploaded resumes and analysis in MongoDB

## API Endpoints
- `POST /api/resume/analyze` - Upload and analyze resume

## Environment Variables
See `.env.example` files in both client and server directories for required configuration.
