# Team photos — what is live now, and what to shoot

Written 7 December 2026.

---

## 1. First: one of the three photos already on the site is a holiday snapshot

The audit found seven people without a photo. The more urgent problem turned out to be the
three who have one.

| Person | File on Cloudinary | Size | State |
|---|---|---|---|
| Liam Dillon | `Screenshot_2025-10-09_at_11.24.44_PM_vxwyr2.png` | 992 × 1374 | Proper studio portrait, grey backdrop. Good. Saved as a **screenshot**, so it is a re-capture of something else — the original will be sharper |
| Alex Martishyn | `09738F7C-…_y4vmko.jpg` | **640 × 640** | Proper studio portrait, but square and three times too small for the slot. Upscaled by the browser on every retina screen |
| Nick Fedele | `IMG_1095_ptva4x.jpg` | 1200 × 1600 | **A photograph of him on a boat holding a salmon**, in a hoodie, overcast sky, cooler box in frame |

Nick's is not a borderline case. He is the Account Manager — the first call on a
maintenance programme or a quote — and `src/components/TeamSection.tsx` hard-codes him as
one of the three faces on the **home page**:

```ts
const featured = ['Nick Fedele', 'Alex Martishyn', 'Liam Dillon']
```

So the home page of a mechanical contractor bidding institutional work currently leads with
a fishing photo. That is the single highest-value image fix on the whole site, and it costs
one phone photo against a plain wall.

---

## 2. Alex's photo — fixed already, needs uploading

The original is on this machine:

```
~/Documents/Personal/My/Работа и резюме/logo/Online-BC-Headshots-March-2024_0007_…_headshot_Image.jpg
```

2000 × 2000, from the Online BC Headshots session of March 2024 — the same session the site
photo came from, but a different and better frame for this slot (head and shoulders, grey
backdrop, no crossed arms).

I have cropped it to **1600 × 2000 (4:5)**, which is exactly the shape the card renders, and
sent it to you alongside this file. Upload that to Cloudinary as
`allied/team/alex-martishyn.jpg` and give me the URL — it is a one-line edit in
`src/data/team.json`.

---

## 3. Liam's photo — ask him for the original

The file is a screenshot, which means somewhere there is a real export of that portrait at
full size. One message to Liam. If it does not exist, what is live is acceptable and can
stay until the group shoot.

---

## 4. The seven with no photo

| Person | Role |
|---|---|
| Lance Clarke | President & Owner |
| Barry Wajzer | Co-owner and Principal |
| Kyle Ellis | Plumbing Division Manager |
| Allan McDonald | Project Foreman |
| Hugh Petticrew | Site Foreperson, HVAC |
| George Tsigov | Project Foreman |
| Arshia Khoshkoo | HVAC & Plumbing Accounting Manager |

I searched the whole archive for existing portraits of them. There are none.

The folder `ALLIED OVERVIEW/Corporate Organization and Management Structure/CV/` looks
promising — it holds `Lance Clarke.jpg`, `Kyle Ellis.jpg`, `Allan McDonald.jpg`,
`George Tsigov.jpg`, all 1545 × 2000 and all saved January 2025 — but every one of them is a
**résumé page rendered as a JPG**, not a photograph of the person. Same files appear under
`7 - PROJECTS/Arshia/…` and in the Capilano Birch tender submission. There is nothing else:
no headshot folder, no marketing folder, nothing under OneDrive.

So all seven have to be taken. The good news is that the bar is low and you can clear it in
one session.

> **Updated 10 December 2026 — five, not seven.** Hugh Petticrew and George Tsigov have come
> off the team page. Allied's organisational chart of 9 December 2026 does not carry either
> of them, and Allied confirmed they should go, so nobody should be booked for a portrait on
> the strength of the table above. Three of the remaining titles changed the same day: Kyle
> Ellis is Island Manager, Liam Dillon is Senior Project Manager, Alex Martishyn is Projects
> Division Manager. The table is left as the 7 December record rather than rewritten over.

### The shoot — twenty minutes, one phone

**Setup.** One wall, one light source, everybody in front of it. A north-facing window, an
open roller door on an overcast day, or the shaded side of the building. Not direct sun —
it puts hard shadows in the eye sockets. Not the fluorescent light of the shop, it goes
green.

**Position.** Subject a metre or more clear of the wall, so the background falls out of
focus and they do not cast a shadow onto it. Phone at the subject's eye height, not above
and not below. Arm's length plus a bit — about 1.5 m — then use 2× zoom rather than stepping
closer, which is what keeps faces from distorting.

**Frame.** Portrait orientation. Head and upper chest. Eyes about a third of the way down
the frame. Leave room above the head and at the sides — the card crops to 4:5 and the home
page grid crops again, so a tight frame loses the top of the head.

**Mode.** Portrait mode is fine if the phone has it; check the edge of the hair afterwards,
it is where that mode fails. Three or four frames each — people blink.

**Consistency is the whole point.** The ten of them appear as a grid. Same wall, same light,
same distance, same height for all seven, and they read as one company. Shot in seven
different places over seven weeks, they read as a collage. Twenty minutes on one afternoon
beats any amount of retouching afterwards.

**Dress.** Whatever they actually wear. A site foreperson in a hi-vis or a work shirt is
more convincing on this site than a foreperson in a blazer. Just not all ten in different
registers.

### Spec

| | |
|---|---|
| Aspect | **4:5** portrait (crop to this before upload) |
| Upload size | **1600 × 2000** minimum |
| Why | The card is `aspect-ratio: 4/5` and Cloudinary serves up to `w_1200`; below 1200 px wide it is visibly soft on a retina screen |
| Crop | `object-fit: cover` with `object-top` — the top of the frame is what survives, the bottom gets cut |
| Format | JPG |

The three existing photos are the reference for framing — match Liam's and Alex's distance
and crop and the grid will hold together.

### Processing

Exposure and white balance in Photos or Lightroom, ten seconds each. **Do not run portraits
through ChatGPT to "enhance" them** — it regenerates the image, and a regenerated face under
a real colleague's name on a company page is the worst thing on this list. If you want the
lighting evened out, the prompt in `docs/image-sources-and-prompts-2026-12-07.md` §5e is written to forbid any change to
the face, and you still check the result against the original before using it.

---

## 5. What happens on the site when the photos land

- **`/team`** sorts everyone with a photo first (`src/pages/Team.tsx:21`), so the page
  already degrades gracefully: three photo cards, then seven text-only ones. Once all ten
  have a photo the sort stops mattering and the grid is uniform.
- **Home page** shows the hard-coded trio. Worth revisiting once there are ten photos — the
  three who represent Allied to a first-time visitor probably are not the same three who
  happen to have had a photo in October 2025.
- I fixed one thing already: the `/team` image carried `height={600}` against a 4:5 card
  (`src/pages/Team.tsx`). It is `height={750}` now, matching the home page and the real
  shape.

### The edit, once you have the files

Upload to Cloudinary under `allied/team/<firstname>-<lastname>.jpg`, send me the URLs, and I
set `image` in `src/data/team.json` for each person and run the tests. Ten minutes.
