## 📸 Screenshots

![alt text](<Screenshot 2026-02-24 132212.png>) 
![alt text](<Screenshot 2026-02-24 132223.png>)
![alt text](<Screenshot 2026-02-24 132250.png>)
![alt text](<Screenshot 2026-02-24 132303.png>)


# 🎬 MovieBox

A modern movie discovery application built with Next.js that lets users explore and search for movies from The Movie Database (TMDB) API.

## 🌟 Features

- **Movie Discovery**: Browse and discover the most popular movies
- **Smart Search**: Real-time movie search with debounced input (500ms) for optimal performance
- **Rich Movie Cards**: 
  - Movie posters with smooth hover animations
  - Star ratings and vote averages
  - Movie overviews displayed on hover
  - Release year information
- **Responsive Grid Layout**: Beautiful 5-column grid layout with responsive design
- **Hero Section**: Eye-catching hero banner with featured movies and search functionality
- **Type-Safe**: Built with TypeScript for better code reliability

## 🚀 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) 16.1.6
- **Language**: TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) 4
- **UI Components**: [Lucide React](https://lucide.dev/) icons
- **React**: 19.2.3
- **API**: [The Movie Database (TMDB) API](https://www.themoviedb.org/settings/api)

## 📁 Project Structure

```
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout wrapper
│   └── page.tsx             # Home page with movie grid and search
├── components/
│   └── HeroSection.tsx      # Hero banner with search bar and featured movies
├── types/
│   └── movie.d.ts           # TypeScript types for movie data
├── public/
│   └── movie-img/           # Local fallback movie images
├── constants.ts             # API configuration and constants
├── tailwind.config.ts       # Tailwind CSS configuration
└── tsconfig.json            # TypeScript configuration
```

## 🎯 Key Components

### **HeroSection** (`components/HeroSection.tsx`)
The hero banner component that features:
- Search input field with debounced functionality
- Featured movies carousel (5 movies as background)
- Gradient overlays for better text readability
- MovieBox branding and tagline

**Props:**
- `movies`: Array of featured movies
- `searchTerm`: Current search query
- `setSearchTerm`: Function to update search query

### **Home Page** (`app/page.tsx`)
Main page featuring:
- Movie fetching from TMDB API
- Real-time search filtering
- Movie grid display with ratings and details
- Hover effects showing movie overviews
- Fallback images for missing posters

## 🔧 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm, yarn, pnpm, or bun
- TMDB API key

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd movie-app
```

2. Install dependencies
```bash
pnpm install
# or npm install / yarn install / bun install
```

3. Set up environment variables
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_TMDP_API_KEY=your_tmdb_api_key_here
```

4. Run the development server
```bash
pnpm dev
# or npm run dev / yarn dev / bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📦 Available Scripts

```bash
pnpm dev       # Start development server
pnpm build     # Build for production
pnpm start     # Start production server
pnpm lint      # Run ESLint
```

## 🎨 Styling

The app uses custom Tailwind CSS color palette:
- **alabaster**: Light text color
- **santas-gray**: Secondary text color
- **saffron**: Star rating color
- **woodsmoke**: Dark background color

Custom gradients are used for layered overlays to ensure text readability over images.

## 📊 API Integration

### Endpoints Used
- **Search**: `/search/movie?query={query}` - Search for movies by title
- **Discover**: `/discover/movie` - Get popular movies

### Authentication
Uses Bearer token authentication with TMDB API key from environment variable `NEXT_PUBLIC_TMDP_API_KEY`

## 📝 Data Structure

Movie object structure (`types/movie.d.ts`):
```typescript
interface IMovie {
  title: string;           // Movie title
  poster_path: string;     // Path to movie poster image
  id: number;             // Unique movie identifier
  vote_average: number;   // Rating (0-10 scale)
  overview: string;       // Movie description
  release_date: string;   // Release date (YYYY-MM-DD format)
}
```

## ⚡ Performance Optimizations

- **Debounced Search**: 500ms delay prevents excessive API calls while typing
- **Image Optimization**: Next.js Image component for automatic optimization
- **Code Splitting**: Next.js automatically splits code by routes
- **CSS-in-JS**: Tailwind CSS provides optimized production builds

## 🎯 Features In Action

1. **Home Load**: Displays popular movies by default
2. **Search**: Type in search bar → 500ms debounce → Fetch results → Update grid
3. **Movie Cards**: Hover over cards to reveal overview and see smooth animations
4. **Ratings**: Star icons with vote averages prominently displayed

