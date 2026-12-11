# Images the site needs — list, sources and prompts

Written 7 December 2026, from an audit of `src/data/*.json`, the page components, and
the Allied Dropbox archive.

This covers the **project covers, team portraits and article headers** — the slots that
depict real work and real people. For the slots that illustrate a kind of work rather than
an instance of it (service pages, home hero, approach cards, page heroes, the
call-to-action band), the generated-image prompts in
[`docs/image-shot-list-and-prompts.md`](image-shot-list-and-prompts.md) still stand; that
page has been amended to point here for everything below.

---

## 0. The headline: you do not need to generate project photos

The archive holds **27,291 photographs** under
`Allied PH&AC Dropbox/Allied PH&AC Team Folder/7 - PROJECTS/`, spread across
**300 project folders**. Of the 35 projects with a page on the site, **30 have their own
photo folder** — Collingwood has 329, Crosstown 369, Capilano Birch 297, Signal Hill 266,
Jervis 275, Halifax 403, Ridgeview 131, Nestor 129, West 5th 160.

So the work here is **selecting and cleaning**, not inventing. A filter pass on a real
photo of the real plant is honest. A generated image presented as that building is not —
see §6.

The problem the audit actually found is not "missing images". It is **reuse**:

| Image | Used on | How many projects |
|---|---|---|
| `2025-10-09_21.39.57_tne1oo.jpg` | hillcrest, haro, haro-1175, belgravia, dominion, park-metrotown, apartment-retrofits | **7** |
| `10_kubptf.png` | capilano-birch, capilano-alder, howe-sound, myrtle-philip, haro-1501, dunbar | **6** |
| `3_gk4dl8.png` | west-5th, garibaldi, crosstown-phase-2, kumsheen, sd48-office | **5** |
| `Allied_1_n00b0m.png` | collingwood, herbert-spencer, halifax-7360, stoney-creek | **4** |
| `1_tc9jiy.png` | chesterfield, signal-hill, west-van-secondary, downtown-boosters | **4** |
| `123_clbeb3.png` | crosstown, ridgeview, nestor | 3 |
| `2025-10-09_21.40.08_wxp8bk.jpg` | glenayre, leigh, maple-creek | 3 |
| `14_urnogx.png` | herbert-spencer-ashp, miller-park, jervis | 3 |

**Eight images across thirty-five projects.** A middle school in Coquitlam and six
residential towers share one thumbnail. Every project caption already says "Illustrative
image from the Allied mechanical services media set", so nothing on the site is a lie —
but a bid-list reader who opens three project pages sees the same picture three times,
and that is what it costs.

Nothing on the site publishes a dollar figure, and that stays true. No image should carry
a contract value, a price, or a client's internal document in frame.

---

## 1. Project covers — 35 images, with the folder each one comes from

Paths below are relative to
`~/Allied PH&AC Dropbox/Allied PH&AC Team Folder/7 - PROJECTS/`.
The "Look for" column is what makes a good cover for that page specifically.

### Schools (the pages the school boards read)

