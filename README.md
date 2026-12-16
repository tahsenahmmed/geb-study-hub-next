# GEB Study Hub

A lightweight multi-page learning workspace for university students. The project is rebuilt from scratch with vanilla HTML, CSS, and JavaScript and uses a pure AMOLED-black visual system.

## Pages and features

- **Overview:** study-time summary, current streak, quiz accuracy, mastered flashcards, and quick links.
- **Courses:** starter subjects, course search, and custom course creation.
- **Notes:** create, edit, search, and delete study notes.
- **Flashcards:** active recall, self-rating (Again / Hard / Good / Easy), and mastered-card tracking.
- **Quiz Lab:** randomized biology MCQs, instant feedback, explanations, and cumulative accuracy.
- **Study Planner:** Pomodoro focus / break timer and daily task checklist.

## Design

- True black page background (#000000).
- White primary text and white primary actions.
- Near-black surfaces, subtle gray borders, and restrained translucent navigation.
- Responsive mobile navigation and reduced-motion support.

## Storage and privacy

The app stores study data locally in the browser. There is no account system or backend database. Use the backup controls on the dashboard to export or import JSON. Imported backups are validated and require confirmation before replacing local data.

## PWA and offline support

The project includes a web app manifest, SVG app icon, and a versioned service worker that caches the core pages and assets. Navigation falls back to the cached dashboard when offline.

## Deployment

The repository is connected to Vercel. It is a static site with no build command, dependency installation, or framework preset required. Pushes to the `main` branch trigger production deployment; other branches can be used for previews.

## Project structure

```
index.html
courses.html
notes.html
flashcards.html
quiz.html
planner.html
assets/
  style.css
  app.js
  icon.svg
manifest.json
sw.js
README.md
```
