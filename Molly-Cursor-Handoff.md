# Molly Wild Industries™ · Christmas scratch book

## Paste into Cursor Agent

Open this project and run npm test, then npm run dev. Review the Christmas cover, the four scratch panels and the funding card at 320, 390 and 430 px wide. Preserve the personal message, both original SVG logos, the 70% scratch threshold, four-tap option and the saved balances. Keep the fourth gift permanent. Check the amount with Curt before sharing. Leave the app running locally for review.

## What's included

- The Wave in Bristol, a sex shop trip and three individual nights in the van give Molly five redeemable uses.
- The fourth panel reveals a permanent art gift. The first time it opens after unwrapping, the line draws itself and the stamp lands. With reduced motion, the full design appears immediately. Reopening the card never deducts a use or triggers a payment.
- The 1600 × 2400 PNG and 4 × 6 inch PDF in the card folder are ready to share or print. Both show £250.
- The supplied SVGs are preserved as public/molly-wild.svg and public/funky-dragon-labs.svg. Both are designed for dark backgrounds.

## Running and editing

Node 18 or newer is sufficient for the website. No package installation is needed. Open http://127.0.0.1:4173/ after starting the local server.

The draft amount is ART_GIFT_GBP in public/funding.js. The ticket, branded graphic and accessible description use this figure. To refresh the standalone copies after a change, install Inkscape and the included Poppins, DM Sans and Caveat fonts, then run node export-card.cjs. Check the fit if the amount grows to four figures. For the app, the fonts already load from public/.

The cover characters are public/sketch-tree.webp and public/sketch-present.webp. The fourth ticket art is in public/art.js, the personal note is in public/book.js and the gift message is in public/funding.js. The original logos are used as separate SVG resources, so copy the entire public directory when deploying. Hosting access controls are separate from this standalone code.

## State and tests

public/progress.js migrates the first three balances and reveal flags from the previous version on the same browser and origin. It discards the pool balance and starts the art panel hidden. Balances use christmas-for-molly-26-v2. Reveal flags use molly-gift-reveals-v2. The Wrap again button covers all four tickets but never restores a spent coupon. To prepare the same phone after a preview, undo test redemptions, tap Wrap again, then Cover.

Run npm test for scripts, local asset delivery, logo references, amount formatting and migration. Manually check the scratch interaction, keyboard controls, mobile spacing, close and reopen, and reduced motion. No real payment is processed.
