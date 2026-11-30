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

The publish workflow (`.github/workflows/snow-lines.yml`) runs when this branch is pushed, and again after the pull request merges. It does two things:

1. **GitHub Pages**, so Chrome can open a link. The repository stays private. GitHub still publishes the page on the public internet; that is how Pages works, and this game has no private data in it. Private repositories can use Pages on GitHub Pro, Team, or Enterprise. GitHub Free only allows Pages for a public repository, so that job fails on the Free plan. Do not make this repository public to get around that.
2. **A release named Snow Lines** (`snow-lines`) with `SnowLines.html`. This works on a private repository without Pages. It needs Actions allowed to write, which is the default unless the repository is set to read-only workflow tokens.

**If the Pages job is green**, on the phone open:

https://knappskog.github.io/sharkmobile/

Then Chrome menu → **Add to Home screen**. Launch Snow Lines from the home screen after that.

**If the Pages job failed**, on the phone, in Chrome, sign in to GitHub and open the [Snow Lines release](https://github.com/knappskog/SharkMobile/releases/tag/snow-lines). Download `SnowLines.html` and open that download in Chrome. It is a web page, not an APK, so Android does not need an unknown-sources install.
