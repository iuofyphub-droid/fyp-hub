# IUO FYP Hub Frontend

Modern React frontend for the Final Year Project Repository System.

## Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Start development server:**
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## Build for Production

```bash
npm run build
```

## Features

- **Student Dashboard** - View project status and statistics
- **Project Upload** - Submit projects with metadata
- **Project Management** - Edit, delete, and track submissions
- **Admin Panel** - Manage projects, users, faculties, and departments
- **Public Search** - Browse and download approved projects
- **Responsive Design** - Works on mobile, tablet, and desktop
- **Modern UI** - Tailwind CSS with smooth animations

## Environment Variables

The frontend uses `VITE_API_URL` for the backend API:

```env
VITE_API_URL=http://localhost:5000/api
```

## Project Structure

```
src/
├── pages/          # Route pages
│   ├── student/    # Student pages
│   └── admin/      # Admin pages
├── components/     # Reusable components
├── services/       # API service definitions
├── store/          # Zustand state management
├── utils/          # Utility functions
└── App.jsx         # Main app component
```

## Technologies

- **React 18** - UI library
- **React Router** - Client-side routing
- **Zustand** - State management
- **Tailwind CSS** - Styling
- **Vite** - Build tool
