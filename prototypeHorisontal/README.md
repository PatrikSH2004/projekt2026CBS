# Horizontal Hi-Fi Prototype (Healthcare)

This is a horizontal high-fidelity prototype for a healthcare project, built with Express.js. It demonstrates navigation and UI for both clinical and patient views, including dashboards, login, search, and guideline management (UI only).

## Features
- Landing page with Clinical and Patient view selection
- Login pages for both views
- Dashboards for Clinical and Patient views
- Search pages for both views
- Clinical guideline list, edit, and comment pages (UI only)
- Simple navigation and interactions
- Modern, clean UI

## Getting Started

### Prerequisites
- Node.js (v16 or later recommended)

### Install dependencies
```
npm install
```

### Run the server
```
npm start
```

Open your browser at [http://localhost:3000](http://localhost:3000)

## Project Structure
- `app.js` — Main Express app
- `routes/` — Route handlers for each view
- `views/` — EJS templates for all pages
- `public/stylesheets/style.css` — Main stylesheet

## Notes
- This is a horizontal prototype: only navigation and UI, no real backend logic or data storage.
- For vertical prototype features, see the `prototypeVertical` folder.
