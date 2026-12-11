# Creator Innovia — Editorial Creative Workspace

An editorial, warm-paper creative workspace for content creators, production team members, and brand collaborators. Built with zero external runtime frameworks so it opens cleanly in VS Code and deploys anywhere as static assets.

---

## Project Structure

```text
creatorinnovia-workspace/
├── .vscode/
│   ├── extensions.json      # Recommended VS Code Live Preview / Live Server extensions
│   ├── settings.json        # Default preview path and port 5173 configuration
│   └── tasks.json           # One-click local HTTP preview task
├── src/
│   ├── app.js               # Role-scoped auth, state persistence, modals, timer, and CSV export
│   └── styles.css           # Editorial paper palette, niche themes, and responsive layout
├── index.html               # Two-card portal and multi-role workspace shell
├── package.json             # Optional npm preview scripts
├── .gitignore               # Clean Git ignore rules
└── README.md                # VS Code preview and GitHub push guide
```

---

## Opening & Previewing in VS Code

### Method 1: Built-in Live Preview (Fastest, Zero Setup)
1. Extract `creatorinnovia-workspace.zip` and open the `creatorinnovia-workspace` folder in **VS Code** (`File > Open Folder...`).
2. Open `index.html` in the editor.
3. Click the **Show Preview** icon in the top-right editor toolbar (or press `Ctrl + Shift + P` / `Cmd + Shift + P` and run **Live Preview: Show Preview (Internal Browser)**).

### Method 2: VS Code Task / Local HTTP Server
1. Open the VS Code terminal (`Ctrl + ~` / ``Ctrl + ` ``).
2. Run:
   ```bash
   python -m http.server 5173
   ```
   *(Or press `Ctrl + Shift + P` -> **Tasks: Run Task** -> **Preview Creator Innovia (Local Server)**).*
3. Open `http://localhost:5173` in your browser.

---

## Verified Quick-Fill Profiles

Click any card under **Quick Fill Verified Workspace Profiles** on the left login panel to populate credentials and test each role scope:

| Profile | Role Scope | Handle / Invite / URL | Email | Password |
| :--- | :--- | :--- | :--- | :--- |
| **Riddhi Naskari** | Content Creator (Full Studio & Money Diary) | `@riddhi.journal` | `riddhi@creativestudio.in` | `StudioFlow#2026` |
| **Palak** | Team Member (Studio, Tasks & Focus Timer) | `INNOVIA-TEAM-26` | `palak@creativestudio.in` | `CutReview#2026` |
| **Glossier Partnerships** | Collaborator (Campaign Desk & Matching) | `https://glossier.com` | `partners@glossier.com` | `GlowBrief#2026` |

---

## Pushing to GitHub from VS Code

1. Open the integrated terminal inside `creatorinnovia-workspace`:
   ```bash
   git init
   git add .
   git commit -m "feat: add editorial creator workspace with role-scoped auth"
   ```
2. Create an empty repository on GitHub (without initializing a README or license so there are no merge conflicts), copy its HTTPS URL, and push:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
3. For subsequent updates after editing files in VS Code:
   ```bash
   git add .
   git commit -m "update: refine workspace views and interactions"
   git push
   ```
