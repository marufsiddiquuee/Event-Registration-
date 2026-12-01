# EventHub – Event Registration App

React + Vite + Tailwind CSS + Firebase Authentication.

## Setup
1. `npm install`
2. Create a Firebase project, add a Web app, enable Authentication → Email/Password.
3. Copy `.env.example` to `.env` and fill in your Firebase config.
4. `npm run dev`

## Features
- Signup / Login / Logout (Firebase Auth)
- Protected events page (redirects to /login if logged out)
- Controlled forms with validation
- Event registration saved per user (localStorage)
- 
