# ILLIT Dream Letter

An unofficial, fan-made ILLIT site: a soft white, dreamcore letter for GLLIT. Made with plain HTML, CSS and JavaScript.

Live site: https://mikey-0000.github.io/ILLIT/

## What's inside
- **Envelope intro:** a winged letter floats in the clouds; tap its heart seal and the letter rises out before it flies away (once per visit)
- **Magnetic hearts:** pink, blue and lilac hearts in the hero drift towards your cursor or finger like magnets
- **Dream hero:** the official white concept photo under a glowing halo, with flapping angel wings
- **Members:** squishy photo bubbles linking to a page for each member (`yunah.html`, `minju.html`, `moka.html`, `wonhee.html`, `iroha.html`), each with her own holder and a fan of her photocards
- **Photocard holder:** a lace holder with fluffy heart wings, pearls, little angel wings and a satin bow, hanging on a ball chain. Drag it, tap it or scroll past and it sways; pick a member to slide her card in
- **Dream packs:** tear open one pack or five at once to pull from 55 photocards (real photos plus official concept cards): dreamy, holo or a rare golden-halo angel card
- **Binder:** tabs for each member and for concept cards; every card you pull is saved in your binder (in your own browser). Tap a card to tilt it in the light and flip it over
- **Squishy mochi:** press and hold to squish it; it keeps count and changes colour for each member
- **Albums:** official covers from Super Real Me to Break Even; tap one to flip it to its tracklist
- **Lightstick:** the official ILLIT lightstick is the mouse cursor, with a glow on its dome. In the lightstick section you wave it over a night stage, tap the dome or the swatches to change colour (pink, lilac, sky, mint, butter, aurora), and wave hard to fill GLLIT power and set off a fanchant. Concert mode darkens the whole page and your lightstick becomes the spotlight
- **Glossy stickers:** jelly hearts, a sleepy moon and a smiling star with shine and shadow. Click stickers to spin them and click the wings to make them flap and shed feathers
- **Transform:** tap the floating winged lightstick (or the ✧ transform pill) and the official lightstick rises, unfolds little angel wings, glows and sends rings of light out, with orbiting sparkles, floating hearts and a bouncy title, then switches the site into a rainbow magical mode. Press again to change back
- **Stamp book:** 15 stamps to collect, one hidden in each toy (bubbles, fanchant, packs, jukebox, wishes, mochi, member pages and more)
- **Decorate a polaroid:** open any dream photo and press ✿ Decorate to add stickers, write a caption and save it as a picture
- **Dream jukebox:** every album and Japanese single in an official Spotify player, with a spinning CD of the cover and floating notes while music plays. Each album card has a ▶ listen button. No audio files are hosted here
- **Dream photos:** washi-taped polaroids of official concept photos and group photos, with filters, a full-size viewer and credits (now including GRWM, Toki Yo Tomare, STAR BOMB, Armor, FREE RIDER and BREAK EVEN "BURNING" sets)
- **Sleepy mode:** a moon button turns the sky into a lilac starry night (remembered in your browser)
- **Soap bubbles:** iridescent bubbles float up the page; tap to pop them
- **Dreamcore sky:** a pastel blue sky with drifting clouds, twinkling stars, a unicorn flying past and a soft checkerboard floor, inspired by the SUPER ME concept
- **Wish jar:** type a wish and it flies into the jar as a star (saved in your own browser)
- **Music box:** tap it and the lid opens, the winged lightstick twirls and ILLIT's "Magnetic" plays through the official Spotify embed. While it plays, every lightstick on the page pulses on the song's 131 BPM beat. You can also play your own MP3
- **Dream capsule:** a capsule machine with angel wings. Twist the knob for a random concept photo, a little fortune and a lucky colour. Every photo you pull goes into a capsule album, era by era, and you can save (or share, on phones) your fortune as a card picture with the mikey0000 watermark
- **Dream road:** a timeline of every release from debut to now, with covers, lead singles, era photos and a button that plays each one in the jukebox
- **Dream calendar:** countdowns to each member's birthday and ILLIT's debut anniversary (25 March), with a celebration on the day
- Everything soft is jelly: buttons, bubbles, covers and cards squash and wobble when you press them
- Falling angel feathers, sparkle and heart bursts on every tap, a star trail, and a glowing angel-cat that follows your cursor (inspired by the bomb cover)

## Adding more concept photos
Save the photo in `images/concepts/` and a small copy (460px on the short side) with the same name in `images/thumbs/`, then add a line to the `PHOTOS` list at the top of `script.js`, for example:

```js
{ src: "images/concepts/my-world.jpg", cap: "My World", cr: "Official concept photo © BELIFT LAB", r: 2 },
```

## Credits
- Album covers and concept photos © BELIFT LAB, shared for non-commercial fan use.
- Lightstick (`images/lightstick/`): cut out from a product photo of ILLIT's official lightstick (revealed February 2025), © BELIFT LAB.
- Member photos and photocards in `images/members/`, via Wikimedia Commons:
  - TV10 (CC BY 3.0): yunah-1, minju-2, wonhee-2, wonhee-4
  - 티비텐 (CC BY 3.0): yunah-4
  - 티비텐 TV10 (CC BY 4.0): moka-2
  - theMEGASTUDY (CC BY 4.0): yunah-2, minju-4, moka-3, wonhee-3, iroha-1
  - K-POPIT 케이팝잇 (CC BY 4.0): yunah-3, minju-1, minju-3, minju-5, minju-6, minju-7, moka-1, moka-4, moka-5, moka-6, moka-7, wonhee-1, wonhee-5, wonhee-6, wonhee-7, iroha-2, iroha-3
- Concept cards (`images/concepts/<member>-c1…c6.jpg`) and group concept photos (`ily-group-*`, `srm-group-*`, `white-room.jpg`): official photos © BELIFT LAB, shared for non-commercial fan use. Member labels for c1–c5 follow the kprofiles concept photo archive; SUPER ME (`superme-*`, `wonhee-c6`, `iroha-c6`), I'LL LIKE YOU TO/WITH/BETWEEN (`ily-to-*`, `ily-with-*`, `ily-between-*`) and bomb (`bomb-*`, `bomb-magic-*`, `bomb-star-*`) photos, Toki Yo Tomare (`toki-night-*`, `toki-home-*`), I Got Your Back (`igy-armor-*`) and MAMIHLAPINATAPAI (`mami-free-*`) photos come from THE FIRST TIMES news articles, which name each version.
- Japanese single covers (`images/covers/toki-yo-tomare.jpg`, `i-got-your-back.jpg`) © BELIFT LAB, via Spotify.
- `group-jan2026.jpg`: TV10, CC BY 4.0; `group-canadagoose.jpg` and `group-commute.jpg`: 티비텐, CC BY 3.0, via Wikimedia Commons.
- `group2.jpg` and `magnetic-musicbank.jpg`: K-POPIT 케이팝잇, CC BY 3.0, via Wikimedia Commons.
- `magnetic-showcase.jpg`: TV10, CC BY 3.0; `group.jpg`: TV10, CC BY 4.0, via Wikimedia Commons.
- Release facts and tracklists follow Wikipedia. Member colours are fan picks.

Not affiliated with ILLIT, BELIFT LAB or HYBE.
