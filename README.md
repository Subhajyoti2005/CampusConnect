# CampusConnect – Campus Event Management System

## 1. Project Overview

CampusConnect is a web-based Campus Event Management System developed using React.js. It helps college students discover upcoming campus events, register for events, and manage their registrations.

Administrators can create, update, and delete events through an admin dashboard.

The main objective of this project is to make campus event management easier, faster, and more organized.

## 2. Technologies Used

- React.js
- JavaScript (ES6)
- HTML5
- CSS3
- React Router DOM
- React Hooks
- Local Storage
- Vite

## 3. Project Modules

1. Home Page
2. Student Dashboard
3. All Events
4. Event Details
5. Student Registration
6. My Registrations
7. Admin Dashboard
8. Add, Edit and Delete Events

## 4. Features

- Students can view all upcoming campus events.
- Students can search and filter events by category.
- Students can view detailed event information.
- Students can register for events.
- Students can view and cancel their registrations.
- Administrators can add new events.
- Administrators can edit existing events.
- Administrators can delete events.
- Event and registration information is stored using Local Storage.
- Responsive user interface for desktop and mobile devices.

## 5. Lazy Loading Implementation

Lazy Loading is implemented using React.lazy() and Suspense.

React.lazy() dynamically imports page components only when they are required. Suspense displays a loading indicator while the component is being loaded.

Example:

```jsx
import React, { Suspense, lazy } from 'react';

const Home = lazy(() => import('./pages/Home'));
const Events = lazy(() => import('./pages/Events'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Admin = lazy(() => import('./pages/Admin'));

<Suspense fallback={<div>Loading workspace...</div>}>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/events" element={<Events />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/admin" element={<Admin />} />
  </Routes>
</Suspense>
```

**Benefits of Lazy Loading:**

- Reduces the initial JavaScript bundle size.
- Loads components dynamically.
- Improves initial application loading performance.
- Helps make the application more efficient.

## 6. Data Storage

Local Storage is used to store:
- Event information
- Student information
- Student registration details

The information remains available in the same browser after refreshing the page.

## 7. Installation and Setup

Follow these steps to run the project locally.

**Step 1:** Clone the repository.

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**Step 2:** Open the project folder.

```bash
cd campus-event-management
```

**Step 3:** Install dependencies.

```bash
npm install
```

**Step 4:** Start the development server.

```bash
npm run dev
```

**Step 5:** Open the local URL displayed in the terminal.

## 8. Production Build

To create a production build, run:

```bash
npm run build
```

## 9. Deployment

The application can be deployed using Vercel.

1. Upload the project to GitHub.
2. Import the GitHub repository into Vercel.
3. Select Vite as the framework.
4. Set the build command to `npm run build`.
5. Set the output directory to `dist`.
6. Click Deploy.

## 10. Conclusion

CampusConnect provides an organized platform for managing college events and student registrations. It uses React components, React Hooks, React Router, Lazy Loading, and Local Storage to provide a responsive and user-friendly application.

## 11. Project Information

**Project Name:** CampusConnect – Campus Event Management System

**University:** Techno India University

**Department:** Department of Computer Application

**Subject:** Frontend Development Lab (React JS)

**Assignment:** Laboratory Assignment-9

**Developed Using:** React.js and JavaScript ES6
