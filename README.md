# D’ Joy Plus landing page

built this landing page

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/60c63836-9b78-49f8-8157-774cc7bb1790).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## V2 content and assets

`src/config/site.ts` holds contacts, confirmed pricing, campaign dates (Asia/Kuala_Lumpur), sales policies, preparation steps, certificates, six review records and four portrait video records. Empty company/policy/certificate data must be verified before publication. Prices retain the owner's earlier approval; no gifts, COD or delivery claims are invented.

Asset manifest:

- `morning-green-{640,960,1440}.webp.asset.json`: illustrative light-green drink photo for development review. `heroDrinkColourVerified` must remain false until the owner confirms appearance. Production retains the earlier photo until confirmation.
- `djoy-morning-{640,960,1440}.webp`: original lifestyle image.
- `djoy-hero.jpg.asset.json`: original product photo for final presentation.
- `box-{angle,flat,side}.jpg.asset.json`: original cropped box references.
- `sachet-{pair,closeup}.jpg.asset.json`: original sachet references.
- `life-*.webp`, `pain-*.webp`, `panel-*.webp`: illustrative scenes, not customer endorsements or verified ingredient evidence.

Upload replacement media with Lovable Assets and save the returned `.asset.json` pointer; reference its `.url`. Review slots require the original and approved Mandarin quotes, actual source/date, consent and `published: true`. Do not invent names, ratings, ages or outcomes. Unapproved slots appear only with development labels, never publicly. Portrait videos require MP4/WebM `videoSrc`, `posterSrc` and Mandarin WebVTT `captionSrc`, verified consent and publication approval. Unsupported video-provider page URLs must not be passed to native video controls. Videos are 9:16, contain the full frame, do not autoplay and pause siblings. Keep preparation footage separate.

Hero motion is CSS image drift, not a generated drinking video. The packaging remains in a static lower layer. Pause/resume, offscreen/document-hidden suspension and reduced-motion are supported.

## Existing inquiry integrations

Form success reflects an actual saved lead only. Sheets and staff notifications remain `pending_configuration` until authorized destinations exist. Turnstile code is present but inactive without a site key and securely stored matching secret. Shared submission limits remain pending at the owner's request. Meta is inactive without a valid Pixel ID, requires separate marketing consent, emits one WhatsAppClick per actual anchor click and deduplicates Lead by saved ID; no contact or symptom payloads. PageView must be checked against account restrictions before activation; no Purchase event exists without a transaction. Never put credentials in content configuration.

## Publication checklist

Confirm drink colour, ingredient documentation, legal company details, genuine certificates and reviews, captioned customer/preparation footage, terms and delivery/refund policies. Confirm any changed campaigns before enabling them. Run tests and inspect mobile/desktop controls. Publish only with owner authorization; this update does not deploy the live website.
