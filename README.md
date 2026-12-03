# Meitheal website

Static homepage for [Meitheal](https://github.com/William-McGonagle/meitheal), inspired by the structure and visual rhythm of [nextjs.org](https://nextjs.org/). All content and artwork are original to Meitheal.

## Local preview

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Deployment

The workflow in `.github/workflows/pages.yml` deploys the repository root to GitHub Pages on pushes to `main`. In the repository's **Settings → Pages**, choose **GitHub Actions** as the build and deployment source.
