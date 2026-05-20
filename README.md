

# Cinesphere Hub

## Local setup

1. Copy `.env.example` to `.env`.
2. Add your values:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
   - `TMDB_API_KEY`

3. Install dependencies:
   ```bash
   npm install
   ```
4. Run locally:
   ```bash
   npm run dev
   ```

## Supabase function

The TMDB proxy function is in `supabase/functions/tmdb/index.ts`.
It reads the secret from `TMDB_API_KEY` in the environment.

For local Supabase function development, copy `supabase/.env.example` to `supabase/.env` and set:

```env
TMDB_API_KEY=your_tmdb_api_key_here
```

## Deployment notes

- The app uses `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in the frontend.
- The TMDB token must remain server-side and is provided to the Supabase function as `TMDB_API_KEY`.
- Do not commit `.env` or `supabase/.env`.

### Typical deployment flow

1. Deploy the frontend with your host of choice (Vercel, Netlify, Cloudflare Pages, etc.).
2. Deploy the Supabase function from the `supabase/functions/tmdb` folder.
3. Set production environment variables in the host dashboard:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
   - `TMDB_API_KEY` (for the Supabase function)

## Useful commands

- `npm run dev` - start local Vite dev server
- `npm run build` - build the frontend
- `npm run preview` - preview built output
