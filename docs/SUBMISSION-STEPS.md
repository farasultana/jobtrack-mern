# Submission sprint — Windows PowerShell

1. Clone the public repository with `git clone https://github.com/farasultana/jobtrack-mern.git` and open the jobtrack-mern folder in VS Code.
2. Check `node -v` and `npm -v`. Install Node.js 22 LTS if missing.
3. From the root, run `npm install`.
4. Run `Copy-Item server/.env.example server/.env`. Set MONGODB_URI for local MongoDB or Atlas.
5. In two VS Code terminals, run `npm run server` and `npm run client` from the root.
6. Open http://localhost:5173. Add a sample application, change status, search, filter, reload and delete.
7. Run `npm test`, `npm run build`, and `npm run test:db`. Update docs/TESTING.md with results.
8. Use Code0 for 3–5 actual activities from docs/CODE0-LOG.md. Verify each outcome independently, fill the log, summarize in README.
9. Add sample data again and take a non-sensitive screenshot with Windows + Shift + S. Save as docs/dashboard.png if replacing the existing assisted demonstration screenshot.
10. Review the public repository at https://github.com/farasultana/jobtrack-mern.
11. In root PowerShell, commit your own verified changes:

```
git add .
git status
git commit -m "Document Code0 activities and verify MongoDB"
git push
```

Before committing, verify that server/.env and client/.env (if created) are NOT listed in git status. The .env.example files are safe.

12. Open your public repository and check the README and screenshot. Reply to the assessment email with the repository URL and a brief explanation. Do not claim a live deployment if you only have local evidence.
