# Resume Analyzer - Complete User Guide

## 🚀 Quick Start

### Running the Application

**On Windows:**
```bash
double-click: start.bat
```

**On Mac/Linux:**
```bash
bash start.sh
```

**Manual Start:**
```bash
# Terminal 1: Start Backend
cd server
npm run dev

# Terminal 2: Start Frontend  
cd client
npm run dev
```

### Access the App

- **Frontend**: http://localhost:5173 (or next available port)
- **Backend**: http://localhost:5000

## 📋 What's Included in the Redesign

### 1. **Hero Section** ✨
- Animated gradient background with floating blobs
- Drag & drop file upload zone
- Large, clear CTA button
- File format indicators (PDF, DOC, DOCX, TXT)
- Responsive design for all devices

### 2. **Loading State** ⏳
- Full-screen overlay with glass morphism
- Animated spinner and progress bar
- Contextual messaging
- Professional appearance

### 3. **Results Dashboard** 📊
The app displays analysis results in a beautiful dashboard with:

#### Score Card
- Circular progress indicator showing overall resume score (0-100%)
- Color-coded feedback:
  - 🟢 Green (80+): Excellent
  - 🟡 Amber (60-79): Good
  - 🔴 Red (0-59): Needs improvement
- Contextual status messages

#### Data Cards
Organized information about your resume:
- **Contact Info** - Extracted contact details
- **Skills** - Presented as colorful badges
- **Experience** - Work history summary
- **Education** - Educational background

#### Suggestions Card
AI-powered recommendations organized by priority:
- ✅ **Positive** - Things you're doing well (green)
- ⚠️ **Warnings** - Areas to improve (amber)
- 🔴 **Critical** - Important issues (red)

#### Action Buttons
- Analyze Another Resume - Upload a new file
- Download Results - Print/save as PDF

### 4. **Navigation** 🧭
- Sticky top navbar with glassmorphism
- Gradient brand logo
- Quick access to analyze another resume
- Fully responsive

### 5. **Footer** 📌
- Company information
- Feature highlights
- Responsive grid layout

## 🎨 Design Features

