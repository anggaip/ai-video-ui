# NovaMotion – AI Video Studio UI

NovaMotion is a polished React + Vite front-end that lets creators compose AI-generated videos through a single-page "creative console." The UI focuses on quick experimentation with prompts, camera moves, style presets, and a live preview panel, making it easy to plug into any backend (e.g., Google Veo, KIE.ai, or a custom inference stack).

## Highlights
- **Dual generation modes** – Switch between Text-to-Video and Image-to-Video flows with dedicated inputs for prompts, source images, and negative prompts.
- **Creative styling toolkit** – Toggle curated style chips, color moods, camera moves, and texture grain to direct the visual look before hitting Generate.
- **Advanced settings sidebar** – Dial in FPS, guidance scale, and the target model variant without cluttering the main form.
- **Live preview + history** – Simulated render states, generated-metadata pills, and mock recent jobs help illustrate how a real pipeline will feel once the API is wired up.
- **API-ready layout** – Submission handler already prepares a payload object so you can drop in fetch/axios calls to your model server.

## Tech Stack
- React 19 with hooks
- Vite 7 for dev server + build
- Modern CSS (single `index.css` with glassmorphism visuals)
- ESLint 9 for linting (`eslint.config.js`)

## Getting Started
```bash
# ensure Node.js 20.19+ or 22.12+ (Vite requirement)
npm install
npm run dev        # start the Vite dev server
```

Open `http://localhost:5173` to interact with the UI. All data is currently mocked in-browser; the console logs the payload you would send to your AI service.

### Production build
```bash
npm run build      # emits static assets to dist/
npm run preview    # serve the production build locally
```

## Hooking up an API
1. Open `src/App.jsx` and locate `handleSubmit`. Replace the `console.log`/`setTimeout` block with your network call (fetch, axios, or a new API layer).
2. Pass any returned job metadata into `setPreviewJob` to hydrate the preview panel.
3. If you expose a separate Express/Node service (e.g., `ai-video-server`), point the UI at that server via `fetch("/api/generate", {...})` and handle authentication/server-to-server secrets outside the browser.

## Project Structure
```
ai-video-ui/
├── src/
│   ├── App.jsx        # main UI + state machine
│   ├── main.jsx       # React entry
│   └── index.css      # global styling
├── public/
├── package.json
└── README.md
```

## Contributing / Next Steps
- Wire real API responses into the preview card and replace mock history with live data.
- Expand validation (e.g., enforce prompt length, show upload progress).
- Consider a shared state/store if you plan to persist jobs or collaborate in real time.

Feel free to fork/customize—NovaMotion is meant to be a flexible shell for any AI video backend.
