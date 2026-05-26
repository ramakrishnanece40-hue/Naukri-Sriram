# Naukri Demo

This is a static demo site for a Naukri-style job search and resume upload page.

## Run locally

1. Open PowerShell and go to the project folder:

```powershell
cd "C:\Users\NL100455\NaukriDemo"
```

2. Start a local server:

```powershell
python -m http.server 8000
```

3. Open the browser:

```text
http://localhost:8000
```

## Deploy to GitHub Pages

1. Create a GitHub repository and copy the repository URL.
2. Add the remote and push:

```powershell
git remote add origin https://github.com/<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

3. In GitHub, enable Pages from the `main` branch, then open the provided URL.

## Notes

- The login/register modal uses browser local storage for demo authentication.
- The site is static and can be hosted on any static file host such as GitHub Pages, Netlify, or Vercel.