### Color Scheme
The app uses a professional blue/cyan color palette:
- Deep Navy (#013A63) - Primary brand color
- Ocean Blue (#0096C7) - Secondary accent
- Cyan (#00B4D8) - Highlights and interactive elements
- Soft Grey (#F0F4F8) - Light backgrounds
- White (#FFFFFF) - Cards and surfaces

All colors are easily customizable in `src/styles/theme.css`

### Animations
- Smooth fade-in transitions for all cards
- Hover effects on interactive elements
- Animated loading spinner and progress bar
- Button animations (scale and tap effects)
- Background blob animations

### Responsive Design
Works perfectly on:
- 📱 **Mobile** (phones)
- 📱 **Tablet** (iPad, Android tablets)
- 🖥️ **Desktop** (computer monitors, wide screens)

## 📝 File Upload Guide

### Supported Formats
- ✅ PDF (.pdf)
- ✅ Word Document (.doc, .docx)
- ✅ Text File (.txt)

### How to Upload
1. **Drag & Drop**: Drag your resume file directly onto the upload zone
2. **Click to Browse**: Click the upload zone to open file browser
3. Both methods work interchangeably

### File Size Limit
Maximum 10MB (typically resumes are < 1MB)

## 📊 Understanding Your Results

### Resume Score
The circular progress ring shows your overall score:
- **What it measures**: Quality of resume formatting, content, and keywords
- **How to improve**: Follow the suggestions in the "Suggestions & Improvements" section

### Suggestions
Each suggestion includes:
- **Icon**: Quick visual indication of type
- **Color**: Indicates importance/priority
- **Text**: Specific actionable feedback

### Skills Found
Your resume's identified skills are shown as colorful badges, making it easy to:
- Verify what was detected
- See what keywords recruiters will notice
- Identify missing skills to add

## 🔧 Technical Details

### Technology Stack
- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + Custom CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **File Upload**: React Dropzone
- **Notifications**: React Hot Toast

### Browser Compatibility
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## ⚙️ Configuration

### Environment Variables
Create a `.env` file in the client folder:
```
VITE_API_URL=http://localhost:5000/api
```

### Backend Connection
The frontend automatically connects to:
- Default: `http://localhost:5000/api`
- Customizable via environment variable

## 🐛 Troubleshooting

### Port Already in Use
**Problem**: "Port 5173 is already in use"
**Solution**: The dev server will automatically try ports 5174, 5175, etc.

### Styles Not Loading
**Problem**: CSS variables not applying
**Solution**: 
1. Hard refresh: `Ctrl+F5`
2. Clear browser cache
3. Restart dev server

### File Upload Not Working
**Problem**: Can't upload file
**Solution**:
1. Ensure backend is running on port 5000
2. Check browser console for errors (F12)
3. Try a different file format
4. Ensure file is under 10MB

### "Cannot connect to backend"
**Problem**: Connection refused error
**Solution**:
1. Ensure server is running: `cd server && npm run dev`
2. Check that port 5000 is available
3. Verify API URL in `.env` file

## 📱 Mobile App Experience

The app is fully responsive and works great on phones:
- Single-column layout on mobile
- Touch-friendly buttons
- Large tap targets
- Optimized spacing and typography
- Fast loading even on slower connections

## 💾 Data Privacy

The app:
- Processes files locally
- Sends files to backend for analysis only
- Does not store files permanently
- Does not share data with third parties
- Uses secure HTTPS in production

## 🎯 Best Practices

### For Best Results
1. **Use a well-formatted resume** - Clear structure helps AI analysis
2. **Include relevant skills** - Keywords matter for scoring
3. **Add quantity to experience** - Years worked, impact metrics
4. **Check all suggestions** - Implement recommended improvements
5. **Analyze multiple times** - Track improvements over time

### File Format Tips
- **PDF**: Best for preserving formatting
- **DOCX**: Good compatibility, easier to edit
- **DOC**: Older format but still supported
- **TXT**: Simplest format, less formatting

## 📞 Support

### Getting Help
1. Check browser console (F12) for error messages
2. Verify all services are running
3. Try clearing cache and restarting
4. Check internet connection

### Reporting Issues
If something doesn't work:
1. Note the error message
2. Check the console (F12)
3. Describe steps to reproduce
4. Include browser/OS information

## 🎓 Learning Resources

### Frontend Documentation
- [React Docs](https://react.dev)
- [Framer Motion](https://www.framer.com/motion/)
- [Tailwind CSS](https://tailwindcss.com)
- [Lucide Icons](https://lucide.dev)

### Backend Integration
- See `FRONTEND_REDESIGN_SUMMARY.md` for detailed integration info
- Check `src/constants.js` for API endpoints
- Review `src/App.jsx` for state management

## 🚀 Next Steps

### Customization
- Change colors in `src/styles/theme.css`
- Modify animations in component CSS files
- Add new features in the `components` folder

### Deployment
1. Run `npm run build` to create production build
2. Deploy `dist` folder to your hosting service
3. Ensure backend is accessible from production URL
4. Update `.env` with production API URL

### Monitoring
- Track user interactions
- Monitor API response times
- Log errors for debugging
- Gather user feedback

## 📝 Version Info

- **Client Version**: 1.0.0 (Redesigned)
- **Frontend Framework**: React 19.1.0
- **Build Tool**: Vite 7.3.2
- **Last Updated**: April 2026

## ✨ Credits

Redesigned with modern UI/UX best practices using:
- Framer Motion for animations
- Lucide React for icons
- Tailwind CSS for styling
- React Dropzone for file uploads
- React Hot Toast for notifications

---

**Enjoy your beautifully redesigned Resume Analyzer! 🎉**
