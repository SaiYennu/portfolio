# Yennu Sai portfolio

Run with Node.js 22.12+.

```bash
npm ci
npm run dev
npm run build
```

The demo is mounted by `main.tsx`. The reusable component is in `components/ui/minimalist-hero.tsx`, theme tokens are in `index.css`, and `@/` resolves to the project root. The shadcn CLI uses the UI alias in `components.json` to place generated components alongside the hero. In a project using `src/`, use `src/components/ui` and point the alias to that directory.

For an existing React/Vite project missing this setup, add TypeScript and React types with `npm install -D typescript @types/react @types/react-dom`. Install Tailwind using `npm install -D tailwindcss @tailwindcss/vite`, add its Vite plugin, and import Tailwind in the global stylesheet. Configure the Vite and TypeScript aliases as shown in this project, then run `npx shadcn@latest init`. Install the hero dependencies with `npm install framer-motion lucide-react clsx tailwind-merge`.

Edit the hero props in `demo.tsx`. Navigation and social links are supplied by the caller. Social links include accessible names. The hero keeps local state for the mobile menu and failed portrait loads. It uses no app-level providers and respects the system reduced-motion setting. The supplied portrait and résumé live in `public/`. The résumé includes contact details, so review it before publishing the site publicly.

## Contact form

Create a [Web3Forms access key](https://web3forms.com/#start) for the inbox that should receive portfolio messages. The portfolio uses the public form key configured in `demo.tsx`. To use a different inbox, set `VITE_WEB3FORMS_ACCESS_KEY` in the build environment before running Vite.
