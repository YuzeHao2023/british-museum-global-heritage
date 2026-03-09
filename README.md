# British Museum Global Heritage

An interactive 3D visualization of the British Museum's collection origins.

## Features
- **3D Interactive Globe**: Explore the world and see where historical artifacts originated.
- **Artifact Details**: Click on markers or browse the collection to see high-quality images and historical context.
- **Search & Filter**: Find specific artifacts by name, origin, or category.
- **AI-Powered Data**: Uses Google Gemini to curate a representative list of famous artifacts.

## Deployment to GitHub Pages

1. **Install `gh-pages`**:
   ```bash
   npm install gh-pages --save-dev
   ```

2. **Update `package.json`**:
   Add a `homepage` field:
   ```json
   "homepage": "https://<your-username>.github.io/<repository-name>",
   ```
   Add deployment scripts:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. **Deploy**:
   ```bash
   npm run deploy
   ```

## Tech Stack
- React 19
- Three.js / React Three Fiber
- Tailwind CSS
- Framer Motion
- Google Gemini API
