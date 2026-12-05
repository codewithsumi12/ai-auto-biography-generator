# Shelter Portal - AI Auto-Biography Generator

A web application for shelter staff to create short, well-structured
biographies for shelter residents. Staff enter a resident's basic
details, and the application generates a warm, readable biography in
a few seconds. Generated biographies can be copied for use in reports
and resident files, or saved as drafts in the browser for later use.

The interface follows a clean, monochromatic corporate design and is
fully usable with a keyboard.

## Features

- Resident details form with validation - missing or invalid entries
  are highlighted in red with an explanation under the field
- Rule-based biography generator that produces a three-paragraph
  biography (roughly 150-250 words) in a Friendly, Formal or
  Inspiring tone
- Loading indicator during generation, so the application stays
  usable on slow connections
- Word count display for every generated biography
- Copy-to-clipboard action with an on-screen confirmation
- Draft management - save biographies, search drafts by resident
  name, view a saved draft, or delete it; drafts are stored in the
  browser's local storage
- Friendly "No data found" message when there are no drafts to show
- All user input is sanitized before it is stored, protecting
  against HTML and script injection
- Accessible markup with labelled controls, ARIA attributes and
  visible focus states

## Tech Stack

- React 19
- Vite 8
- Plain CSS (monochromatic design system, no CSS framework)
- ESLint for code quality checks

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run the linter:

```bash
npm run lint
```

## Project Structure

```
shelter-portal/
├── index.html
├── src/
│   ├── main.jsx                  Entry point
│   ├── App.jsx                   Main application and state handling
│   ├── index.css                 Monochromatic design system styles
│   ├── components/
│   │   ├── ResidentForm.jsx      Resident details form with validation
│   │   ├── BiographyOutput.jsx   Generated biography and its actions
│   │   └── DraftsList.jsx        Saved drafts with search
│   └── lib/
│       ├── generateBiography.js  Rule-based biography generator
│       └── sanitize.js           Input sanitization helpers
└── package.json
```

## Notes

- Drafts are stored only in the browser (local storage), so they are
  available on the same machine and browser where they were saved.
- The application does not need any API keys or backend services;
  biography generation happens entirely on the client.
