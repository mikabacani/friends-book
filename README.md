# Address Book

A tiny, minimal address book for friends' birthdays and cities.
Built with Next.js 16, Tailwind and shadcn/ui.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

- `/` — form to add a friend (first name, last name, birthday, city)
- `/friends` — the directory, sorted by last name

## Where the data lives

No database yet. Friends are saved to `data/friends.json` (created on the
first save, and ignored by git). All reading and writing goes through
`src/lib/friends.ts`, so swapping in a real database later means changing
`getFriends()` and `saveFriend()` in that one file.

## Project map

- `src/app/page.tsx` — homepage with the form
- `src/app/friends/page.tsx` — friends directory
- `src/app/actions.ts` — server action that validates and saves a friend
- `src/components/friend-form.tsx` — the form (shadcn Input, Label, Button)
- `src/components/ui/` — shadcn components (button, card, input, label, table)

Add more shadcn components any time with `npx shadcn@latest add <name>`.
