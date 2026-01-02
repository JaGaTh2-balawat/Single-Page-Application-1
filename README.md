Movie Explorer SPA - Simple README
🌟 What is this Project?
Movie Explorer is a simple and fun Single Page Application (SPA) built with React.
It lets you browse movies, search for them, filter by categories or genres, and view detailed information about any movie.
All movie data comes from the free TMDB (The Movie Database) API.
It's fast, looks good on mobile and desktop, and works like a real movie browsing app.
🛠️ Technologies Used

React – To build reusable components and manage the app
Vite – Super fast development and build tool
React Router – For smooth navigation between pages without reloading
Axios – To fetch movie data from the TMDB API
CSS – For styling and responsive design

📁 Project Structure (Main Folders)
textsrc/
├── assets/          → Images
├── components/      → Reusable parts (Navbar, Card, Button, Loader, etc.)
├── pages/           → Main pages (Home, MovieList, MovieDetail)
├── services/        → API calls (api.js)
├── App.jsx          → Main layout and routes
└── main.jsx         → App entry point
🌐 Main Pages & Routes

Home Page (/)
Welcome page with a nice hero section and buttons to explore movies.
Movies List Page (/movies)
Shows movies in a grid. You can:
Switch between Popular, Top Rated, Now Playing, Upcoming
Filter by genre
Search by movie name
Go to next/previous pages

Movie Detail Page (/movie/123)
Shows full details of one movie:
Poster & backdrop image
Title, overview, rating, budget, revenue
Cast members
Genre tags
Similar movies
Link to official website


✨ Key Features

✅ Search movies instantly
✅ Filter by category and genre
✅ Pagination (next/previous buttons)
✅ Loading spinner while data loads
✅ Friendly error messages with retry option
✅ Responsive design – works great on phone, tablet, and desktop
✅ Smooth animations and hover effects
✅ Click any movie card to see details
✅ Back button and active navigation menu

🚀 How to Run the Project
Requirements

Node.js (version 16 or higher)

Steps

Clone or download the project
Open terminal in the project folder and run:Bashnpm install
Start the development server:Bashnpm run dev
Open your browser and go to http://localhost:3000

Build for Production
Bashnpm run build
npm run preview
🔑 TMDB API
The app uses a public demo API key (already included).
It fetches real movie data like posters, ratings, cast, etc.
🎨 Extra Nice Touches

Beautiful card design with hover effects
Rating colors (green = good, yellow = okay, red = low)
Loading animations
Empty state messages ("No movies found")
Fallback images if poster is missing

🚀 Deployment (Easy Options)

Vercel (recommended) – Connect GitHub repo and it auto-deploys
Netlify – Also very easy with GitHub
GitHub Pages – Free hosting

🔮 Possible Future Features
Dark/Light mode toggle
Save favorite movies
Watch trailers
More filters (year, language, etc.)
Infinite scrolling
I faced several challenges during development:

Challenge 1: Managing multiple filters
When a user searches, then applies a genre filter, then clicks a category - what should happen? I solved this by implementing a priority system: search takes priority, and when you select a new filter, it resets the others and goes back to page 1.

Challenge 2: Image loading issues
Some movies don't have posters. I added an onError handler on all images that replaces broken images with a placeholder, so the UI never breaks.

Challenge 3: Dynamic routing
Passing movie IDs through URLs and fetching the correct data. I used React Router's useParams hook to extract the ID from the URL, then made an API call with that ID in useEffect.

Challenge 4: State synchronization
Keeping loading, error, and data states in sync. I used a pattern where I set loading to true before the API call, then in the finally block, set it to false regardless of success or failure. This ensures the loader always disappears.

Challenge 5: Responsive grid layouts
Making cards look good from 1 column to 5 columns. I used CSS Grid's auto-fill and minmax features which automatically adjust the number of columns based on available space, maintaining a minimum card width of 150-250px.

👤 Author
B. Jagath Singh