| Project page | Archive folder | Photos | Look for |
|---|---|---|---|
| `crosstown` | `4-Projects - On going/SD39 - Crosstown Elementary WO 39429` | 293 | Finished plant room, phase 1 — new boilers in place, piping tidy |
| `crosstown-phase-2` | `4-Projects - On going/SD39 (VSB) - Crosstown Elementary HVAC Upgrade Phase 2 WO 41468` | 76 | Must differ visibly from phase 1 — rooftop or AHU work, not the same boiler wall |
| `collingwood` | `4-Projects - On going/Collingwood Parent Wing Cooling Upgrade Phase I & II` | 329 | Cooling equipment or the new AHU; the best-lit of the 329 |
| `nestor` | `4-Projects - On going/SD43 (Coquitlam) - Nestor Elementary BPU WO 41170` | 129 | Completed boiler plant, wide enough to read the whole room |
| `glenayre` | `4-Projects - On going/SD43 (Coquitlam) - Glenayre Elementary DDC & BPU WO 41182` | 68 | DDC panel **or** boilers — the DDC panel would be the only controls shot on the site |
| `herbert-spencer-ashp` | `4-Projects - On going/SD40 - Herbert Spencer Elementary - ASHP Upgrade Phase 1` | 125 | Air-source heat pumps outdoors — the one project that can show ASHP hardware |
| `herbert-spencer` | `5-Projects - Complete/2- PRE-2022/Herbert Spencer Elementary` | 22 | Condensing boilers (2019 job) — keep distinct from the ASHP page above |
| `hillcrest` | `5-Projects - Complete/7-2026/SD43 - Hillcrest Middle HVAC Upgrade Phase 2` | 113 | Phase 2 HVAC work. **Highest priority** — this page currently shows a residential tower photo |
| `maple-creek` | `5-Projects - Complete/6-2025/Maple Creek Middle School - BPU` | 34 | Boiler plant. Heating-season swap — a photo with the old plant still visible tells that story |
| `stoney-creek` | `5-Projects - Complete/5-2024/Stoney Creek School - Heating Plant Replacement Project` | 42 | Finished heating plant |
| `kumsheen` | `5-Projects - Complete/5-2024/Kumsheen School - SD74 - HVAC Upgrade` (18) + `6-Projects - Lost/SD74 - Kumsheen HVAC Upgrade Ph 2` (89) | 108 | Remote site — a shot showing the building in the Lytton landscape sells the remoteness story |
| `ridgeview` | `5-Projects - Complete/2- PRE-2022/Ridgeview Elementary` (48) + `Ridgeview Phase 2` (83) | 131 | Phase 2 HVAC, 2020 |
| `leigh` | `5-Projects - Complete/2- PRE-2022/Leigh Elementary School` | 45 | Boiler upgrade |
| `miller-park` | `5-Projects - Complete/2- PRE-2022/Miller Park Elementary` | 60 | — |
| `west-van-secondary` | `5-Projects - Complete/2- PRE-2022/WVSS Gym - boiler` (36) + `WVSS South Cafe - boiler` (29) | 117 | Page is about acid-waste neutralisation — check whether any of the 117 shows that work; if not, a plumbing/pipework shot from WVSS is still the right building |
| `signal-hill` | `5-Projects - Complete/2- PRE-2022/Signal Hill Well System` (45) + `Signal Hill BPU` (140) | 266 | **Well system** folder, not the boiler folder — the page is about the well water system |
| `garibaldi` | `5-Projects - Complete/1-Completed Shared Folders/Garibaldi Secondary School - Theatre RTU Upgrade` | 66 | ⚠️ The site page is **Garibaldi Highlands Elementary**, the folder is **Garibaldi Secondary**. Different school. Check before using |
| `howe-sound` | `5-Projects - Complete/SD48 - Howe Sound Secondary - Library HVAC Renovation` (2) + `6-Projects - Lost/8- Howe Sound - DHW/3-Site Pictures` (8) | 10 | Thin. The site page is the 2019 boiler plant; neither folder is that job. Shoot or accept a generic |
| `myrtle-philip` | `5-Projects - Complete/2- PRE-2022/Myrtle Philip - HWT` | 9 | Thin — 9 photos, check if any is usable |
| `sd48-office` | — | **0** | No photos. Generic, or shoot on the next Squamish visit |

### Strata, rental and commercial

| Project page | Archive folder | Photos | Look for |
|---|---|---|---|
| `capilano-birch` | `4-Projects - On going/Cap U - Birch Building Chiller Replacement` | 297 | **Chiller** — the only chiller job on the site, and the rooftop landing is the strongest image Allied has |
| `west-5th` | `4-Projects - On going/VPD ICBC 456 W 5th Ave - Boiler Replacement WO 41389` | 157 | Boiler replacement. Nothing identifying VPD/ICBC security in frame |
| `halifax-7360` | `5-Projects - Complete/5-2024/7360 Halifax - Heating Boiler Replacement` (54) + `6-2025/7360 and 7376 Halifax-Riser Valve Replacement` (167) | 403 | Boiler replacement folder — the riser-valve job is a different scope |
| `jervis` | `5-Projects - Complete/6-2025/945 Jervis - Heating, DHW & MUA Upgrade` | 57 | 945 Jervis only. (`1005 Jervis`, 61 photos, is a different building) |
| `belgravia` | `5-Projects - Complete/Belgravia Mechanical Upgrade - Stage 2` | 90 | Stage 2 mechanical |
| `park-metrotown` | `2-Projects - Tender Stage/Park View Tower - Mechanical Upgrade` | 118 | ⚠️ Tender stage, and the page is "A Burnaby High Rise — Domestic Hot Water Plant". Confirm it is the same building before using |
| `downtown-boosters` | `5-Projects - Complete/2- PRE-2022/Bentall - Booster Pump` (5) + `6-Projects - Lost/1651 Harwood - Booster Pump & MUA-1` (97) | 114 | The page covers three towers and names none. A booster pump skid, cropped so the building is not identifiable |
| `dunbar` | `5-Projects - Complete/2- PRE-2022/Dunbar Community Boiler Retro` | 6 | Thin — 6 photos |
| `haro` (1755) | `5-Projects - Complete/2- PRE-2022/1755 Haro` | 49 | — |
| `haro-1501` | `5-Projects - Complete/2- PRE-2022/1501 Haro Pump` | 2 | Nearly nothing |
| `haro-1175` | `5-Projects - Complete/6-2025/1175 Haro St - Boiler & GAHP Upgrade` | 1 | Nearly nothing. GAHP is unusual hardware — worth a visit to photograph |
| `dominion` | `5-Projects - Complete/1-Dominion 500 Royal Avenue Boilers replaced/9-Boiler + Equipment Details` | 10 | Thin |
| `capilano-alder` | — | **0** | No Alder Building folder found. `Cap U - Cedar Building BPU` (44) is a different building |
| `chesterfield` | — | **0** | Domestic water repipe, no folder. Generic repipe photo, or shoot |
| `apartment-retrofits` | — | **0** | Correctly generic — the page is about a group of buildings, not one job |

