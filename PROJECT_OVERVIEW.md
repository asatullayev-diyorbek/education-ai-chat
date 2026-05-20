# EduAI - AI Education Platform

A modern, futuristic AI-powered educational platform built with React, TypeScript, Vite, and Tailwind CSS.

## Features

### 🎨 Design
- Dark modern UI with glassmorphism effects
- Neon purple and cyan glow effects
- Smooth animations using Framer Motion
- Fully responsive design (mobile, tablet, desktop)
- Clean spacing and rounded 2xl cards
- Dashboard-style interface

### 📱 Pages

1. **Home Page** (`/`)
   - Hero section with AI robot illustration
   - 8 subject cards (Mathematics, Physics, Chemistry, Informatics, English, Biology, Geography, History)
   - Feature cards showcasing platform capabilities
   - Sidebar navigation
   - Top navbar with search and user profile

2. **Chat Page** (`/chat/:subject?`)
   - AI-powered chat interface
   - Subject-specific conversations
   - Real-time typing animation
   - Chat history saved to localStorage
   - Message bubbles with glassmorphism
   - Right panel with topic info and resources

3. **Dashboard Page** (`/dashboard`)
   - Learning statistics and progress tracking
   - Subject progress cards
   - Recent activity feed
   - Daily goals tracker

4. **Additional Pages**
   - Favorites (`/favorites`)
   - History (`/history`)
   - Statistics (`/stats`)
   - Settings (`/settings`)
   - 404 Not Found

### 🛠️ Technical Stack

- **Framework**: React 18.3.1
- **Build Tool**: Vite 6.3.5
- **Styling**: Tailwind CSS 4.1.12
- **Routing**: React Router 7.13.0
- **Animations**: Motion (Framer Motion) 12.23.24
- **Icons**: Lucide React 0.487.0
- **UI Components**: Radix UI primitives
- **Language**: TypeScript

### 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── ui/               # Radix UI components
│   │   ├── Sidebar.tsx       # Left navigation sidebar
│   │   ├── Navbar.tsx        # Top navigation bar
│   │   ├── MobileMenu.tsx    # Mobile hamburger menu
│   │   ├── SubjectCard.tsx   # Subject display card
│   │   ├── FeatureCard.tsx   # Feature display card
│   │   └── LoadingSpinner.tsx
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── ChatPage.tsx
│   │   ├── DashboardPage.tsx
│   │   ├── FavoritesPage.tsx
│   │   ├── HistoryPage.tsx
│   │   ├── StatisticsPage.tsx
│   │   ├── SettingsPage.tsx
│   │   └── NotFoundPage.tsx
│   ├── layouts/
│   │   └── RootLayout.tsx    # Main layout wrapper
│   ├── data/
│   │   └── subjects.ts       # Subject and feature data
│   ├── hooks/
│   │   └── useChatHistory.ts # LocalStorage chat management
│   ├── utils/
│   │   └── localStorage.ts   # LocalStorage helpers
│   ├── routes.tsx            # React Router configuration
│   └── App.tsx               # App entry point
└── styles/
    ├── theme.css             # Custom theme and utilities
    ├── tailwind.css
    ├── globals.css
    ├── index.css
    └── fonts.css
```

### 🎯 Key Features

- **LocalStorage Integration**: Chat history and user preferences are saved locally
- **Subject-Based Learning**: 8 different subjects with unique color schemes
- **AI Chat Interface**: Real-time AI responses with typing indicators
- **Progress Tracking**: Visual progress bars and statistics
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Smooth Animations**: Motion/Framer Motion for delightful interactions
- **Glassmorphism**: Modern glass-like UI elements with backdrop blur
- **Neon Effects**: Purple and cyan gradient glows throughout

### 🚀 Getting Started

The Vite dev server is already running. The app is accessible through the preview surface.

### 🎨 Color Palette

- **Primary Purple**: `from-purple-500 to-purple-600`
- **Primary Cyan**: `from-cyan-500 to-cyan-600`
- **Background**: `from-slate-950 via-purple-950 to-slate-950`
- **Glass Effect**: `bg-white/5 backdrop-blur-xl`
- **Borders**: `border-purple-500/20`

### 📝 Subjects Available

1. **Matematika** - Algebra, geometriya va sonlar dunyosi
2. **Fizika** - Tabiat qonunlari va koinot sirlari
3. **Kimyo** - Moddalar va ularning o'zgarishlari
4. **Informatika** - Dasturlash va raqamli texnologiyalar
5. **Ingliz tili** - Xalqaro muloqot tili
6. **Biologiya** - Tirik organizmlar va hayot
7. **Geografiya** - Yer sharining iqlimi va xaritasi
8. **Tarix** - O'tmish voqealari va sivilizatsiyalar

### 🔮 Future Enhancements

- Integration with real AI APIs (OpenAI, Anthropic)
- User authentication and profiles
- Quiz system implementation
- Advanced progress analytics
- Voice input support
- Multi-language support
- Dark/Light theme toggle functionality
- Real-time collaboration features
