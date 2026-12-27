# Molly’s Christmas coupon book

A mobile gift from Curt to Molly. The working second version is included in the ZIP. It opens on a Christmas card and turns into a book of four illustrated tickets with eight uses in total.

## Paste into Cursor Agent

```text
Read Molly-Cursor-Handoff.md and inspect public/index.html, public/book.css, public/art.js and public/book.js. Run npm test and npm run dev. Use the supplied working app as the visual and behavioural reference. If this is a separate existing app, follow its conventions and integrate the book at an isolated route, keeping unrelated work intact. If this is the extracted standalone project, keep its plain HTML, CSS and JavaScript.

Verify the cover, page turn, redemption, undo and note using the acceptance checks below. Fix any issues you reproduce with the smallest appropriate edits. Preserve the custom SVG art, personal copy, activity quantities, storage order and mobile composition. Keep this local for review. Report the preview URL, changed files and any checks you could not run.
```

## Run locally

Open the extracted Molly-Coupon-Book folder in Cursor. Use Node.js 18 or newer. No dependency installation, build step, API keys or external font service is needed.

```sh
npm test
npm run dev
```

Open [the local preview](http://127.0.0.1:4173/) in a browser. Use responsive mode at 390 × 844 for the primary review. The automated test covers JavaScript syntax, asset delivery and exclusion of project files. Use the interaction checks below for the experience itself.

## The experience

1. **Cover.** Show “Merry Christmas, Molly!” with a coral handwritten name, a little heart, a waving tree and a wrapped present holding hands. Keep the signature “Love, Curt x” beneath the single “Open coupon book” action.
2. **Page turn.** Pivot the cover around its left edge. Keep the reveal short, move focus to “Your coupons” and let “Cover” reverse it. Honour reduced motion.
3. **All four together.** Keep the stacked tickets visible in a single view at typical phone sizes. The entire ticket is tappable. The perforated stub shows how many uses remain. Allow scrolling on shorter screens or with enlarged text.
4. **Ticket details.** The bottom sheet contains the artwork, remaining count, personal promise and one redemption action. Opening or dismissing it costs nothing. Stamp the result, then offer Done and Undo. A used ticket can still be opened to undo a mistake.
5. **A little note.** Keep the envelope within easy reach. It opens Curt’s message independently of coupon use.

| Ticket | Uses | Promise | Drawing |
| --- | ---: | --- | --- |
| The Wave | 1 | One surf session at The Wave in Bristol | Wave and sun |
| Sex shop trip | 1 | A shopping trip together | Bag with a heart |
| A night in the van | 3 | Molly picks each night separately | Camper with a surfboard |
| A game of pool | 3 | One game at a time. Molly breaks. | Cue and 8 ball |

## Art direction

Take the cream paper, dark teal ink and bold rounded type from Boia. Carry over Cabo’s playful faces and small, imperfect pen strokes. Keep the original vector paths and subtle movements. The name draws itself, the characters blink, and the gift bobs. The page should still read clearly with every animation switched off.

| Element | Treatment |
| --- | --- |
| Paper, ink, accent | `#FFF4DF`, `#103C40`, `#F45743` |
| Ticket stock in display order | `#BFE6ED`, `#FFCBC8`, `#FFE099`, `#BCE7D0` |
| Type | Poppins for headings, DM Sans for copy, DM Mono for counts and Caveat for the signature |
| Mobile layout | One column, safe-area padding and large tap targets. Above 540 px, keep the book phone-sized against the patterned surround. |

## Where to edit

- `public/index.html` contains the cover, Molly’s hand-lettered SVG, navigation and dialog shell.
- `public/art.js` draws the cover characters and four ticket illustrations. It must load before `book.js`.
- `public/book.js` contains the four promises in `vouchers`, the personal letter in the `#letter` handler, and the redemption, undo and page-turn logic.
- `public/book.css` controls layout, type, movement and reduced-motion behaviour.
- `public/` also includes all fonts, their licences, the favicon, paper texture and wrapping pattern. Keep relative asset URLs intact.
- `server.mjs` serves the public folder only. `verify.test.mjs` exercises the local server.

## State and privacy

The initial balance is `[1, 1, 3, 3]` under the localStorage key `christmas-for-molly-26-v1`. Voucher order determines both the stored balance and artwork. If you reorder the tickets, migrate existing balances and align the drawings. The total of eight also appears in the summary copy.

Balances belong to one browser profile and origin. Changing domain, clearing site data or opening on another device starts a separate book. No booking, payment or message is sent. Use a fresh browser profile for testing to protect real redemptions.

The hosted preview’s private sign-in is provided by its host. This standalone copy has no authentication. Keep the source private. For a future deployment, serve only `public/` and choose access controls before sharing the personal content. The included Node server listens on loopback by default and reads `HOST` and `PORT` when supplied.

## Acceptance checks

- [ ] At 320 × 650, 390 × 844 and 430 × 920, check for clipped words, overlapping art, horizontal scrolling and unreachable actions. Check phone safe areas and enlarged text.
- [ ] Open the book twice via Cover. Rapid taps must leave one visible page and a working button.
- [ ] Check the initial counts. Open each ticket, dismiss it via Close, backdrop or downward swipe, and confirm the balance stays at eight.
- [ ] Redeem one van night. Confirm two nights and seven total remain after reopening and refreshing. Undo to restore three and eight.
- [ ] Use The Wave once. Confirm its stub reads Used, a second claim is unavailable and undo restores it. Repeat for the shopping trip.
- [ ] Redeem all three pool games individually. Confirm the count stops at zero and the other tickets are unaffected. Undo each redemption.
- [ ] Open and close the note without affecting any count. Confirm keyboard focus returns, Escape works and reduced motion skips the page turn.
- [ ] Check the zero-remaining summary, then discard the test profile. Confirm no external assets or third-party trackers are required.