**Priority order if you do this in batches:**

1. `hillcrest`, `capilano-birch`, `collingwood`, `crosstown`, `nestor` — most photos available, biggest pages
2. The rest of the schools — these are the pages school boards open from a bid list
3. Strata and rental
4. The five with no archive folder (generic stays, honestly captioned)

---

## 2. Team portraits — 7 of 10 people have no photo

| Person | Role | Photo |
|---|---|---|
| Liam Dillon | Projects Division Manager | ✅ on site |
| Alex Martishyn | Project Manager and Estimator | ✅ on site |
| Nick Fedele | Account Manager | ✅ on site |
| **Lance Clarke** | President & Owner | ❌ |
| **Barry Wajzer** | Co-owner and Principal | ❌ |
| **Kyle Ellis** | Plumbing Division Manager | ❌ |
| **Allan McDonald** | Project Foreman | ❌ |
| **Hugh Petticrew** | Site Foreperson, HVAC | ❌ |
| **George Tsigov** | Project Foreman | ❌ |
| **Arshia Khoshkoo** | HVAC & Plumbing Accounting Manager | ❌ |

I checked the archive for existing portraits. The folder
`ALLIED OVERVIEW/Corporate Organization and Management Structure/CV/` holds
`Lance Clarke.jpg`, `Kyle Ellis.jpg`, `Allan McDonald.jpg`, `George Tsigov.jpg`,
`Alex Martishyn.jpg`, `Liam Dillon.jpg` — all 1545 × 2000, all saved January 2025. **They
are résumé pages rendered as JPG, not portraits.** There are no staff photographs in the
archive.

> **Updated 10 December 2026.** Hugh Petticrew and George Tsigov are no longer on the team
> page — Allied's organisational chart of 9 December 2026 does not carry them — so two of the
> seven ❌ rows above no longer need a photograph. Kyle Ellis is now Island Manager, Liam
> Dillon Senior Project Manager and Alex Martishyn Projects Division Manager; the table keeps
> the titles as they stood on 7 December.

So all seven need to be taken. They do not need a studio: a phone, a north-facing window
or an overcast doorway, and the shop wall or a plant room behind. One session, seven
people, twenty minutes.

**Shoot spec:** portrait orientation, 4:5, head and upper chest, eyes about a third down
the frame, subject a metre clear of the wall so the background goes soft. Same wall and
same light for all seven so the grid reads as one set — the three existing photos are the
reference to match.

**The site renders these at `width={600} height={750}`** in a card with
`aspect-ratio: 4/5`, upscaled by Cloudinary to `w_1200`. Anything under 1200 px wide will
look soft on a retina screen.

---

## 3. Articles — 14 of 24 on a placeholder

Ten articles carry a real image (all reused from the same eight files). These fourteen
render `/images/article-placeholder.svg`:

| Slug | Suggested subject |
|---|---|
| `boiler-replacement-or-repair` | An old sectional boiler next to its replacement |
| `controls-boiler-plant-coordination` | A DDC panel, door open, wiring visible → **Glenayre** has these |
| `hydronic-heating-domestic-hot-water` | Two plants side by side, or a heat exchanger |
| `mechanical-career-paths` | An apprentice and a journeyperson working together |
| `preparing-chiller-replacement` | **Capilano Birch** chiller landing, 297 photos to pick from |
| `school-heat-pump-upgrade-discussion` | **Herbert Spencer** ASHP units outdoors |
| `testing-balancing-programme` | A balancing valve with a gauge on it |
| `working-in-schools-coordination` | An empty school corridor with hoarding — no students in frame |
| `rooftop-chiller-downtown-vancouver` | A crane lift, rooftop. Highest-impact image on the whole site if one exists |
| `school-air-source-heat-pump-conversion` | Herbert Spencer ASHP again, different angle |
| `working-in-occupied-schools-and-buildings` | Hoarding, signage, a protected corridor |
| `commissioning-and-handover` | O&M manuals on a bench next to the commissioned plant |
| `condensing-boiler-efficiency-older-buildings` | A condensate drain, or a return-temperature gauge |
| `strata-boiler-replacement-planning` | **Belgravia** or **Dominion** boiler plant |

