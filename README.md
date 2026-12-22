![Borealis Glass: a pixel landscape crossing from a night aurora into a pink dawn, with the name of the theme over the lake](assets/banner.webp)

# Borealis Glass for Hermes Desktop

A pixel aurora over mountains and a lake, behind your conversations. Mint and blue light under a moon at night, a pink sun on cream paper at dawn. The picture is still, so nothing competes with the text or keeps your graphics card busy.

![Hermes Desktop at night: the aurora glows behind dark ridges, under the conversation](assets/night.webp)

*Night, during a conversation.*

![Hermes Desktop at dawn: pink light, a low sun and green hills behind an empty chat](assets/dawn.webp)

*Dawn, on a new chat. The theme follows the light and dark setting of Hermes.*

## Two themes

| Theme | What you get |
| --- | --- |
| **Borealis Glass** | The landscape, with the full set of details |
| **Borealis Glass Plain** | The same colors and details, without the landscape |

Both share the dithered rules, the checkered marks on tabs, the monospace tab titles, the mint message field and its square button.

![Borealis Glass Plain, night on the left and dawn on the right](assets/plain.webp)

## Install

```bash
hermes plugins install sachabigou/borealis-glass
```

Then, in Hermes Desktop:

1. Open **Capabilities → Plugins**, search for **Borealis Glass**, open it and turn on **Desktop**.
2. Open **Settings → Appearance → Theme** and choose **Borealis Glass** or **Borealis Glass Plain**.

To keep the landscape clear on an empty chat, as in the pictures above, turn off **Intro Splash** under **Settings → Appearance → General**.

You can also copy [`desktop/plugin.js`](desktop/plugin.js) to `~/.hermes/desktop-plugins/borealis-glass/plugin.js`. The app picks it up without a restart.

*Tested with Hermes 1.0.8 on macOS.*

## Both interfaces

The themes work in the classic interface and in the redesigned one, with window glass on or off. With glass on, your desktop shows through behind the landscape.

![The redesigned interface at night, with the landscape running behind every panel](assets/redesign.webp)

## Palette

![Twelve colors dissolving into pixels, six for the night on the left and six for the dawn on the right](assets/palette.webp)

| Color | Night | Dawn | Where you see it |
| --- | --- | --- | --- |
| Background | `#09090e` | `#f2eee4` | Window |
| Text | `#ebeaf4` | `#141118` | Conversations and menus |
| Mint | `#70efc4` | `#0b6f60` | Accent, buttons, labels |
| Blue | `#4fb3e8` | `#1b659c` | Terminal |
| Magenta | `#a892e8` | `#b52f70` | Terminal |
| Gold | `#f2d08a` | `#7d5a00` | Terminal |
| Red | `#ff7f9f` | `#b3264f` | Alerts |

The tests check the contrast of the text on every surface, and on every color of the landscape. If you pick another accent color in the redesigned interface, the themes leave it in place.

## Make it yours

The landscape is drawn by a script, with no source image. Change a seed in [`scripts/sky.mjs`](scripts/sky.mjs) and you get other mountains and another sky.

```bash
npm run sky     # draws the images in src/
npm run build   # puts them in desktop/plugin.js
npm test
```

Colors and styles live in [`src/plugin.js`](src/plugin.js). There is nothing to install: the scripts only use Node.js 22.18 or later.

## Credits

The look follows [Borealis](https://github.com/Adolanium/hermes-borealis) by Adolanium, an animated theme I used and adapted before drawing this one: the pixel landscape, the moon and the dithered details come from that idea. The code, the drawings and the palette of Borealis Glass were made from scratch.

It is not affiliated with Nous Research.

## License

[GNU General Public License v3.0](LICENSE).
