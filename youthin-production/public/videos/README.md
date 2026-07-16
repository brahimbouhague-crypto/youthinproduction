# Video assets

Drop your cinematic placeholder/showreel clips here:

- `hero-placeholder.mp4` — used as the full-screen looping background video on the homepage hero.
- `reel-placeholder.mp4` — used as the fallback source in the Videos page player modal (in production, replace the `<video>` element in `src/components/sections/video-grid.tsx` with real per-video sources, or embed YouTube/Vimeo instead).

Until real files are added, the hero will gracefully fall back to its poster image and gradient background.
