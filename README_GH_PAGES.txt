FridgeConnect — Static GitHub Pages build

This is a simplified single-page static version extracted from the original project.
It preserves Airtable iframe embeds and basic interactivity using client-side JavaScript and localStorage.

To deploy on GitHub Pages:
1. Create a new GitHub repository and upload the contents of this folder to the repository root.
2. In the repository settings -> Pages, select the `main` (or `master`) branch and `/ (root)` as the folder.
3. After saving, your site will be live at https://<your-username>.github.io/<repo-name>/

Files:
- index.html
- style.css
- script.js
- /assets (images)

Notes:
- Airtable embeds are iframes so they will load from Airtable directly (public view).
- No backend is required.