Nine of the fourteen can be filled from folders listed in §1 without a single new
photograph.

---

## 4. Sizes — what each slot actually renders at

Upload at **2000 px on the long side**. Cloudinary does the rest
(`f_auto,q_auto,c_limit,w_1200` plus the responsive candidates).

| Slot | Aspect | Rendered attrs | Served widths |
|---|---|---|---|
| Home hero carousel (4 slides) | **8:5** | 1600 × 1000, `sizes="100vw"` | 640, 1024 |
| Service page hero | **16:9** | full-bleed, 44–58 vh | 1200 |
| Project card, `/projects` | **3:2** | 900 × 600, card 240 px tall | 320, 480, 640, 960 |
| Project rail, home page | **4:3** | 900 × 675, card 340 px | 768 |
| Project detail figure | **5:4** | 1000 × 800 | 1200 |
| Team portrait | **4:5** | 600 × 750, card `aspect-ratio 4/5` | 768 → 1200 |
| Article header | **16:9** | 1200 × 675 | 1200 |
| Services card | 16:9 | 208 px tall | 1200 |
| Contact page hero | 3:2 | 1200 × 800 | 1200 |

Everything is `object-fit: cover`, so the **centre** of the frame survives and the edges
get cropped. Leave headroom: a boiler that fills the frame edge-to-edge loses its top in a
3:2 card.

One more thing worth fixing while you are in there: **`imageAlt` is empty on all 35
projects**. The `imageCaption` is filled on all 35, but alt text is what a screen reader
and Google actually read. When you drop a real photo in, write one line of alt with it —
"New condensing boilers in the Nestor Elementary plant room" — not "boiler room photo".

---

## 5. The prompts

### 5a. Read this first — ChatGPT does not filter, it redraws

When you hand a photo to ChatGPT and ask it to "enhance" or "clean up", it does not adjust
the original pixels the way Lightroom does. It **generates a new image** that looks like
the old one. On a mechanical photo that means gauges come back with invented numbers,
nameplates come back as nonsense letters, pipe runs get rerouted, and a four-boiler bank
can come back with five.

That matters here more than on most sites, because these are records of real plants in
real schools, and the site names the school.

**So:**

- For **exposure, white balance, straightening and crop** — use Photos (Mac), Lightroom,
  or Preview. Takes ten seconds, changes nothing that was there. This is what the archive
  photos mostly need: they were shot under fluorescent light with a phone.
- Use ChatGPT for the things it is genuinely better at: **removing a distracting object
  from a corner**, **blurring a face**, **expanding a frame** that is too tight for a 16:9
  slot.
- After **any** ChatGPT pass, put the original and the result side by side and count the
  boilers. If anything in frame changed, throw it away.

### 5b. Clean-up prompt — the one to use most

```
Here is a photograph of a mechanical plant room taken on a job site.

Improve only the exposure and colour. Lift the shadows so the equipment is
readable, pull back the blown highlights from the ceiling lights, and neutralise
the green-yellow cast from the fluorescent tubes. Keep it looking like a
photograph taken on site, not a render.

Do not add, remove, move, replace or redraw anything in the frame. Every boiler,
pump, pipe, valve, gauge, label, cable and ceiling tile must stay exactly where
and as it is, with the same count and the same text. Do not change the
perspective or the crop. Do not add people, tools, light fittings or signage.

Return it at the original resolution.
```

### 5c. Reframing a photo that is too tight for its slot

```
This photograph needs to fit a 16:9 frame and is currently 4:3.

Extend the frame to the left and right only, continuing the existing wall, floor
and ceiling. Do not add any equipment, pipework, door, window, person or sign in
the new area — plain continuation of the surfaces that are already there.

Leave the original area of the photograph untouched.
```

(Use `3:2`, `5:4`, `4:5` or `8:5` in place of 16:9 — see §4.)

### 5d. Blurring a face or a nameplate

