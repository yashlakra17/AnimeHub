# 🎬 AnimeHub - Complete Anime Streaming Platform

A full-featured anime streaming website with real API integration, admin panel for managing anime, and episode uploads. Built with React, featuring beautiful gradients, smooth animations, and a professional user interface.

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [API Integration](#api-integration)
- [Admin Panel Features](#admin-panel-features)
- [Component Overview](#component-overview)
- [Styling](#styling)
- [Browser Support](#browser-support)

## ✨ Features

### User Website
- **Real-time API Integration**: Fetches anime data from Jikan API (MyAnimeList)
- **Auto-rotating Hero Slideshow**: Displays featured anime with smooth transitions
- **Search Functionality**: Real-time search across anime database
- **Comment Section**: User comments and interactions sidebar
- **Featured Anime Grid**: Responsive card layout with hover animations
- **Top Airing Section**: Shows trending and high-rated anime
- **Three-column Rankings**: Most Popular, Most Favorite, Latest Completed
- **Continue Watching**: Track progress on anime currently watching
- **Genre Browser**: Browse anime by genre categories
- **Responsive Design**: Fully responsive on mobile, tablet, and desktop
- **Dark Theme**: Premium dark interface with vibrant gradient accents

### Admin Panel
- **Add New Anime**: Form to add anime with detailed information
  - Title, Rating, Episodes, Genre, Release Date
  - Description
  - Anime Cover Image Upload
- **Episode Management**: Upload and manage episodes
  - Episode Number, Title, Duration
  - Episode File Upload
  - List of uploaded episodes
- **Anime List Management**:
  - View all anime in database
  - Edit anime information
  - Delete anime entries
  - View anime thumbnails and details
- **Data Persistence**: All data stored in component state (can be integrated with database)
- **Success Messages**: User feedback on actions

## 📁 Project Structure

```
src/
├── App.jsx                           # Main app component with routing
├── App.css                           # Global app styles
├── pages/
│   ├── AnimeWebsite.jsx              # User-facing website component
│   └── AdminPanel.jsx                # Admin panel component
└── styles/
    ├── AnimeWebsite.css              # Website styling
    └── AdminPanel.css                # Admin panel styling
```

## 🚀 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Setup Steps

1. **Create React App**
```bash
npx create-react-app anime-hub
cd anime-hub
```

2. **Install Dependencies**
```bash
npm install lucide-react
```

3. **Copy Files**
- Copy all files from `src/` folder into your project's `src/` directory
- Maintain the folder structure (pages/, styles/)

4. **Update index.js**
```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

5. **Start Development Server**
```bash
npm start
```

Visit `http://localhost:3000` to see the application.

## 📖 Usage

### Home Page Navigation
- Click **"Admin Panel"** button in navbar or menu to access admin features
- Use **search bar** to find specific anime
- Click on anime cards to view details (expandable)
- Browse different genre categories in the right sidebar
- View trending anime in the "Top Airing" section

### Admin Panel Features

#### Adding New Anime
1. Click **"Add New Anime"** tab in Admin Panel
2. Fill in basic information:
   - **Anime Title** (required)
   - **Rating** (0-10)
   - **Genre** (e.g., Action, Adventure)
   - **Release Date**
   - **Description** (required)
3. Upload anime cover image by:
   - Dragging and dropping in upload area
   - Or clicking to browse files
4. Add episodes:
   - Enter episode number and title
   - Specify duration
   - Upload episode video file
   - Click "Add Episode"
5. Click **"Add Anime"** to save

#### Managing Anime List
1. Click **"Manage Anime"** tab to view all anime
2. Actions available:
   - **Edit** button (pencil icon) - Modify anime details
   - **Delete** button (trash icon) - Remove anime from database
3. View anime information including:
   - Thumbnail image
   - Title and description preview
   - Genre and episode count
   - Rating

#### Going Back to Home
- Click **"Back to Home"** button in navbar to return to user website

## 🔌 API Integration

### Jikan API (Free MyAnimeList API)

The application uses the free **Jikan API** to fetch real anime data:

**Endpoint**: `https://api.jikan.moe/v4/anime`

**Features**:
- No authentication required
- Fetch top-rated anime
- Get anime details (title, synopsis, rating, episodes)
- Retrieve anime images
- No rate limiting for reasonable usage

**Fallback Data**:
If API fails, the application uses default anime data:
- Jujutsu Kaisen
- Attack on Titan
- Demon Slayer

**Data Fetching Flow**:
```
App Component
    ↓
useEffect Hook
    ↓
fetchAnimeData()
    ↓
Jikan API Request
    ↓
Parse Response
    ↓
Update animeList State
    ↓
Pass to AnimeWebsite Component
```

## 🛠️ Admin Panel Features

### Add Anime Form
- **Multi-step form** with organized sections
- **Input validation** for required fields
- **Image preview** before upload
- **Episode management** with add/remove functionality
- **Success notifications** on completion

### Anime Management Table
- **Sortable data** with anime information
- **Action buttons** for edit/delete
- **Thumbnail previews** in the table
- **Responsive design** for all screen sizes

### Data Storage
Currently uses React component state. To persist data:

**Option 1: LocalStorage** (Client-side)
```javascript
// Save to localStorage
localStorage.setItem('animeList', JSON.stringify(animeList));

// Load from localStorage
const saved = localStorage.getItem('animeList');
```

**Option 2: Backend Database** (Recommended)
```javascript
// Example with REST API
const response = await fetch('/api/anime', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(newAnime)
});
```

## 🎨 Component Overview

### App.jsx
- Main routing component
- Manages page navigation (home/admin)
- Handles anime data state
- Provides CRUD operations (Create, Read, Update, Delete)

### AnimeWebsite.jsx
- User-facing website
- Displays anime from API/state
- Search functionality
- Comment section
- Genre browsing
- Responsive layout

### AdminPanel.jsx
- Admin dashboard
- Add anime form
- Episode upload management
- Anime list with edit/delete
- Success notifications

## 🎨 Styling

### CSS Organization
- **Separate CSS files** for each component
- **CSS Variables** for consistent theming
- **Gradient backgrounds** for modern look
- **Smooth animations** throughout
- **Mobile-first responsive design**

### Color Scheme
```css
Primary: #667eea (Purple)
Secondary: #764ba2 (Dark Purple)
Accent: #f093fb (Pink)
Accent Pink: #f5576c
Accent Cyan: #4facfe
Background Dark: #0f0f23
Background Card: #1a1a2e
```

### Animations
- **Fade In**: Smooth content appearance
- **Slide Up/Down/Right**: Element transitions
- **Scale**: Hover effects
- **Glow**: Shadow animations
- **Shine**: Text gradient animation
- **Sparkle**: Star icons animation

## 📱 Responsive Design

### Breakpoints
- **Desktop**: 1200px and above (full 3-column layout)
- **Tablet**: 768px - 1199px (adjusted grid)
- **Mobile**: Below 768px (single column)

### Features
- **Mobile Navigation**: Menu hidden on mobile
- **Responsive Grid**: Auto-adjusting columns
- **Touch-friendly Buttons**: Larger tap targets
- **Optimized Images**: Proper sizing on all screens

## 🌐 Browser Support

- **Chrome**: Latest 2 versions ✓
- **Firefox**: Latest 2 versions ✓
- **Safari**: Latest 2 versions ✓
- **Edge**: Latest 2 versions ✓
- **Mobile Browsers**: iOS Safari, Chrome Mobile ✓

## 🔄 Data Flow

```
App.jsx
  ├── Fetches from Jikan API
  ├── Manages animeList state
  └── Provides CRUD functions
      ├── animeList (Read)
      ├── addAnime (Create)
      ├── deleteAnime (Delete)
      └── updateAnime (Update)

AnimeWebsite.jsx (User View)
  ├── Receives animeList via props
  ├── Displays anime data
  └── Handles user interactions

AdminPanel.jsx (Admin View)
  ├── Receives animeList via props
  ├── Handles anime management
  └── Calls CRUD functions via props
```

## 🚀 Advanced Features to Add

### Potential Enhancements
1. **Database Integration**
   - MongoDB for data persistence
   - User authentication
   - Watch history tracking

2. **Advanced Search**
   - Filter by rating
   - Sort options
   - Advanced filters

3. **User Features**
   - User accounts and profiles
   - Watchlist functionality
   - User ratings and reviews
   - Watch history

4. **Video Streaming**
   - HLS video player integration
   - Quality selection
   - Subtitles support

5. **Performance**
   - Image optimization
   - Lazy loading
   - Code splitting
   - Caching strategies

## 💡 Tips & Tricks

### Performance Optimization
```javascript
// Use React.memo for expensive components
const AnimeCard = React.memo(({ anime }) => {
  // Component code
});

// Use useCallback for functions
const handleDelete = useCallback((id) => {
  // Delete logic
}, []);
```

### Extending Admin Features
```javascript
// Add edit functionality
const handleEditAnime = (animeId, updatedData) => {
  onUpdateAnime(animeId, updatedData);
};
```

### Adding More API Endpoints
```javascript
// Fetch related anime
const fetchRelatedAnime = async (animeId) => {
  const response = await fetch(
    `https://api.jikan.moe/v4/anime/${animeId}/relations`
  );
  return response.json();
};
```

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report issues
- Suggest improvements
- Submit pull requests
- Improve documentation

## 📞 Support

For questions or issues:
1. Check the documentation
2. Review component code comments
3. Check Jikan API documentation: https://jikan.moe/

---

**Happy Streaming! 🎬✨**