# ClarityAI — React + Tailwind research prototype

## Run the frontend

Install Node.js 18+ (20+ recommended), open a terminal in this folder, then:

```sh
npm install
npm run dev
```

Open the local URL Vite prints (normally http://localhost:5173). For a production bundle run `npm run build`; to preview the bundle use `npm run preview`.

`src/App.jsx` contains the application and components, `src/data.js` contains controlled demonstration stimuli, and `src/styles.css` defines the theme and component styling alongside Tailwind utility classes. The project uses React 18, Vite, Tailwind CSS 3 and PostCSS. No API keys are required.

## Explore the prototype

- Start with the seeded study-routine conversation. Try an inline citation, uncertainty indicator, verification checklist, and Compare answers.
- New conversation offers three curated questions: study routine, remote work and recycling. Unsupported questions return a scope notice. Answer variants and evidence records are simulated and explicitly labeled.
- Personalization: select answer length, structure, language, source preferences, and memory. Source and tone choices are stored preferences, not actual retrieval/generation controls.
- Accessibility: theme, typeface, text size, line spacing, reading width, summary/highlight and focus controls. The main response and preview update immediately.
- Evidence library, pathway, illustrative examples, saved items, history management, feedback, privacy/export/delete controls.
- Research mode: choose a feature condition, enter a pseudonymous ID, opt in, start a session, interact with the workspace, record a questionnaire/task completion, end session, and export the event log as CSV. This is an exploratory implementation, not a validated study instrument. Logs remain in memory until export; starting a new session resets them.

## Data and limitations

No LLM, network source retrieval, calibrated confidence, real accuracy scores, authentication, secure server storage, voice/file processing or external verification are connected. Source records, examples and answers are fictional research stimuli rather than live citations or factual advice. The source preference and tone controls capture intent only; no dynamic model is present. The prototype does not infer diagnoses or sensitive personal profiles. Local storage is unencrypted, so avoid real participant data. Settings and history persistence are opt-in; saved items and submitted feedback are stored locally. Temporary chats do not persist to history, and bookmarking and feedback are disabled in temporary chats. Clear local data from Privacy & data.

The standalone HTML preview is supplied separately and runs without installing packages. It uses a locally available React 16 compatibility runtime and bundled CSS; the editable Vite project uses React 18. The two share the same UI implementation. The standalone preview is for demonstration, not production.

Before a formal user study, validate experimental conditions, source content, data handling and consent, WCAG conformance, and research instruments. Use real verified materials and a backend only after those decisions are made.

## Verification performed

The standalone preview was rendered in headless Chromium, with desktop smoke checks for citation inspection, uncertainty inspection, answer comparison, theme switching, research consent and event logging, CSV export, demo chat and unsupported-question handling; mobile sidebar/navigation was also checked. The JSX was syntax-transpiled with TypeScript. The npm registry was inaccessible in the build environment, so the React 18/Vite production build has not been executed here. Full browser, accessibility and security testing remain necessary.

See `FEATURES.md` for the mapping to participant requirements F01–F30.
