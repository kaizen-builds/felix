# Felix: Secret Santa, sent by airmail

Type everyone's names. Felix draws in secret and gives each person their own sealed envelope link. They break the wax seal, the letter slides out, and their person's name writes itself in ink. Nobody else can see who they got, not even the organizer.

- **Live organizer board.** Watch each envelope get stamped "opened" the moment it happens, without ever seeing who drew whom.
- **Wishlists, live.** Write yours and your Secret Santa sees it as you type.
- **Anonymous questions.** Ask the person you're shopping for anything ("tea or coffee?"). They can reply without knowing who asked.
- **Rules.** Couples or housemates who shouldn't draw each other. Felix also avoids two people drawing each other when it can.
- No accounts, no emails, no app.

Built for **Netlify Unwrapped 2026, week 1 (gifting)** on **Netlify Server**.

## How it uses Netlify Server

- **The draw happens on the server**, with rules, and the pairs never leave it. The organizer's page and API carry no pairing data at all; each envelope link only ever returns that one person's giftee, and only after they open it.
- **Live updates.** The organizer board and every envelope hold a Server-Sent Events connection to the long-running server. Opening an envelope, writing a wishlist or sending an anonymous note is pushed to the right people instantly.
- **Durable storage** in Netlify Blobs, with an in-memory cache in front so reads stay in the process.

## Safety

Plain-text only, links refused, everything escaped on output, strict Content-Security-Policy with a per-request nonce, hashed organizer key, rate limits, blocking after repeated bad links, 24 KB body cap.

## Run it

```
npm run dev:local     # http://localhost:8888
npm test              # organizer + 5 people, live board, wishlists, anonymous notes (Playwright)
npm run attack        # 24 abuse checks
```
