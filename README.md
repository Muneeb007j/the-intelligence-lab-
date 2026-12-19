# THE INTELLIGENCE LAB — Muneeb Ahmad

An immersive, responsive portfolio built with React, Vite, TypeScript, Three.js, React Three Fiber, Drei, Framer Motion, and Lucide.

## Requirements
- Node.js 20 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Personalize before publishing
1. Open `src/App.tsx`.
2. Find `const email = 'ADD_YOUR_EMAIL_HERE'` and replace it with your public contact email.
3. Check the dates and project descriptions in `src/data.ts` and `src/App.tsx` against your latest CV.
4. Add verified repository/demo URLs only when you have them.
5. Update the SEO description and title in `index.html` if desired.

## Notes
- The 3D core is an original procedural Three.js scene; it does not require external 3D assets.
- The project archive uses the information provided in Muneeb's CV. Project modals explain the work without inventing metrics or client outcomes.
- The terminal is a local portfolio navigation/info interaction, not a connected AI model.
- The contact email is intentionally a placeholder until the owner supplies the correct address.
- The interface respects reduced-motion preferences and reduces Canvas pixel ratio for balanced performance.
- No analytics, tracking, backend, or external API calls are included.

## Deploy
Import this folder into GitHub, then import the repository into Vercel. Use the default Vite build settings:
- Build command: `npm run build`
- Output directory: `dist`
