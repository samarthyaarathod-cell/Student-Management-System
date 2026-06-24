# UniTrack — School Student Management System

A clean, fully-featured student management system built with **React + Vite**.

## Features

- **Login** — role-based sign-in for Teachers and Principals (demo accounts, no backend required)
- **Role-based access** — Principals see every class; Teachers only see/manage their own assigned class & section
- **Dashboard** — stats overview, class breakdown, percentage distribution, recently added students, top students preview
- **All Students** — searchable, filterable table of all students
- **Class Selection** — filter by Class (6–10) and Section (A/B/C) on Students and Top Students pages
- **Top Students** — leaderboard ranked by percentage, with medal styling for the top 3, filterable by class/section and top-N count
- **Add Student** — form with validation (name, email, class, section, roll no., subject, percentage, status, phone, DOB)
- **Edit Student** — prefilled modal to update any student's details
- **Delete Student** — confirmation dialog before removing a record
- **Search & Filter** — live search by name / email / subject
- **Export CSV** — download all visible student data as a `.csv` file

## Demo Login Accounts

| Role      | Username   | Password   | Scope                  |
|-----------|------------|------------|-------------------------|
| Principal | principal  | admin123   | All classes             |
| Teacher   | teacher1   | teach123   | Class 8 - Section A     |
| Teacher   | teacher2   | teach123   | Class 9 - Section B     |

These are defined in `src/data.js` under `USERS` — edit that list to add/change accounts.

## Tech Stack

- React 18
- Vite 5
- Plain CSS (CSS variables, dark-mode ready)
- Tabler Icons (CDN webfont)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
├── App.jsx                # Root component, auth + state management
├── main.jsx                # React entry point
├── index.css                # Global styles + CSS variables
├── data.js                # Sample data, constants, helpers, demo users
└── components/
    ├── Login.jsx          # Teacher / Principal login screen
    ├── Sidebar.jsx        # Navigation sidebar + logged-in user info
    ├── ClassSelector.jsx  # Class/section filter control
    ├── Dashboard.jsx      # Dashboard page
    ├── Students.jsx       # Students list page
    ├── TopStudents.jsx    # Top students leaderboard page
    ├── StudentModal.jsx   # Add / Edit student form modal
    ├── ConfirmDelete.jsx  # Delete confirmation modal
    └── Toast.jsx          # Toast notification
```
