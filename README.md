# GEB Study Hub

A lightweight, multi-page learning workspace for university students. Built with vanilla HTML, CSS, and JavaScript for fast static hosting.

## Pages
- **Overview** — study statistics, quick access, weekly consistency.
- **Courses** — browse starter subjects and add custom courses.
- **Notes** — create, edit, search, and delete local notes.
- **Flashcards** — active recall, self-rating, mastered-card tracking.
- **Quiz Lab** — randomized biology MCQs with instant explanations and cumulative accuracy.
- **Study Planner** — Pomodoro focus/break timer and daily task list.

## Privacy and storage
Study data is stored locally in the browser using localStorage. No account or server database is required. Use Export backup to download a JSON backup and Import backup to restore it. Imported files are validated and require confirmation before replacing local data.

## PWA
Includes a web app manifest and a service worker for offline access to the core pages and assets. The service worker uses a versioned cache and network-first navigation fallback.

## Deploy
This is a static site. Connect the repository to Vercel with the project root as the root directory. No build command or framework preset is required.

## Development
Open `index.html` in a local static server. The app uses no build step or runtime dependencies.
