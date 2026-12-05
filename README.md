# Felix

Secret Santa where everyone gets their name in a sealed envelope.

You type in everyone who's playing. Felix draws the names and gives each person their own private link. When they open it, they see an envelope with their name on it. They tap the wax seal, the letter slides out, and the name of the person they're buying for writes itself on the page.

Nobody else sees who they got. Not their friends, and not you, even if you're the one who set it up.

## Why I made it

Every year someone in the group ends up running Secret Santa. They pull names out of a hat, or use an app that wants everyone's email, and then spend December answering "wait, who did I get again?" and "what does she even like?"

Felix tries to fix the annoying parts:

- **Nobody signs up.** Each person just gets a link. That's it.
- **The organizer gets to play too.** You never see the pairs, so you can put your own name in the draw.
- **You know who has checked.** The organizer's page stamps each envelope "opened" the moment someone opens it, so you're not chasing people in the group chat.
- **You can find out what they want.** Everyone can write a wishlist, and their Secret Santa sees it appear as they type.
- **You can ask without giving yourself away.** Not sure about their size, or tea versus coffee? Ask them on Felix. They can answer, and they'll never know it was you.
- **Couples don't draw each other.** Add a rule for anyone who shouldn't get each other, like partners or housemates. Felix also tries to avoid two people simply swapping gifts.

## Try it on your own

Tap **Try it in one minute** on the home page. Felix sets up a pretend group of you and five friends, and the server plays the friends for you: they open their envelopes one by one, the person you drew writes their wishlist while you watch, they answer your anonymous questions, and your own Secret Santa sends you a mystery note. Tap "See the organizer's view" to watch the envelopes get stamped as they're opened.

## How to use it

1. Go to the site and type everyone's names. Add a budget, the day you're swapping gifts, and a short note if you like.
2. Tap **Draw names & seal the envelopes**.
3. Send each person their own link. There's a WhatsApp button for each one, or you can copy the link.
4. Keep your organizer page open and watch the envelopes get opened.

## How it's built

Felix runs on **Netlify Server**, a server that stays running instead of starting up for each request. That matters here for two reasons:

- **The draw stays secret.** The names are drawn on the server, and the pairs never leave it. Each envelope link only ever learns its own person's name, and only once it's opened. The organizer's page doesn't receive the pairs at all, so there's nothing to peek at, even in the browser's developer tools.
- **The demo friends live on the server.** In the one-minute demo, the pretend friends are timers on the same long-running server, so their envelopes open, wishlists appear and answers arrive live, the same way a real group's would.
- **Things update live.** Every open page keeps a connection to the server. When someone opens their envelope, edits their wishlist or sends a question, the right people see it straight away, with no refreshing.

Groups are saved in Netlify Blobs, so links keep working until the gift exchange.

Built for Netlify Unwrapped 2026, week 1 (gifting). No outside libraries, no tracking, no accounts.

## Keeping it safe

Felix only accepts plain text and refuses links, so nobody can use a wishlist to send someone somewhere dodgy. Everything people type is shown as text, never as code. Envelope links are long and random, and anyone guessing them gets blocked after a few tries. The organizer link is checked against a scrambled copy, so even the stored data can't be used to open it.

## Running it yourself

```
npm run dev:local     # starts it at http://localhost:8888
npm test              # plays a full round: an organizer and 5 people, wishlists, questions
npm run demo          # the one-minute demo with pretend friends
npm run attack        # tries 24 ways to break or cheat it
```

You'll need Node 24 or newer.
