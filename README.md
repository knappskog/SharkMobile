# Deep Bite

A side-scrolling shark game for phones, in a single `index.html` (no build step).

- **Drag anywhere** to steer the shark. Health drains as you get hungry, so keep eating.
- **Eat divers** and their air tanks burst into bubbles. Fish are small snacks.
- **Harpoon divers** (red stripes) aim with a red line, then fire. Getting hit costs health.
- **Avoid** rocks, sea mines and jellyfish.

## Play
Pushing the `pages` branch publishes both games.

- Deep Bite: https://knappskog.github.io/sharkmobile/
- Snow Lines: https://knappskog.github.io/sharkmobile/snow/

On Android, open the game in Chrome and use the menu's **Add to Home screen**. On iPhone, open it in Safari, tap Share, then **Add to Home Screen**. Landscape gives Deep Bite the widest view.

# Snow Lines

A second game in `snow/index.html`, also a single file. An old lady clears the driveway with a red petrol snowblower.

- **Start the engine**: ignition, choke, primer, then drag the pull cord fast. It takes a few pulls.
- **Hold a finger** where she should go. Long straight lines multiply the score up to 5 times.
- **Toys** left in the snow get shredded and sprayed out in their colours.
- **Rocks** snap the shear pin: tighten a new one, then restart the warm engine (no choke).
- **Coffee** refills her energy. If it runs out she has to stop and catch her breath.

Works in portrait or landscape. Hold a finger on the driveway to steer.

## Play Snow Lines

https://knappskog.github.io/sharkmobile/snow/

The `pages` branch is what gets published. Every push to `pages` runs `.github/workflows/snow-lines.yml` and deploys both games. Merging other branches does not publish until those commits are also on `pages`.

On iPhone, open that link in Safari, tap Share, then **Add to Home Screen**. On Android, open it in Chrome and use **Add to Home screen**. The game works in portrait and landscape. Hold a finger where she should walk.
