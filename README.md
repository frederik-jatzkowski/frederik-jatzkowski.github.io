# frederik.jatzkow.ski

Personal website and blog, built with [SvelteKit](https://svelte.dev/docs/kit) and
[Tailwind CSS](https://tailwindcss.com), prerendered to static files and hosted on GitHub Pages.

Requires Node 22.17 or newer.

```bash
npm install
npm run dev       # development server
npm run build     # static build in ./build
npm run preview   # serve the build locally
npm run check     # type check
npm run lint      # prettier + eslint
npm test          # unit tests
npm run gh-pages  # build and deploy to the gh-pages branch
```

## Adding a post

1. Create `src/lib/blog/posts/<name>/` with a `post.ts` (metadata) and a `Post.svelte` (body).
2. Put images in `static/media/<name>/` and refer to them without a leading slash.
3. Add the post to the list in `src/lib/blog/posts/posts.ts`.
