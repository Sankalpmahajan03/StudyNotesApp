# Study Notes Web App

A clean, responsive web application to browse and read your detailed syllabus study notes.

## 🚀 How to Run Locally

Because this app loads files dynamically using `fetch()`, modern browsers will block it if you just double-click `index.html` (due to CORS security policies).

**You must use a local server.** Here are 3 easy ways:

### Option 1: VS Code (Easiest)
1.  Open this folder in **VS Code**.
2.  Install the **Live Server** extension (by Ritwick Dey).
3.  Right-click `index.html` and choose **Open with Live Server**.

### Option 2: Python (No installation needed)
1.  Open a terminal/cmd in this folder.
2.  Run: `python -m http.server`
3.  Open browser to `http://localhost:8000`.

### Option 3: Node.js
1.  Open terminal.
2.  Run: `npx http-server`
3.  Open the link shown (usually `http://localhost:8080`).

## 🌐 How to Deploy to GitHub Pages

1.  **Create a Repo:** 
    *   Initialize a git repo in this folder: `git init`.
    *   Add files: `git add .` and `git commit -m "Initial commit"`.
    *   Push to a new GitHub repository.

2.  **Enable Pages:**
    *   Go to Repository **Settings** -> **Pages**.
    *   Under **Source**, select `main` branch (or `master`).
    *   Click **Save**.

3.  **Done!**
    *   GitHub will provide a URL (e.g., `https://yourname.github.io/repo-name/`).
    *   Your study notes are now online!

## 📂 Structure
*   `index.html`: The main page.
*   `style.css`: Styling and responsive design.
*   `script.js`: Logic to build the tree and load markdown files.
*   `data.js`: Configuration file mapping topics to `.md` files.
*   `notes/`: Directory containing all your study notes.
