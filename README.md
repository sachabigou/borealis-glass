![Borealis Glass: one aurora crossing from night into dawn, with the name of the theme written across it](assets/banner.webp)

# Borealis Glass for Hermes Desktop

A still aurora behind your conversations. Green and violet light over a blue-black sky at night, washed pigments on pale glass at dawn. Nothing moves, so nothing competes with the text or keeps your graphics card busy.

![Hermes Desktop at night: the aurora runs behind the sidebar and fades under the conversation](assets/night.webp)

*Night, during a conversation. The sky dims under the text and comes back at full strength in the margins.*

![Hermes Desktop at dawn: the same aurora in pale green, lilac and rose behind the welcome screen](assets/dawn.webp)

*Dawn, on a new chat. The theme follows the light and dark setting of Hermes.*

## Install

```bash
hermes plugins install sachabigou/borealis-glass
```

Then, in Hermes Desktop:

1. Open **Capabilities → Plugins** and turn on **Borealis Glass**. Click **Rescan** if it is not listed yet.
2. Open **Settings → Appearance** and choose **Borealis Glass**.

You can also copy [`desktop/plugin.js`](desktop/plugin.js) to `~/.hermes/desktop-plugins/borealis-glass/plugin.js`. The app picks it up without a restart.

*Tested with Hermes 1.0.8 on macOS.*

## Two interfaces, with or without glass

| | Window glass off | Window glass on |
| --- | --- | --- |
| Redesigned interface | Aurora in the whole window | Aurora over your desktop |
| Classic interface | Colors only | Aurora over your desktop |

In the classic interface, the sky needs window glass: under **Settings → Appearance → Window Translucency**, choose **Glass** and set **Tint** to 1 or more.

![The classic interface at night, with window glass on](assets/classic.webp)

## Palette

![Twelve colors drawn as rays of light, six for the night on the left and six for the dawn on the right](assets/palette.webp)

| Color | Night | Dawn | Where you see it |
| --- | --- | --- | --- |
| Background | `#0a1218` | `#f1f5f6` | Window |
| Text | `#e2edec` | `#07161c` | Conversations and menus |
| Green | `#5fe0ae` | `#0b7558` | Accent, buttons, badges |
| Violet | `#a493ff` | `#5d4cc2` | Active message field |
| Cyan | `#5fd2dc` | `#0a6f80` | Terminal |
| Blue | `#7db8ff` | `#1f63b0` | Terminal |
| Rose | `#f27a9b` | `#b3264f` | Alerts |
| Gold | `#f0cb84` | `#7d5a00` | Terminal |

The tests check that text reaches a contrast of 4.5:1 on the surfaces of both palettes. If you pick another accent color in Hermes, the theme leaves it in place.

## Make it yours

The aurora is drawn by a script, with no source image. Change a seed in [`scripts/sky.mjs`](scripts/sky.mjs) and you get another sky.

```bash
npm run sky     # draws src/night.webp and src/dawn.webp, needs cwebp
npm run build   # puts them in desktop/plugin.js
npm test
```

Colors and styles live in [`src/plugin.js`](src/plugin.js). There is nothing to install: the scripts only use Node.js 22.18 or later.

## Credits

The idea of an aurora behind Hermes comes from [Borealis](https://github.com/Adolanium/hermes-borealis) by Adolanium, an animated theme I used and adapted before drawing this one. Borealis Glass is an independent project: its sky, palette and code were made from scratch and share nothing with it.

It is not affiliated with Nous Research.

## License

[GNU General Public License v3.0](LICENSE).
