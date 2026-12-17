# Call Sheet

A small web app for creating, sharing and printing shoot call sheets.
No sign-in, server or configuration needed.

## Features
- Shoot date, location and general call time
- Add, edit and delete scenes and cast members
- Scenes and cast sorted by time
- Mobile-friendly read-only view
- Share link that works without an account
- Print / Save as PDF
- Form validation, error messages and empty states

## Tech stack
React 18, JavaScript, Vite, Tailwind CSS, localStorage,
Vitest, React Testing Library, jest-dom

## Getting started
Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run test` | Run the tests |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build |

## How to use
1. Create a call sheet with the date, location and call time.
2. Add scenes and cast members.
3. Select **Preview** to check the sheet or print it.
4. Select **Get share link** and send the link.

## Project structure
```
src/
  components/   UI components
  lib/api.js    Saving and loading (localStorage)
  lib/share.js  Share link encoding and decoding
  lib/utils.js  Sorting, validation and formatting
  test/         Tests and test setup
```

## Storage and sharing
- Data stays in one browser. Clearing site data deletes it.
- A share link contains a snapshot of the sheet. Send a new link after changes.
- Anyone with a link can read it, and it cannot be revoked. Do not include sensitive data.
- Deploy the app before sharing: `localhost` links only work on your computer.
- Very long links may be cut off by some apps. Send a PDF instead.

## Testing
Tests cover scene and cast add, edit and delete, sorting, required fields,
storage errors and share links. Printing and layout are checked by hand.

## Scope and next steps
Supabase and sign-in were left out in favour of browser storage.
Next: a backend for syncing and revocable links, JSON backup, and end-to-end tests.
