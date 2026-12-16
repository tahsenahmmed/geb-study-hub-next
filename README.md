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

## Cloud Library

The Cloud Library adds Supabase Authentication and Postgres metadata with row-level security for private course, folder, and file records. Files are stored privately in Cloudflare R2 and accessed through short-lived, authenticated server-generated upload and download URLs. The library supports course creation, folders, multi-file uploads (up to 100 MB per file), search, previews, downloads, and deletion.

Configure these Vercel environment variables before enabling file uploads: `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, and `R2_BUCKET_NAME`. R2 credentials must remain server-side. Configure the R2 bucket CORS policy to allow `PUT` from the production and preview site origins with the `Content-Type` header.

The existing dashboard notes, flashcards, planner, and study progress remain in browser-local storage. The Cloud Library is a separate cross-device account-based file library.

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
