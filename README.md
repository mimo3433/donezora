# Donezora Web App

Donezora is an offline-first task manager with Firebase email/password authentication.

## Features

- Firebase Auth (login/signup/logout, auto-login via auth state listener)
- Account deletion that clears local task data
- Offline-first tasks in LocalStorage per user
- Create, edit, delete, and toggle completion
- Search, filter (status/category), sort (date/status), load-more pagination
- Light, dark, and gradient themes with a custom gradient picker
- Responsive task bubble UI with editable modal

## Setup

1. Install dependencies:
   - `npm install`
2. Create `.env` in project root:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

3. Start app:
   - `npm run dev`

## Build

- `npm run build`
