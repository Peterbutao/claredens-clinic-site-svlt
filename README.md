# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- SvelteKit 2 + Svelte 5 (migrated from TanStack Start / React)
- TypeScript
- Tailwind CSS 4 + @tailwindcss/vite
- Vite 6
- [Cloudflare Pages](https://pages.cloudflare.com) via `@sveltejs/adapter-cloudflare@7`

### Deploy to Cloudflare Pages

```sh
npm run dev   # or npm run build for production
npm run deploy
```

This runs `vite build`, which uses the adapter-cloudflare plugin, and then deploys the output to your Cloudflare Pages site. The project is configured for Cloudflare Pages in `wrangler.toml`.

> **Note:** Remove the empty `public/` directory before deploying; only `static/` assets are needed at `/static/`.
