# Deep Bite

A side-scrolling shark game for phones, in `deep-bite/index.html` (no build step).

- **Drag anywhere** to steer the shark. Health drains as you get hungry, so keep eating.
- **Eat divers** and their air tanks burst into bubbles. Fish are small snacks.
- **Harpoon divers** (red stripes) aim with a red line, then fire. Getting hit costs health.
- **Avoid** rocks, sea mines and jellyfish.

## Play
Pushing the `pages` branch publishes the site.

- Home: https://knappskog.github.io/sharkmobile/
- Deep Bite: https://knappskog.github.io/sharkmobile/deep-bite/
- Snow Lines: https://knappskog.github.io/sharkmobile/snow/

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

The `pages` branch is what gets published. Every push to `pages` runs `.github/workflows/snow-lines.yml` and deploys the home page and both games. Merging other branches does not publish until those commits are also on `pages`.

Hold a finger where she should walk. Portrait and landscape both work. Games on the title screen goes back to the home page.
