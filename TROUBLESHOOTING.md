# Projects Not Showing - Troubleshooting Guide

## The Problem
Projects are created in the admin panel but don't appear on the frontend homepage under "My Projects - Latest Work".

## The Solution

### Required Services (All 3 must be running simultaneously):

1. **MongoDB** - Database service
2. **Backend Server** - API on port 5000
3. **Frontend Dev Server** - UI on port 8080

---

## Step-by-Step Setup

### Terminal 1: Start MongoDB
```bash
mongod
```
Keep this terminal running. You should see:
```
[initandlisten] waiting for connections on port 27017
```

### Terminal 2: Start Backend Server
```bash
cd backend
npm run dev
```
Keep this terminal running. You should see:
```
MongoDB connected successfully
Admin already exists
Server running on port 5000
```

### Terminal 3: Start Frontend
```bash
npm run dev
```
Keep this terminal running. You should see:
```
VITE ready in XXXms
Local: http://localhost:8080/
```

---

## Verification Steps

### 1. Test Backend API Directly
Open in browser: http://localhost:5000/v1/ankitverma969/projects

Expected response:
```json
{
  "success": true,
  "projects": [
    {
      "_id": "...",
      "title": "dvfsfrbg",
      "date": "Jan 2025",
      ...
    }
  ]
}
```

### 2. Check Frontend Console
1. Open http://localhost:8080
2. Press F12 to open Developer Console
3. Look for these logs:
   - "Fetching projects from backend..."
   - "Response status: 200"
   - "Projects loaded: 2"

---

## Common Errors & Solutions

### Error: "Cannot connect to backend server"
**Cause:** Backend is not running
**Solution:** Start backend server (Terminal 2 above)

### Error: "Failed to fetch"
**Cause:** CORS or network issue
**Solution:**
- Verify backend is running on port 5000
- Check there's no firewall blocking localhost

### Error: "Projects loaded: 0"
**Cause:** Database is empty or MongoDB not running when projects were created
**Solution:**
1. Ensure MongoDB is running
2. Re-create projects from admin panel
3. Refresh frontend page

### Admin panel works but frontend doesn't
**Cause:** Backend stopped after admin session
**Solution:** Keep backend running continuously

---

## Quick Test Script

Run this to check if everything is working:

```bash
# Test if backend is responding
curl http://localhost:5000/v1/ankitverma969/projects

# Should return JSON with projects
```

---

## Important Notes

1. All 3 services must run simultaneously
2. Don't close any terminal while using the app
3. If you restart MongoDB, restart the backend too
4. Projects are stored in MongoDB, not in code
5. Frontend fetches from backend, not directly from MongoDB

---

## Still Having Issues?

1. Check browser console (F12) for error messages
2. Check backend terminal for error logs
3. Verify MongoDB is running: `pgrep mongod`
4. Test backend URL directly in browser
5. Clear browser cache and refresh
