# Recursive Latent Action Compression Project Page

Static project page draft for the humanoid hierarchy paper.

## Preview

From this directory:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Structure

- `index.html` - page markup
- `styles.css` - responsive styling
- `demos.js` - demo metadata rendered into the gallery
- `assets/videos/` - MP4 demos copied from current experiment outputs
- `assets/posters/` - generated JPG poster frames
- `assets/images/` - chart images
- `assets/docs/paper.pdf` - current draft PDF

## Updating Videos

Place new MP4 files under `assets/videos/`, generate a poster frame, then update `demos.js`.

```bash
./scripts/prepare_video.sh input.mp4 assets/videos/demo_name.mp4
```

The script writes a web-friendly H.264 MP4 and a matching poster frame in `assets/posters/`.

## GitHub Pages

This site has no build step. The included `.github/workflows/pages.yml` publishes the repository
root as a GitHub Pages site.

One-time GitHub setup:

1. Create a GitHub repo.
2. Push this directory to the repo's `main` branch.
3. In GitHub, open `Settings -> Pages`.
4. Set `Build and deployment -> Source` to `GitHub Actions`.
5. Wait for the `Deploy static project page` action to finish.

The current draft asset set is small enough for plain GitHub Pages.
