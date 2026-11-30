# Deep Bite

A side-scrolling shark game for phones, in `deep-bite/index.html` (no build step).

- **Drag anywhere** to steer the shark. Health drains as you get hungry, so keep eating.
- **Eat divers** and their air tanks burst into bubbles. Fish are small snacks.
- **Harpoon divers** (red stripes) aim with a red line, then fire. Getting hit costs health.
- **Avoid** rocks, sea mines and jellyfish.

## Play
There is one GitHub Pages site. `pages` is the live tree. `staging` is a preview under `/staging/`.

- Live home: https://knappskog.github.io/SharkMobile/
- Live Deep Bite: https://knappskog.github.io/SharkMobile/deep-bite/
- Live Snow Lines: https://knappskog.github.io/SharkMobile/snow/
- Staging home: https://knappskog.github.io/SharkMobile/staging/
- Staging Deep Bite: https://knappskog.github.io/SharkMobile/staging/deep-bite/
- Staging Snow Lines: https://knappskog.github.io/SharkMobile/staging/snow/

A push to `staging` runs `.github/workflows/snow-lines.yml` from that branch. The workflow checks out both branches and publishes one site: the `pages` branch at the root, and the `staging` branch under `/staging/`. Staging pages show a yellow banner and `STAGING` in the footer, and they send `noindex`.

Try graphics and sound changes on `staging` first. Merging `staging` into `pages` is what makes them live, and only when you ask for that. The same combined workflow file is also on `pages`, so a later push there still publishes `/staging/` beside the live tree. A push to `pages` mints a new live version. A push to `staging` keeps the version already on the live site and only stamps `/staging/`.

The `github-pages` environment must allow the branch that runs the workflow. Today that list is `pages` and `ccr-c8b52221-xjwkov`. A push to `staging` cannot publish until `staging` is added under Settings → Environments → github-pages → Deployment branches and tags.

Open the home page, then add it to the home screen. On iPhone that is Safari → Share → **Add to Home Screen**. On Android it is Chrome → **Add to Home screen**. The icon opens the home page, where you pick a game. Each game has a Games link back. Deep Bite is widest sideways.

# Snow Lines

A second game in `snow/index.html`, also a single file. An old lady clears the driveway with a red petrol snowblower. Deep Bite lives in `deep-bite/index.html`. The site home page is the root `index.html`.

- **Start the engine**: ignition, choke, primer, then drag the pull cord fast. It takes a few pulls.
- **Hold a finger** where she should go. Long straight lines multiply the score up to 5 times.
- **Toys** left in the snow get shredded and sprayed out in their colours.
- **Rocks** snap the shear pin: tighten a new one, then restart the warm engine (no choke).
- **Coffee** refills her energy. If it runs out she has to stop and catch her breath.

Works in portrait or landscape. Hold a finger on the driveway to steer.

## Play Snow Lines

https://knappskog.github.io/sharkmobile/snow/

Live Snow Lines follows the `pages` branch. Preview it at the staging URL above before merging `staging` into `pages`.

Hold a finger where she should walk. Portrait and landscape both work. Games on the title screen goes back to the home page.
