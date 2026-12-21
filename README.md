# Address Book

A tiny, minimal address book for friends' birthdays and cities.
Built with Next.js 16, Tailwind and shadcn/ui.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the two Supabase values
npm run dev
```

Then open http://localhost:3000.

- `/` — form to add a friend (first name, last name, birthday, city)
- `/friends` — the directory, sorted by last name

## Where the data lives

Friends are stored in the `friends` table of the **friends-book** Supabase
project. The app talks to it from the server only, using two env vars:

- `SUPABASE_URL`: the project URL
- `SUPABASE_PUBLISHABLE_KEY`: the project's publishable key

Set them in `.env.local` for local dev, and in Vercel (Project → Settings →
Environment Variables) for deployments. All reading and writing goes through
`src/lib/friends.ts`.

The table has row-level security on, with policies that let anyone read and
add friends (there's no login). Nobody can edit or delete through the app.

## Project map

- `src/app/page.tsx` — homepage with the form
- `src/app/friends/page.tsx` — friends directory
- `src/app/actions.ts` — server action that validates and saves a friend
- `src/components/friend-form.tsx` — the form (shadcn Input, Label, Button)
- `src/components/ui/` — shadcn components (button, card, input, label, table)

Add more shadcn components any time with `npx shadcn@latest add <name>`.
