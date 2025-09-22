## AI Powered Interiors

An interactive, client‑side demo that simulates AI‑assisted interior redesigns. Users upload a room photo, pick a design style, and the page applies style‑specific visual transformations in the browser using the Canvas API. A playful loading sequence mimics an AI workflow.

### Features
- **Image upload**: Drag‑and‑drop or click to select JPG/PNG/WebP (≤10MB)
- **Style presets**: Minimal, Modern, Art Deco, Bohemian, Scandinavian, Industrial
- **In‑browser transform**: Canvas‑based filters/overlays approximate each style
- **Guided UX**: Dynamic state, progress bar, contextual status text
- **Responsive UI**: Works on desktop and mobile widths

### Tech Stack
- **HTML/CSS/JavaScript** (no frameworks, no backend)
- **Canvas API** for pixel‑level transformations and overlays

### Quick Start
1. Clone or download this folder.
2. Backend setup (for real image generation via Replicate):
   - Install Node.js 18+.
   - In this folder, run: `npm install`
   - Create a `.env` file with:
     - `REPLICATE_API_TOKEN=your_token_here`
     - `PORT=3000` (optional)
   - Start in Next.js dev mode: `npm run dev`
3. Open `http://localhost:3000` in your browser.
4. Upload a room image, choose a style, then press “Transform with AI.”

### How It Works (High Level)
- The app reads the uploaded image via `FileReader` and renders it to a `<canvas>`.
- Simple image analysis segments broad regions (e.g., walls/furniture/floors) using brightness and saturation heuristics.
- Style functions (e.g., `applyMinimalStyle`, `applyIndustrialStyle`) adjust pixel data and add subtle overlays to evoke the selected look.
- A loading UI increments progress and shows stage‑specific messages.

When the backend is running, the "Transform with AI" button sends the uploaded image and selected style to `/api/transform`, which calls Replicate’s SDXL image‑to‑image endpoint and returns a generated image URL to display.

### Project Structure
```
index.html   # Legacy static page (original demo)
style.css    # Legacy/simple styling demo (not referenced by index.html)
script.js    # Legacy/simple behavior demo (not referenced by index.html)
server.js    # Legacy Express server (superseded by Next routes)
package.json # Now uses Next.js scripts
.env         # Your REPLICATE_API_TOKEN (create this file)
app/
  page.jsx               # React UI (Next.js App Router)
  api/
    health/route.js      # GET /api/health
    transform/route.js   # POST /api/transform (Replicate SDXL img2img)
next.config.js           # Remote image domains
```

### Limitations
- This is a visual simulation, not an ML model. No real AI inference occurs.
- Transform quality depends on heuristics; complex scenes may not look realistic.
- Very large images may be memory‑intensive in the browser.

With the backend enabled, real model inference is performed on Replicate. Free‑tier limits/latency apply.

### Ideas for Improvement
- Extract CSS/JS from `index.html` into dedicated files and modularize code
- Replace heuristics with a real model (e.g., via a cloud API) and add a backend
- Add more styles, intensity sliders, and side‑by‑side comparison tools
- Persist user selections and export/download transformed images

### License
Add your preferred license here (e.g., MIT).


