# Inbox Checker

A retro email inspection game set inside the IT security desk of Swan River Logistics Pty Ltd, Perth, WA.

Every message that reaches the company passes through you. Read the headers, check the sender against the rulebook, inspect the links and authentication results, then stamp each email **APPROVED** or **QUARANTINED**. Get three wrong and you're out.

**Play it here:** https://barakafidel.github.io/Inbox-Checker/

---

## Inspiration

Inbox Checker is inspired by *Papers, Please* — the idea of a mundane desk job where small decisions carry real weight. Instead of checking passports at a border, you're checking emails at a corporate mail gateway. The tension comes from the same place: a rulebook, a queue of documents, and the quiet pressure of getting it right while the clock runs.

The look borrows from mid-2000s corporate IT: beige workstations, CRT monitors, scan lines, stamped approvals, and a rulebook clipped to the desk. It is deliberately not the glossy blue of modern cybersecurity marketing. It's the tired, fluorescent-lit security desk that most real IT work actually feels like.

## Why I made it

I built this to turn dry security concepts into something you can feel. Phishing awareness training is usually a slideshow or a multiple-choice quiz, and people click through it without thinking. A game forces you to make a judgement, live with the result, and learn from the explanation.

It was also a way to practise the skills behind the Certificate IV in Cyber Security: reading email headers, checking SPF, DKIM and DMARC results, spotting lookalike domains, and inspecting where a link really goes. The game rewards the same habits a real analyst uses — slow down, verify the sender, and trust the rulebook over the urgency of the message.

It doubles as a portfolio piece: a complete, playable project with game logic, UI, data and styling, built and deployed from scratch.

## Features

- 18 hand-written emails across 3 working days
- Scoring, streaks and a three-fault limit
- Sender authentication checks: SPF, DKIM and DMARC
- Link inspection, so you can see the real destination before you trust it
- Lookalike and spoofed domains to catch
- A company rulebook with the approved domain register
- Explanations after every decision, so a wrong call teaches you something
- Keyboard shortcuts: **A** approve, **Q** quarantine, **Enter** next
- Responsive layout that works on desktop and mobile

## How to play

1. Read the email headers, subject, body and any links or attachments.
2. Compare the sender's domain against the rulebook register.
3. Check the authentication row — does SPF, DKIM and DMARC agree?
4. Hover or tap a link to reveal its real target in the link bar.
5. Stamp the message **APPROVE** or **QUARANTINE**.
6. Read the explanation, then press **NEXT MESSAGE**.

Three wrong calls and the shift ends early.

## Project structure

All files sit at the repository root:

```text
index.html   Markup and layout
style.css    Workstation, CRT and stamp styling
data.js      Emails, rulebook rules and explanations
ui.js        Rendering and DOM updates
game.js      Game state, scoring and input handling
```

## Running locally

Open `index.html` in a browser. No build step, no dependencies, no server required.

## Disclaimer

Swan River Logistics Pty Ltd is a fictional company created for this game. All emails, domains and people are invented. Any resemblance to real organisations is coincidental.

## Author

**Baraka Fidel** — Perth, WA
Certificate IV in Cyber Security (22603VIC)

- GitHub: [https://github.com/BarakaFidel](https://github.com/BarakaFidel)
- Portfolio: [https://github.com/BarakaFidel/Portfolio](https://github.com/BarakaFidel/Portfolio)
