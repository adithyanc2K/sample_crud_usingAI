# Express.js Admin/User Dashboard Website

This project is a Node.js Express web application with two dashboards: one for admin and one for user. It uses EJS for templating and includes basic authentication and routing.

## Features
- User authentication (login/logout)
- Separate dashboards for admin and user
- EJS templating for views
- Organized routes and controllers

## Getting Started

### Prerequisites
- Node.js (v14 or higher recommended)

### Installation
1. Open terminal in the project directory.
2. Run:
   ```powershell
   npm install
   ```

### Running the App
```powershell
npm start
```

The app will run on http://localhost:3000

## Project Structure
- `app.js` - Main Express app
- `routes/` - Route definitions for admin and user
- `controllers/` - Logic for admin and user actions
- `views/` - EJS templates for dashboards and login
- `public/` - Static assets

## Default Credentials
- Admin: `admin@example.com` / `admin123`
- User: `user@example.com` / `user123`

> Change these in `controllers/authController.js` for production use.

---

Feel free to customize further as needed.
