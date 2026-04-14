# 📄 Resume Analyzer - AI-Powered Resume Analysis Tool

![Resume Analyzer](https://img.shields.io/badge/Version-1.0.0-blue)
![React](https://img.shields.io/badge/React-19.1.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-Required-green)
![License](https://img.shields.io/badge/License-MIT-green)

## 🎯 Project Overview

**Resume Analyzer** is a full-stack web application that uses artificial intelligence (OpenAI) to analyze resumes and provide instant, actionable feedback. The tool helps job seekers evaluate their resume quality and get personalized suggestions for improvement.

### Purpose

The Resume Analyzer solves a common problem: **How can job seekers know if their resume is good enough?**

This application:
- ✅ Analyzes resume content and structure
- ✅ Provides an overall score (0-100%)
- ✅ Extracts key information (skills, experience, education)
- ✅ Generates AI-powered improvement suggestions
- ✅ Identifies missing keywords and opportunities
- ✅ Offers actionable recommendations to enhance resume quality

Ideal for:
- 👤 Job seekers preparing for applications
- 🎓 Students entering the job market
- 💼 Career changers looking to refresh resumes
- 🚀 Professionals aiming to stand out

## 💡 Key Features

### For Users
- 🎨 **Modern Beautiful UI** - Professional SaaS-style design
- 📱 **Fully Responsive** - Works on desktop, tablet, and mobile
- ⚡ **Fast Analysis** - Real-time AI-powered resume evaluation
- 🎯 **Actionable Feedback** - Specific, implementable suggestions
- 📊 **Visual Score** - Easy-to-understand circular progress indicator
- 🏷️ **Skill Detection** - Automatically identifies and displays skills
- 🔄 **Multiple Uploads** - Analyze as many resumes as you want

### For Developers
- 🏗️ **Modular Architecture** - Clean component-based structure
- 🚀 **Modern Tech Stack** - React 19, Vite, Tailwind CSS
- 🎬 **Smooth Animations** - Framer Motion integration
- 📦 **Well-Documented** - Comprehensive guides included
- 🔌 **Easy to Extend** - Simple API integration
- 🛠️ **Customizable** - Color scheme and animations easily modified

## 🏛️ Project Architecture

### Tech Stack

#### Frontend
- **Framework**: React 19
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS 4 + Custom CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **File Upload**: React Dropzone
- **Progress Indicator**: React Circular Progressbar
- **Notifications**: React Hot Toast
- **HTTP Client**: Axios

#### Backend
- **Runtime**: Node.js
- **Framework**: Express.js 5
- **Database**: MongoDB 8
- **AI/ML**: LangChain + OpenAI API
- **File Processing**: Multer + PDF Parse
- **Authentication**: JWT (jsonwebtoken)
- **Password Security**: bcryptjs

#### DevTools
- **Package Manager**: npm
- **Code Quality**: ESLint
- **Development Server**: Vite Dev Server

### Folder Structure

```
resume-analyzer/
├── client/                          # Frontend (React)
│   ├── src/
│   │   ├── components/              # React components
│   │   │   ├── Hero.jsx             # Upload page
│   │   │   ├── LoadingState.jsx     # Loading screen
│   │   │   ├── ScoreCard.jsx        # Score display
│   │   │   ├── DataCard.jsx         # Reusable data card
│   │   │   ├── SuggestionsCard.jsx  # AI suggestions
│   │   │   ├── ResultsPage.jsx      # Results dashboard
│   │   │   ├── Navbar.jsx           # Navigation
│   │   │   └── Footer.jsx           # Footer
│   │   ├── styles/
│   │   │   └── theme.css            # CSS variables & theme
│   │   ├── App.jsx                  # Main app component
│   │   ├── App.css                  # App styles
│   │   ├── main.jsx                 # Entry point
│   │   ├── index.css                # Global styles
│   │   └── constants.js             # API config
│   ├── .env                         # Environment variables
│   ├── vite.config.js               # Vite configuration
│   ├── package.json                 # Dependencies
│   └── index.html                   # HTML template
│
├── server/                          # Backend (Node.js)
│   ├── ai/
│   │   └── resumeAnalyzer.js        # OpenAI integration
│   ├── controllers/
│   │   └── resumeController.js      # API logic
│   ├── models/
│   │   └── Resume.js                # MongoDB schema
│   ├── routes/
│   │   └── resumeRoutes.js          # API routes
│   ├── config/
│   │   └── db.js                    # Database connection
│   ├── .env                         # Environment variables
│   ├── server.js                    # Server entry point
│   └── package.json                 # Dependencies
│
├── .env.example                     # Example environment file
├── README.md                        # This file
├── USER_GUIDE.md                    # User guide
├── FRONTEND_REDESIGN_SUMMARY.md     # Frontend details
├── REDESIGN_GUIDE.md                # Design system guide
└── start.bat / start.sh             # Quick start scripts
```

## 🚀 Quick Start Guide

### Prerequisites

Before you begin, ensure you have installed:
- **Node.js** (v16.0.0 or higher) - [Download](https://nodejs.org/)
- **npm** (v8.0.0 or higher) - Comes with Node.js
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **OpenAI API Key** - [Get here](https://platform.openai.com/api-keys)

### 1️⃣ Clone the Repository

```bash
# Clone the repository
git clone https://github.com/malikimran-khan/resume-analyzer.git

# Navigate to project directory
cd resume-analyzer
```

### 2️⃣ Setup Environment Variables

#### Backend Setup

Create `.env` file in the `server` folder:

```bash
cd server
```

Create `.env` file with the following content:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/resume-analyzer

# OpenAI API
OPENAI_API_KEY=sk-your-actual-api-key-here
```

**Important**: Replace `sk-your-actual-api-key-here` with your actual OpenAI API key.

#### Frontend Setup

Create `.env` file in the `client` folder:

```bash
cd ../client
```

Create `.env` file with the following content:

```env
# API Configuration
VITE_API_URL=http://localhost:5000/api
```

### 3️⃣ Install Dependencies

#### Backend Dependencies

```bash
cd server
npm install
```

#### Frontend Dependencies

```bash
cd ../client
npm install
```

### 4️⃣ Start MongoDB

Make sure MongoDB is running on your machine:

**On Windows:**
```bash
# MongoDB should be running as a service
# Or start it manually:
mongod
```

**On Mac:**
```bash
brew services start mongodb-community
```

**On Linux:**
```bash
sudo systemctl start mongod
```

Verify it's running:
```bash
mongo
# Should connect successfully
exit
```

### 5️⃣ Start the Application

You can start both servers in two ways:

#### Option A: Using Quick Start Scripts

**On Windows:**
```bash
# From project root
double-click start.bat
```

**On Mac/Linux:**
```bash
# From project root
bash start.sh
```

#### Option B: Manual Start in Separate Terminals

**Terminal 1 - Start Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Start Frontend:**
```bash
cd client
npm run dev
```

### 6️⃣ Access the Application

Once both servers are running:

- **Frontend**: http://localhost:5173 (or next available port)
- **Backend API**: http://localhost:5000
- **MongoDB**: localhost:27017

You should see the Resume Analyzer homepage with:
- Hero section with file upload
- Animated gradient background
- Drag & drop upload zone

## 📖 How to Use

### Uploading a Resume

1. **Navigate** to http://localhost:5173
2. **Choose upload method**:
   - **Drag & Drop**: Drag your resume file onto the upload zone
   - **Click to Browse**: Click the zone to open file browser
3. **Supported formats**: PDF, DOC, DOCX, TXT
4. **File size limit**: Max 10MB
5. **Click** "Analyze My Resume" button or it may start automatically

### Viewing Results

After analysis completes, you'll see:

1. **Resume Score** - Circular progress indicator (0-100%)
   - 🟢 80+: Excellent
   - 🟡 60-79: Good
   - 🔴 <60: Needs Improvement

2. **Data Cards** - Organized information:
   - Contact Information
   - Skills Found (as colorful badges)
   - Experience Summary
   - Education Background

3. **Suggestions** - AI-powered recommendations:
   - ✅ Positive (things you're doing well)
   - ⚠️ Warnings (areas to improve)
   - 🔴 Critical (important issues)

4. **Action Buttons**:
   - Analyze Another Resume
   - Download Results (print/PDF)

## ⚙️ Configuration Guide

### Changing the Color Scheme

Edit `client/src/styles/theme.css`:

```css
:root {
  --color-primary: #013A63;      /* Change this */
  --color-secondary: #0096C7;    /* Change this */
  --color-accent: #00B4D8;       /* Change this */
  /* ... other colors ... */
}
```

Current color palette:
- Primary (Deep Navy): `#013A63`
- Secondary (Ocean Blue): `#0096C7`
- Accent (Cyan): `#00B4D8`
- Background: `#F0F4F8`
- Success: `#38B000`
- Warning: `#FFB703`
- Danger: `#E63946`

### Customizing API Endpoint

Edit `client/.env`:

```env
VITE_API_URL=http://your-api-url.com/api
```

Or modify `client/src/constants.js`:

```javascript
export const API_BASE_URL = 'http://your-api-url.com/api';
```

### OpenAI Configuration

Edit `server/.env`:

```env
# Use your OpenAI API key
OPENAI_API_KEY=sk-your-key-here

# Or use a different model (optional)
OPENAI_MODEL=gpt-3.5-turbo  # default
```

## 🔧 Development Commands

### Backend Commands

```bash
cd server

# Start development server with auto-reload
npm run dev

# Run production server
npm start

# Run tests (if available)
npm test
```

### Frontend Commands

```bash
cd client

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## 📊 API Endpoints

### Resume Analysis

**Endpoint**: `POST /api/resume/analyze`

**Request**:
```
Content-Type: multipart/form-data

Form Data:
  - resume: File (PDF, DOC, DOCX, TXT)
```

**Response** (Success):
```json
{
  "suggestions": "AI analysis results...",
  "fileName": "resume.pdf",
  "timestamp": "2026-04-14T..."
}
```

**Response** (Error):
```json
{
  "message": "Error message here",
  "error": "Detailed error"
}
```

## 🐛 Troubleshooting

### Issue: "Cannot connect to backend"

**Solution**:
1. Ensure backend is running: `cd server && npm run dev`
2. Check port 5000 is available: `netstat -ano | findstr :5000`
3. Verify MongoDB is running
4. Check `client/.env` for correct API URL

### Issue: "MongoDB connection failed"

**Solution**:
1. Ensure MongoDB is running
2. Check connection string in `server/.env`
3. Verify MongoDB is accessible on `localhost:27017`
4. Try: `mongo` in terminal to test connection

### Issue: "OpenAI API Error"

**Solution**:
1. Verify your API key is correct in `server/.env`
2. Check you have sufficient API credits
3. Ensure the API key has proper permissions
4. Try a test request in OpenAI dashboard

### Issue: "Port already in use"

**Solution**:
1. Kill the process using the port
2. Dev server will auto-switch to next port (5174, 5175, etc.)
3. Or manually specify port: `VITE_PORT=5180 npm run dev`

### Issue: "CSS not loading / colors wrong"

**Solution**:
1. Hard refresh: `Ctrl+F5` (Windows) or `Cmd+Shift+R` (Mac)
2. Clear browser cache
3. Restart dev server
4. Check `src/styles/theme.css` exists

### Issue: "File upload not working"

**Solution**:
1. Check file format (PDF, DOC, DOCX, TXT only)
2. Verify file size under 10MB
3. Check browser console for errors (F12)
4. Ensure backend is running
5. Try different file format

## 🚀 Deployment

### Build for Production

```bash
# Frontend
cd client
npm run build
# Creates 'dist' folder

# Backend
# Ensure all env variables are set in production
# Deploy server.js with node
```

### Deployment Platforms

#### Frontend (Static Site)
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

#### Backend (Node.js)
- Heroku
- Railway
- Render
- AWS EC2
- DigitalOcean

#### Database (MongoDB)
- MongoDB Atlas (Cloud)
- Self-hosted MongoDB
- AWS DocumentDB

#### AI (OpenAI)
- Use OpenAI API directly
- No additional deployment needed

## 📚 Documentation Files

- **README.md** - This file (overview & setup)
- **USER_GUIDE.md** - Detailed user guide
- **FRONTEND_REDESIGN_SUMMARY.md** - Frontend architecture
- **REDESIGN_GUIDE.md** - Design system documentation
- **PROJECT_OVERVIEW.md** - Project structure details

## 🤝 Contributing

Issues and pull requests are welcome!

### To Contribute:
1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a pull request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 🔐 Security Notes

### Best Practices
- Never commit `.env` files with real API keys
- Always use environment variables for secrets
- Keep OpenAI API key confidential
- Use HTTPS in production
- Validate all file uploads
- Sanitize user input on backend

### API Key Security
- Rotate your OpenAI API key periodically
- Use role-based API key management
- Monitor API usage for suspicious activity
- Never expose API keys in frontend code

## 📞 Support & Contact

### Getting Help
1. Check documentation files
2. Review troubleshooting section
3. Check browser console (F12) for errors
4. Open an issue on GitHub

### Reporting Issues
Please include:
- Error message and stack trace
- Steps to reproduce
- Browser and OS information
- Screenshots if applicable

## 🎯 Roadmap

### Planned Features
- [ ] User authentication & saved analysis history
- [ ] Resume templates
- [ ] Comparison with job descriptions
- [ ] Export report as PDF
- [ ] Collaboration features
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Advanced analytics

### Current Limitations
- Single file upload at a time
- Analysis depends on resume structure
- OpenAI API costs may apply
- No persistent user accounts (yet)

## 📊 Project Statistics

- **Frontend**: 8 React components + CSS styling
- **Backend**: 4 controllers + AI integration
- **Database**: MongoDB with schema validation
- **APIs**: RESTful architecture
- **Animations**: 20+ Framer Motion effects
- **Color Scheme**: 10 carefully selected colors
- **Responsive Breakpoints**: 3 (mobile, tablet, desktop)

## 🎓 Learning Resources

### Frontend Technologies
- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)

### Backend Technologies
- [Express.js Guide](https://expressjs.com)
- [MongoDB Manual](https://docs.mongodb.com/manual/)
- [LangChain Docs](https://js.langchain.com)

### AI/ML
- [OpenAI API Reference](https://platform.openai.com/docs)
- [ChatGPT Best Practices](https://platform.openai.com/docs/guides/gpt-best-practices)

## ✨ Credits

Built with ❤️ using:
- React & Vite for modern frontend development
- Express.js & Node.js for backend
- MongoDB for data persistence
- OpenAI for intelligent analysis
- Framer Motion for smooth animations
- Tailwind CSS for styling

## 📝 Version History

### v1.0.0 (Current)
- ✅ Initial release
- ✅ AI-powered resume analysis
- ✅ Modern UI redesign
- ✅ Responsive design
- ✅ Full documentation

## 🎉 Get Started Now!

1. **Clone the repo**
2. **Install dependencies**
3. **Setup environment variables**
4. **Start MongoDB**
5. **Run both servers**
6. **Visit http://localhost:5173**

Happy analyzing! 🚀

---

**Last Updated**: April 14, 2026  
**Maintained By**: Malik Imran Khan  
**Repository**: [github.com/malikimran-khan/resume-analyzer](https://github.com/malikimran-khan/resume-analyzer)
