# Project Management Feature - Setup Guide

## Overview
This feature allows you to dynamically manage your portfolio projects from the admin dashboard with full CRUD operations. Projects are stored in MongoDB and displayed on the public frontend with horizontal scrolling.

## Features

### Backend (MongoDB + Express)
- RESTful API endpoints for project management
- Full CRUD operations (Create, Read, Update, Delete)
- JWT-based authentication for protected routes
- MongoDB data persistence

### Frontend
- Dynamic project fetching from backend
- Horizontal scrolling carousel with navigation buttons
- Real-time updates when projects are modified
- Loading states and error handling
- Responsive design

### Admin Dashboard
- User-friendly interface for managing projects
- Add new projects with a form dialog
- Edit existing projects
- Delete projects with confirmation
- Featured project toggle
- Custom display order
- Tag management

## Setup Instructions

### 1. Start MongoDB
Make sure MongoDB is running locally:
```bash
mongod
```

### 2. Start Backend Server
```bash
cd backend
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Seed Initial Projects (Optional)
To add some sample projects to your database:
```bash
cd backend
node src/seedProjects.js
```

### 4. Start Frontend Server
```bash
cd ..
npm run dev
```

The frontend will run on `http://localhost:8080`

## How to Use

### Admin Dashboard - Manage Projects

1. Navigate to: `http://localhost:8080/v1/ankitverma969/adminLogin`

2. Login with credentials:
   - Email: `hpvankitverma1@gmail.com`
   - Password: `AnkitS@3053`

3. In the admin dashboard, scroll down to the "Project Management" section

4. **Add a New Project:**
   - Click "Add Project" button
   - Fill in all required fields:
     - Project Title
     - Date (e.g., "Jan 2024 - Present")
     - Description
     - Tags (comma-separated, e.g., "React.js, Node.js, MongoDB")
     - GitHub URL
     - Live Demo URL
     - Featured toggle (shows a featured badge)
     - Display Order (lower numbers appear first)
   - Click "Create Project"

5. **Edit a Project:**
   - Click the Edit button (pencil icon) on any project card
   - Modify the fields as needed
   - Click "Update Project"

6. **Delete a Project:**
   - Click the Delete button (trash icon) on any project card
   - Confirm the deletion

### Public Frontend - View Projects

1. Navigate to the homepage: `http://localhost:8080`

2. Scroll to the "Projects" section

3. Projects are displayed in a horizontal scrolling carousel:
   - Use the left/right arrow buttons to navigate
   - Scroll horizontally with mouse/trackpad
   - Each project card shows:
     - Title
     - Date
     - Description
     - Tags (if any)
     - Featured badge (if marked as featured)
     - GitHub and Live Demo links

## API Endpoints

### Public Endpoints
- `GET /v1/ankitverma969/projects` - Get all projects

### Protected Endpoints (Require Authentication)
- `POST /v1/ankitverma969/projects` - Create a new project
- `PUT /v1/ankitverma969/projects/:id` - Update a project
- `DELETE /v1/ankitverma969/projects/:id` - Delete a project

## Database Schema

```javascript
{
  title: String (required),
  date: String (required),
  description: String (required),
  tags: Array of Strings,
  githubUrl: String (required),
  liveDemoUrl: String (required),
  featured: Boolean (default: false),
  order: Number (default: 0),
  createdAt: Date,
  updatedAt: Date
}
```

## Features in Detail

### Horizontal Scrolling
- Projects are displayed in a horizontal carousel
- Navigation buttons appear when there's content to scroll
- Smooth scrolling animation
- Hidden scrollbar for clean UI
- Fixed card width (400px) for consistent display

### Featured Projects
- Mark important projects with a "Featured" badge
- Toggle in the admin dashboard
- Displayed prominently on project cards

### Display Order
- Control the order of projects
- Lower numbers appear first
- Use negative numbers to prioritize specific projects

### Tags
- Add multiple tags to categorize projects
- Displayed as colored badges
- Comma-separated input in admin form

### Real-time Updates
- Changes in admin dashboard immediately reflect on frontend
- Auto-refresh after create/update/delete operations
- Loading states during API calls

## Troubleshooting

### Backend not connecting to MongoDB
- Make sure MongoDB is running: `mongod`
- Check connection string in `backend/.env`
- Verify MongoDB is installed

### Projects not appearing on frontend
- Check backend server is running on port 5000
- Open browser console for errors
- Verify projects exist in database

### Can't add/edit/delete projects
- Make sure you're logged in to admin dashboard
- Check browser console for authentication errors
- Verify JWT token in localStorage

### Horizontal scrolling not working
- Check if there are enough projects to scroll
- Try refreshing the page
- Verify CSS is loaded correctly

## File Structure

```
backend/
  src/
    models/
      Project.js              # MongoDB schema for projects
    routes/
      projects.js             # API routes for project CRUD
    seedProjects.js           # Script to seed initial projects
    server.js                 # Updated with project routes

src/
  components/
    Projects.tsx              # Frontend project display with horizontal scroll
    ProjectManagement.tsx     # Admin component for managing projects
  pages/
    AdminDashboard.tsx        # Updated with ProjectManagement component
```

## Security

- All write operations (create, update, delete) require JWT authentication
- Admin credentials are hashed in database
- Only authenticated admins can modify projects
- Public endpoints only allow read operations

## Tips

1. **Use descriptive titles** - Make project names clear and concise
2. **Write compelling descriptions** - Highlight key achievements and technologies
3. **Add relevant tags** - Help categorize and showcase your skills
4. **Set display order strategically** - Put your best projects first
5. **Mark featured projects** - Highlight 2-3 of your most impressive works
6. **Keep GitHub and Live Demo links updated** - Ensure links work properly
7. **Use consistent date formats** - e.g., "Jan 2024 - Present" or "Jun 2024"

## Next Steps

- Add more projects to showcase your portfolio
- Customize project card styling if needed
- Add project images/thumbnails
- Implement project categories or filters
- Add analytics to track project views
