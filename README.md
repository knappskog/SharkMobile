# Deep Bite

A side-scrolling shark game for phones, in a single `index.html` (no build step).

- **Drag anywhere** to steer the shark. Health drains as you get hungry, so keep eating.
- **Eat divers** and their air tanks burst into bubbles. Fish are small snacks.
- **Harpoon divers** (red stripes) aim with a red line, then fire. Getting hit costs health.
- **Avoid** rocks, sea mines and jellyfish.

## Play on Android
Open `index.html` in Chrome (for example via GitHub Pages), then use the menu's
**Add to Home screen** to launch it like an app. Landscape gives the widest view.

# Snow Lines

A second game in `snow/index.html`, also a single file. An old lady clears the driveway with a red petrol snowblower.

- **Start the engine**: ignition, choke, primer, then drag the pull cord fast. It takes a few pulls.
- **Hold a finger** where she should go. Long straight lines multiply the score up to 5 times.
- **Toys** left in the snow get shredded and sprayed out in their colours.
- **Rocks** snap the shear pin: tighten a new one, then restart the warm engine (no choke).
- **Coffee** refills her energy. If it runs out she has to stop and catch her breath.

Works in portrait or landscape. Hold a finger on the driveway to steer.

## Play Snow Lines on Android

The game is the single page in `snow/`. Nothing to compile.

The publish workflow (`.github/workflows/snow-lines.yml`) runs on this branch and again after the pull request merges.

**Play it from the release.** That already works, and the repository stays private. On the phone, in Chrome, sign in to GitHub and open the [Snow Lines release](https://github.com/knappskog/SharkMobile/releases/tag/snow-lines). Download `SnowLines.html` and open that download in Chrome. It is a web page, not an APK, so Android does not need an unknown-sources install.

**GitHub Pages did not publish.** The deploy API returned 404: Pages is not enabled for this private repository. GitHub Free cannot enable Pages unless the repository is public. Do not make it public. On GitHub Pro, Team, or Enterprise, set Settings → Pages → Source to GitHub Actions and re-run **Publish Snow Lines**. The URL would then be https://knappskog.github.io/sharkmobile/ (the page is public even though the repo is private; that is how Pages works). Chrome menu → **Add to Home screen** installs it full screen.