```
In this photograph, blur the face of the person at [describe where] so they
cannot be identified. Use a natural optical blur, as if they were out of the
depth of field.

Change nothing else in the image.
```

### 5e. Team portraits — retouch only

```
This is a portrait photograph of a person for a company website.

Even out the lighting on the face and lift the shadow under the chin slightly.
Do not change the face: no smoothing of skin texture, no reshaping, no change to
the eyes, hairline, expression or body. The person must still look like
themselves to someone who knows them.

Keep the background as it is. Return at the original resolution, portrait
orientation.
```

Never generate a portrait of a real colleague. A synthetic face under a real person's name
on a company page is the single worst thing on this list.

### 5f. The generic images (the five projects with no archive folder)

These stay generic, and the caption already says so. If you replace them, the replacement
must also read as generic — no recognisable building, no school crest, no street number:

```
A photograph of a commercial mechanical room in a Canadian building: a bank of
wall-mounted condensing boilers, copper and steel pipework with insulation, a
circulation pump set, concrete floor, plain painted block walls, overhead
fluorescent lighting. No people, no signage, no text, no visible address, no
window to the outside. Realistic documentary photograph, natural interior
lighting, slight wide angle, eye level. Landscape, 3:2.
```

Keep those files named so nobody later mistakes them for a site record — see §7.

---

## 6. What not to do

1. **Never generate an image and put it on a named project page.** `/projects/kumsheen`
   says School District No. 74 and that district is a callable reference in the
   questionnaire that went to the School Board. A generated plant room there is a
   fabricated record of work Allied did. A real photo with the exposure fixed is a record.
   A generic image honestly captioned is a placeholder. A generated image that looks like
   Kumsheen is neither.

2. **The AI image already on the site.**
   `Allied/Gemini_Generated_Image_9on55p9on55p9on5_ga0mso.png` is in three places: the
   home hero carousel, the `/services` card for maintenance, and the
   `/services/maintenance` page hero. Those are all generic marketing slots, so it is not
   a false record — but it is on the home page, and it is the first image a visitor sees.
   Worth replacing with a real one from the archive. (`src/scripts/check-head.mjs` already
   greps for `Gemini_Generated`, so the repo knows about it.)

3. **Faces.** The archive photos were taken for job records, not publication. They contain
   Allied crew, subcontractors, school caretakers and consultants who never agreed to
   appear on a website. Either pick photos with nobody in frame, blur the faces (§5d), or
   ask the person. Allied staff on a site photo — ask them; it takes one message.

4. **Students.** No photograph with a child in frame, blurred or not.

5. **Clients' buildings.** Before publishing an interior of a school plant room, check
   with Lance whether the district has anything to say about it. Most will not, SD 43 and
   SD 39 see this as normal trade documentation — but it is their building, and it is a
   one-line question.

6. **No numbers in frame.** No contract value, no quote, no invoice, no document on a
   bench with a price on it. The site publishes no dollar figures anywhere and that is
   deliberate.

7. **No security detail.** `west-5th` is a VPD/ICBC facility. No door hardware, no access
   panel, no keypad, no floor plan on a wall.

8. **Licence and certificate numbers** are not published on this site, in text or in a
   photograph of a certificate on a wall.

---

## 7. Filenames and uploading

Current Cloudinary names (`3_gk4dl8.png`, `1_tc9jiy.png`, `123_clbeb3.png`) say nothing
about what is in them, which is part of why one file ended up on seven pages. Name the new
ones so the next person can tell:

```
allied/projects/<project-id>-<what>.jpg     → allied/projects/nestor-boiler-plant.jpg
allied/team/<firstname>-<lastname>.jpg      → allied/team/kyle-ellis.jpg
allied/articles/<slug>.jpg                  → allied/articles/preparing-chiller-replacement.jpg
allied/generic/<subject>.jpg                → allied/generic/boiler-room-01.jpg
```

Anything AI-generated goes under `allied/generic/` with `-generated` in the name, so it is
obvious in the Cloudinary library and in any future audit which files are photographs and
which are not.

Then it is one edit each:

- project cover → `cover` in `src/data/projects.json`, plus write `imageAlt`
- team photo → `image` in `src/data/team.json`
- article → `image` in `src/data/posts.json` **and** `src/data/posts-index.json`
- home hero → `HOME_SLIDES` in `src/pages/Home.tsx`
- service hero → `heroImg` in the relevant `src/pages/Service*.tsx`
- LCP preload → `src/lib/lcp-preload.ts` if the home hero's first slide changes

Hand me the Cloudinary URLs and I will do the edits and run the tests.
