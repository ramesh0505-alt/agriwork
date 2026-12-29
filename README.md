# Krishi Shield

A crop monitoring and farmer advisory interface built with React and TypeScript. The application includes a crop scanner experience, diagnosis and advisory components, a field dashboard, an action-window decision module, translations, and a Supabase client integration.

## Stack

- React 19, TypeScript, Vite
- Supabase JavaScript client
- Tailwind CSS, Framer Motion, and React Three Fiber

## Run locally

```bash
npm install
```

Create a local `.env` file with the public client configuration expected by the app:

```dotenv
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Then run:

```bash
npm run dev
```

Use `npm run build` for a production build, `npm run preview` to preview it, and `npm run lint` to run Oxlint. Review `supabase_schema.sql` and configure the matching Supabase project and access policies before connecting real data.

## Structure

- `src/components/` — field dashboard, crop scan, diagnosis, and advisory UI
- `src/services/` — Supabase client, translations, and action-window logic
- `src/types/` — shared domain types
- `supabase_schema.sql` — database schema reference

Treat crop guidance as informational and validate agronomic recommendations with qualified local expertise. The MIT license covers original code and documentation; it does not grant rights to third-party assets or services.
