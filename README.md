# BabuMastana — RDVV MBA Previous Year Papers

Clean, mobile-friendly static portal for Rani Durgavati Vishwavidyalaya (RDVV), Jabalpur MBA previous year question papers and semester syllabi.

## How to Add PDFs
1. Place compressed PDF files inside the `papers/` folder (e.g., `papers/MS-101-2024-Regular.pdf`).
2. Open `app.js` and add the path to `pdfUrl` inside `RDVV_MBA_PAPERS` or `RDVV_MBA_SYLLABUS`:
   ```js
   { year: '2024', type: 'Regular', pdfUrl: 'papers/MS-101-2024-Regular.pdf' }
   ```
3. Each linked PDF automatically shows both a **View (`↗`)** link and a **1-click Download (`↓`)** button.

## Host Free on GitHub Pages
1. Create a public GitHub repository and upload all files from this folder (`index.html`, `styles.css`, `app.js`, `assets/`, `papers/`, `.nojekyll`).
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, pick **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Your live site URL (`https://<your-username>.github.io/<repo-name>/`) will appear at the top of the Pages settings screen in ~1 minute.
