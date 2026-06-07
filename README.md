
---

## FRONTEND README.md

Create this file at `luxestay/frontend/README.md`:

```markdown
# LuxeStay Frontend Foundation

## Project Description

This is the frontend foundation for LuxeStay Hotel Management System. Built with React 19, Vite 7, Tailwind CSS 4.2.1, and Redux Toolkit. Currently, it only contains a test component to verify backend connectivity. No pages, layouts, headers, or footers have been built yet.

###  Child Explanation (Age 5-12)

"Think of this frontend as the dining room of a fancy hotel. Guests (users) sit here and look at menus (pages). Right now, the dining room is very simple - just a single table with a button that calls the kitchen (backend) to make sure they're open.

The frontend has:
- A head waiter (React) who organizes everything on screen
- A menu board (Redux) that remembers information
- A messenger (Axios) who runs to the kitchen with orders
- A stylist (Tailwind CSS) who makes everything look fancy with gold and brown colors

For now, the only thing you can do is press the 'Test Backend Connection' button. When you press it, the messenger runs to the kitchen and yells 'ARE YOU THERE?' and the kitchen yells back 'YES I AM!' You'll see this conversation in the browser console."

### Technical Explanation (Junior Dev)

"This is a production-ready React foundation with:
- **Vite 7** for fast builds and hot module replacement
- **Tailwind CSS 4.2.1** with custom luxury theme colors
- **Redux Toolkit 2.5.0** for state management (one apiSlice for testing)
- **Axios** with interceptors for request/response logging and error handling
- **React Hot Toast** for user-friendly notifications

The foundation intentionally excludes React Router, page components, layouts, and authentication. This establishes a stable base for incremental feature building."

---

##  Quick Start

### Prerequisites

| Requirement | Version | Check Command |
|-------------|---------|---------------|
| Node.js | 22 LTS+ | `node --version` |
| npm | 10.x+ | `npm --version` |
| Backend | Running on port 5000 | `curl http://localhost:5000/api/health` |

### Installation Steps

```bash
# 1. Navigate to frontend folder
cd frontend

# 2. Install dependencies
npm install

# 3. Copy environment template
cp .env.example .env

# 4. (Optional) Edit .env if backend URL is different
#    Default: VITE_API_URL=http://localhost:5000

# 5. Start development server
npm run dev

## Environment Variables
Variable	     Example	               Purpose
VITE_API_URL	http://localhost:5000	Backend API URL (no trailing slash)

Important: Variables must start with VITE_ to be exposed to the client. After changing .env, restart the dev server.

## Available Scripts

Command	Description
npm run dev	Start Vite dev server (port 5173)
npm run build	Build for production (output to dist/)
npm run preview	Preview production build locally

## Testing Backend Connection

Step-by-Step Test
Ensure backend is running (see backend README)

Start frontend: npm run dev

Open browser: http://localhost:5173

Open DevTools: Press F12 → Console tab

Click the brown "Test Backend Connection" button

Expected Results
On Screen:

Button shows spinner and "Testing..."

Status changes from "Not tested" → "Testing connection..." → "Connected! ✅"

Green success message appears

Toast notification pops up

### In Console (F12 → Console):

 Test button clicked - calling backend...
 [GET] /api/test
 [200] /api/test
 Backend response: {success: true, message: "API connection successful"}

 ### In Network Tab (F12 → Network):

Request URL: http://localhost:5000/api/test

Status: 200 OK

Response preview shows JSON with success: true

Testing Error Scenarios
Backend Off:

Stop backend server (Ctrl+C in backend terminal)

Click test button

Expected: Status "Connection failed ❌", red error message, toast notification

Wrong API URL:

Change .env VITE_API_URL=http://localhost:9999

Restart dev server

Click test button

Expected: Network error, cannot connect

# Folder Structure Explained

frontend/
├── src/
│   ├── store/
│   │   ├── store.js              # Redux store configuration
│   │   └── apiSlice.js           # API test slice with async thunk
│   ├── utils/
│   │   └── axiosConfig.js        # Axios instance with interceptors
│   ├── App.jsx                   # Root component (test UI only)
│   ├── main.jsx                  # Entry point with Redux Provider
│   └── index.css                 # Tailwind CSS 4 + custom theme
├── .env                          # Environment variables (VITE_API_URL)
├── .env.example                  # Template for other developers
├── .gitignore                    # Standard Vite ignores
├── index.html                    # HTML entry point
├── vite.config.js                # Vite + Tailwind CSS plugin
├── package.json                  # Dependencies and scripts
└── README.md                     # This file!

Key Files Explained

File	                Purpose	                             Why It Exists
store/apiSlice.js	   Redux slice for API testing	Demonstrates async thunk pattern; will be expanded for bookings
utils/axiosConfig.js	Configured Axios instance	Centralizes API URL, timeout, interceptors, error handling
App.jsx             	Test component	           Only exists for foundation verification; will be replaced by Router
index.css	            Tailwind + theme	        Luxury color palette (gold, brown shades), touch-friendly sizing



## Tailwind CSS 4.2.1 Features Used

Custom Colors
Class	Color	Usage
bg-luxury-500	Primary accent (#c47a4d)	Main buttons
text-luxury-700	Dark brown (#8a4722)	Headings
bg-gold-500	Gold (#d4af37)	Logo circle

Responsive Design (Mobile-First)
Breakpoint	Class Prefix	Min Width
Mobile (default)	(none)	0px
Tablet	md:	768px
Desktop	lg:	1024px

Example from App.jsx:
<h1 className="text-4xl md:text-5xl ...">
  {/* 4xl on mobile, 5xl on tablet+ */}
</h1>

Touch-Friendly Sizing
All interactive elements have min-h-[44px] (Apple's recommended minimum tap target size):

button, a, [role="button"] {
  min-height: 44px;
  min-width: 44px;
}

## Troubleshooting

"Module not found: Can't resolve 'react'"

Solution: Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

### "Tailwind CSS classes not working"

Solutions:

Verify Tailwind version: npm list tailwindcss

Check vite.config.js has tailwindcss() plugin

Check index.css has @import 'tailwindcss';

Restart dev server

### "API calls failing with CORS error"

Solutions:

Verify backend is running on port 5000

Check backend .env has FRONTEND_URL=http://localhost:5173

Restart backend after changing CORS settings

### "Redux state not updating"

Solutions:

Install Redux DevTools browser extension

Check that Provider wraps App in main.jsx

Verify useSelector and useDispatch are used correctly

### "Console shows 'Backend response' but UI doesn't update"

Solutions:

Check Redux DevTools → State → api.connection

Verify apiSlice.js reducer is handling fulfilled state

Check that store.js includes apiReducer

### Responsive Testing

Test Mobile (375px - iPhone SE)
Open DevTools (F12)

Click "Toggle Device Toolbar" (Ctrl+Shift+M)

Select "iPhone SE" from device dropdown

Verify:

No horizontal scroll

Button is at least 44px tall

Font size ≥16px

All content visible without zooming

Test Tablet (768px - iPad)
Select "iPad" from device dropdown

Verify layout adjusts (heading size increases)

Test Desktop (1024px+)
Exit device toolbar

Verify content is centered, not stretched


---

##  GIT REPOSITORY SETUP (Two Separate Repos)

### Create Backend Repository

```bash
# Navigate to backend folder
cd luxestay/backend

