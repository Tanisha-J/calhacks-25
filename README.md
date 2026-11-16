# MoodSmart

MoodSmart is a productivity app that is designed to help users organize tasks based on their mood, energy level, and schedule.

The main idea is to create a more personalized productivity experience instead of giving every user the same type of task list. The app is intended to use mood information to help schedule tasks, change the app's appearance, and recommend background music.

This project was created for CalHacks 2025 using Supabase, Git, Cursor, Next.js, React, and Express.

## Project Status

This project is currently unfinished. The backend has several working routes for tasks, moods, and biometric data, but the frontend still needs to be connected to the backend. Features such as Google Calendar integration, automatic mood predictions, background music, and the dynamic user interface are planned but not fully implemented yet.

## Main Goals

The goal of MoodSmart is to:

- Help users organize their tasks
- Schedule tasks based on a user's available time and energy
- Use mood information to personalize productivity recommendations
- Change the app's colors based on a user's mood
- Recommend background music based on the user's current mood
- Eventually connect with Google Calendar
- Store user tasks, moods, and biometric information using Supabase

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- Node.js
- Express
- Supabase
- JavaScript
- Git
- Cursor

## Project Structure

```text
calhacks-25/
├── client/
│   ├── public/
│   └── src/
│       ├── pages/
│       │   ├── api/
│       │   ├── _app.tsx
│       │   ├── _document.tsx
│       │   └── index.tsx
│       ├── styles/
│       │   └── globals.css
│       ├── package.json
│       └── tsconfig.json
│
├── server/
│   ├── src/
│   │   ├── index.js
│   │   └── supabaseClient.js
│   └── package.json
│
└── README.md
