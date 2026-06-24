# Four Seasons — Guest App

A multi-page Next.js guest app in a quiet-luxury aesthetic, rendered inside a phone frame. Includes booking, confirmation, digital room key, dining, spa, concierge, and account.

## Pages

| Route            | Purpose                                              |
| ---------------- | ---------------------------------------------------- |
| `/`              | Stay overview — reservation card or prompt to book   |
| `/book`          | Booking flow — dates, guests, room type, live total  |
| `/confirmation`  | Reservation summary with reference number            |
| `/key`           | Digital room key — hold-to-unlock dial, door selector|
| `/dining`        | Restaurant table reservations                        |
| `/spa`           | Spa treatment booking                                |
| `/concierge`     | Concierge request chat with quick actions            |
| `/account`       | Loyalty profile and stay details                     |

Booking state is shared across pages via a React context (`lib/store.js`). The digital key only activates after a booking is confirmed.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to GitHub + Vercel

1. **Create a GitHub repo** and push:
   ```bash
   git init
   git add .
   git commit -m "Four Seasons guest app"
   git branch -M main
   git remote add origin https://github.com/<you>/four-seasons-app.git
   git push -u origin main
   ```
2. **Import to Vercel:** go to vercel.com → New Project → import the repo. Vercel auto-detects Next.js; no configuration needed. Click Deploy.

## Notes

- All data is mock/placeholder (`lib/data.js`). Swap in real values or wire to an API as needed.
- State is in-memory and resets on refresh — add a backend or `localStorage` if you want persistence.
- Built with Next.js 14 App Router, no external UI dependencies.