# Initialize Git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Foundation phase: Backend with health check, MongoDB, separate README"

# Add your remote repository (CREATE ON GITHUB FIRST!)
git remote add origin https://github.com/YOUR_USERNAME/luxestay-backend.git

# Push to GitHub
git branch -M main
git push -u origin main

### Deployment (Vercel)

Step-by-Step Deployment
Push code to GitHub repository

Log into Vercel.com

Click "Add New" → "Project"

Import your GitHub repository

Configure:

Framework Preset: Vite

Build Command: npm run build

Output Directory: dist

Add Environment Variable:

Name: VITE_API_URL

Value: Your deployed backend URL (e.g., https://luxestay-backend.onrender.com)

Click "Deploy"

Important: After deployment, update your backend's CORS settings to allow your Vercel URL!

 Create GitHub Repositories (Before Running Above Commands)
Go to https://github.com/new

Create two separate repositories:

Repository name: luxestay-backend

Repository name: luxestay-frontend

Do NOT initialize with README (we have our own)

Copy the remote URL for each


### Manual Testing Checklist

Test	Pass/Fail
Frontend loads at http://localhost:5173	☐
Heading "LuxeStay" appears in fancy font	☐
Button shows "Test Backend Connection"	☐
Click button with backend ON → success toast + green status	☐
Console shows successful response	☐
Click button with backend OFF → error toast + red status	☐
Mobile view (375px) - no horizontal scroll	☐
Tap button on mobile - it responds	☐
Redux DevTools shows state.api updates	☐

Deploy Frontend to Vercel
Push code to GitHub (see above)

Deploy on Vercel:

Go to https://vercel.com

Click "Add New" → "Project"

Import luxestay-frontend repo

Framework Preset: Vite

Build Command: npm run build

Output Directory: dist

Add environment variable:

text
VITE_API_URL=https://luxestay-backend.onrender.com
Click "Deploy"

Update backend CORS:

In Render dashboard, edit environment variables

Update FRONTEND_URL to your Vercel URL

Redeploy backend


