# MASTER PROMPT — Visual Design: multi-file Illustrator workspace + AgentBandhu logo case study

## 0. Context

This portfolio (live: https://portfolio-five-umber-j5v48jk4l8.vercel.app/) uses a desktop/OS metaphor. Its **Visual Design** window already mimics an Illustrator-style workspace. It has:
- a document tab ("Directory visual system.ai @ 60% (CMYK/Preview) ×") with the tagline "It's all in the details 🎨"
- a pasteboard canvas with artboards ("Drag to explore · scroll to zoom")
- a tool strip, a status bar ("60% · Selection Tool · CMYK / Preview") and right panels (Properties / Layers / Libraries)
- an artboard list (Directory — complete book / Cards and elements / Static pages)

**Goal:** turn this single-document window into a **multi-document workspace with 3 files**, each opening as its own tab with its own artboards. Then build the **AgentBandhu logo case study** as one of those files, with a hand-drawn annotation layer (marker arrows, scribble highlights, margin notes, emoji, stickers).

---

## 1. Step 0: audit before you change anything

1. Find the Visual Design window component(s), the pan/zoom canvas logic, the artboard list, the Layers/Properties panels and the existing Directory content.
2. Reuse the existing chrome, canvas, zoom controls and styling. **Do not rebuild what already works**, and do not restyle the rest of the portfolio.
3. Report a short plan (files to touch and new files) before writing code.
4. The existing Directory file must look and behave **exactly as it does today** after the migration.

---

## 2. Multi-document architecture

### 2.1 Document tabs
- The tab row sits above the canvas, Illustrator-style. Each tab reads: `{fileName}.ai @ {zoom}% ({colorMode}/Preview)` followed by a close glyph `×`.
- Clicking a tab switches the active document. The active tab is raised and lighter; inactive tabs are dimmer.
- The `×` does **not** destroy anything. Clicking it on a non-active tab is ignored. Clicking it on the active tab resets that document's view to fit-all. (Tooltip: "Reset view".)
- Every tab label updates live with that document's zoom.
- The tagline next to the tabs (e.g. "It's all in the details 🎨") is **per document**.
- On narrow screens, tabs scroll horizontally with no wrap.

### 2.2 Per-document state
Each document keeps its own state: zoom, pan offset, active artboard and selected layer. Switching tabs and coming back restores that view.

### 2.3 Panels follow the active document
- **Artboards list**: shows the active document's artboards. Clicking one animates the camera (pan + zoom, ~600ms ease-in-out) to fit that artboard.
- **Layers panel**: lists the named elements of the artboard currently in view (e.g. "Logo — primary", "Arrow 03", "Sticker: APPROVED"). Hovering a layer outlines that element on canvas with a 1px selection-blue bounding box and corner handles, like Illustrator.
- **Status bar**: shows the zoom %, "Selection Tool" and the document's colour mode (e.g. `RGB / Preview`).

### 2.4 Data-driven documents
Create a single config, e.g. `src/data/visualDesignDocuments.ts`, so adding a document never touches component code:

```ts
export type ColorMode = 'CMYK' | 'RGB';

export interface Annotation {
  id: string;
  type: 'arrow' | 'underline' | 'circle' | 'highlight' | 'marginNote' | 'emoji' | 'sticker';
  // position in artboard-local coords (px), or anchored to a text range / element id
  x?: number; y?: number; w?: number; h?: number;
  anchorId?: string;          // element id to attach to (for underline/circle/highlight)
  text?: string;              // margin note text or sticker label
  emoji?: string;
  sticker?: 'approved' | 'rejected' | 'clientFav' | 'timer' | 'coffeeRing' | 'tape' | 'v1' | 'wip' | 'live';
  fromArtboard?: string;      // for cross-artboard arrows
  toArtboard?: string;
  rotation?: number;
  color?: string;
}

export interface Artboard {
  id: string;
  name: string;               // shown in Artboards panel + label above board
  x: number; y: number;       // position on pasteboard
  width: number; height: number;
  background?: string;
  content: React.ReactNode | ArtboardBlock[];  // use whichever matches existing code
  annotations?: Annotation[];
  layers?: string[];          // names for Layers panel
}

export interface VisualDesignDocument {
  id: string;
  fileName: string;           // e.g. 'agentbandhu-logo' (".ai" appended in UI)
  tagline: string;
  colorMode: ColorMode;
  defaultZoom: number;
  handDrawn: boolean;         // enables annotation layer styling
  artboards: Artboard[];
}
```

### 2.5 The 3 documents (in this tab order)
1. **`Directory visual system.ai`**: the existing content, migrated into this config **unchanged** (CMYK, 60%, `handDrawn: false`).
2. **`agentbandhu-logo.ai`**: new, specified in section 3 (RGB, `handDrawn: true`).
3. **`project-03.ai`**: placeholder slot. One artboard reading "Project in progress — coming soon ✏️" with a single sticker. Built from the same schema so I can fill it later by adding data only.

> If the Directory file is not meant to be one of the three, keep it as a 4th tab. Do not delete it.

---

## 3. Document: `agentbandhu-logo.ai`

- **Tagline:** `From chat bubble to brand mark 💬`
- **Colour mode:** RGB · default view: fit-all

### 3.1 Assets
Assets live in `public/visual-design/agentbandhu/`. Expected structure:

```
agentbandhu/
├── 01-research/      01-Clevertap.png, 02-Interakt.png, 03-Wati.png,
│                     04-Logo_Research.png, 06-Conversation-Led.png, 05-Abstract_AB_Monogram_Logo.png
├── 02-concepts/      1-Wine_Code.png, 2-Blue_code.png, 3-Style_2.png, 4-Style_3.png
├── 03-refinement/    1-Style_4.png, 2-Final.png, 3-Final_Final.png
├── 04-final/         Final.png, Horizontal_Wordmark.png, Favicon.png, Black_Version.png, Tagline.png
├── 05-breakdown/     Green_Notification_Chat_Bubble_Icon.png, Minimal_Green_Chat_Notification_Icon.png
├── 06-in-use/        website.png, instagram.jpg, social-post.jpg
└── notes.md
```
`notes.md` contains a commented FILE MAP describing every image. Use it for alt text.
If any file arrives as `.svg` instead of `.png`, prefer the SVG.
Filenames are kept as I exported them. Use them exactly as listed; do not rename.
- `02-concepts/5-Style_4.png`, if present, is a duplicate of `1-Style_4.png`. Ignore it.
- The two `05-breakdown/` icons may be swapped. Check them: the one with the **light-green background** goes in the app-icon frame (AB-09), and the one on **white** goes in the breakdown callouts (AB-08).

**Rules:**
- Read `notes.md` **once, now**, and write its content into the TS config. Do **not** parse markdown at runtime.
- Each concept's `Idea` and `Why dropped` lines become that concept card's caption and margin note. The `Mood`, `Highlight` and `Margin note` lines per stage drive that artboard's emoji, scribble highlight and margin note.
- Generate concept and refinement cards from whatever files exist, sorted by number. If a folder or file is missing, render a dashed placeholder box labelled with the expected filename. **Never invent images.**
- Use `loading="lazy"` and explicit width/height on all images.

### 3.2 Brand values (exact)
| Token | Hex | RGB | Usage |
|---|---|---|---|
| Dark Forest Green | `#1A462D` | 26, 70, 45 | "agent", tagline, outlines |
| Fresh Leaf Green | `#6A9E37` | 106, 158, 55 | "bandhu", decorative elements, accents |
| White | `#FFFFFF` | 255, 255, 255 | background |

**Do not name or mention the logo's typeface anywhere.**

### 3.3 Artboards (left-to-right flow, rows of 4, connected by arrows)

All copy is first person. Keep it as written unless `notes.md` provides better wording.

**AB-01 · Brief** (`01 Brief`)
- Title: **AgentBandhu: a logo for a WhatsApp marketing tool**
- Body: "AgentBandhu is a WhatsApp marketing automation tool that turns leads into customers automatically, on the app they already use. It's my company's own product, and I was asked to create its logo and brand guidelines from scratch."
- Fact chips: `Role: Brand designer` · `Type: New logo` · `Timeline: 3–4 days` · `Audience: Growing businesses`
- Brief quote card: "Make it modern and catchy." (scribble-underline **modern** and **catchy**)
- Goals list: WhatsApp-native · Relatable · Modern · Catchy
- Emoji: 📝 · Sticker: `timer` reading "3 days ⏱"

**AB-02 · Research** (`02 Research`)
- Title: **Looking at the neighbours**
- Body: "I studied how CleverTap, Interakt and Wati present themselves to understand the visual language of the WhatsApp marketing space, and where AgentBandhu could feel different."
- The three research boards (`01-Clevertap.png`, `02-Interakt.png`, `03-Wati.png`) as taped polaroid cards, each with its one-line takeaway (from `## research` → `Board notes` in notes.md) underneath.
- Hand-drawn circle around the shared chat-bubble motif; margin note: "everyone leans on the chat bubble 🙄"
- Emoji: 🤔

**AB-03 · Sketches** (`03 Sketches`)
- Title: **Thinking with a pencil**
- Body: from `## sketches` → Body in notes.md.
- `04-Logo_Research.png` full width, styled like a sheet of paper taped at the top corners.
- Margin notes pointing into the image: "avoid category clichés", "test at 24px". Scribble underline on **"too generic"** in the body.
- Emoji: ✏️

**AB-04 · Directions** (`04 Directions`)
- Title: **Two roads**
- Body: from `## directions` → Body in notes.md.
- `06-Conversation-Led.png` and `05-Abstract_AB_Monogram_Logo.png` side by side, labelled "A · Conversation-led" and "B · Monogram-led", with a hand-drawn "vs" between them.
- Margin note: "bubbles everywhere… is it different enough?"
- Emoji: 🧭

**AB-05 · Concepts** (`05 Concepts`)
- Title: **Exploring styles**
- Body: "Next, I used AI tools to push into full logo concepts, trying very different personalities to see what the brand could feel like."
- 4 concept cards (`1-Wine_Code`, `2-Blue_code`, `3-Style_2`, `4-Style_3`; matched to the `## c01`–`## c04` notes in that order) laid out like pinned sticky notes with a slight seeded rotation (−3° to 3°, stable across renders). Each card shows the image, a `C01` label, the `Idea` line, and a red hand-drawn ❌ with its `Why dropped` line as a handwritten margin note.
- Arrow from c01 to c02 labelled "same idea, greener?"
- Emoji: 😵‍💫

**AB-06 · Turning point** (`06 Turning point`)
- Title: **The moment it clicked 💡**
- Body: the `## turning-point` → Body from notes.md, then this sentence: "It felt modern and still made it obvious that we work with WhatsApp, and the stakeholders agreed."
- `1-Style_4.png` large, with a big hand-drawn circle around it.
- Highlighter swipe (Fresh Leaf Green at 35% opacity) on **"we work with WhatsApp"**.
- Sticker: `clientFav` reading "stakeholder fav ⭐"

**AB-07 · Refinement** (`07 Refinement`)
- Title: **Building the lockup**
- Body: "From there I refined it step by step, keeping the green and white that people instantly connect with WhatsApp."
- `1-Style_4` → `2-Final` → `3-Final_Final` (matched to `## r01`–`## r03` notes) in a row with hand-drawn arrows between them and each `Change` line underneath. Arrow labels: "+ symbol", "+ tagline".
- Emoji: 🎯

**AB-08 · Final mark** (`08 Final logo`), the largest artboard and the visual centre
- `Final.png` displayed large on white.
- A breakdown panel beside it using `05-breakdown/Minimal_Green_Chat_Notification_Icon.png`, with hand-drawn leader lines and callouts:
  - bubble outline + message lines → **Message**
  - the green → **WhatsApp**
  - notification dot + sparks → **Reminder**
- Caption: the `Symbol meaning` line from notes.md.
- Tagline "the agent that never forgets" shown below, with a scribble underline on **never forgets**.
- Sticker: `approved`, a rotated stamp reading "APPROVED ✓". Emoji: 🎉

**AB-09 · Colour & variants** (`09 Colour & variants`)
- Two large swatches with the hex, RGB and usage from 3.2.
- Margin note: "agent in deep green, bandhu in fresh green: two tones, one name"
- Variants grid labelled from `## final-files` in notes.md: `Final` · `Horizontal_Wordmark` · `Favicon` · `Black_Version` · `Tagline`.
- `05-breakdown/Green_Notification_Chat_Bubble_Icon.png` inside a rounded-square app-icon frame labelled "app icon", plus a small 32px version labelled "favicon".
- Scribble underline on **"bandhu"** in the horizontal wordmark.
- Emoji: 🎨

**AB-10 · In use** (`10 In use`)
- Title: **Out in the wild**
- Body: "Today the logo leads the product everywhere it shows up: the website header, the Instagram profile, and the social posts that explain what AgentBandhu does."
- Three framed items, slightly rotated with tape corners:
  - `website.png` in a simple browser frame (URL bar reading `agentbandhu.com`). Margin note: "sits right on top of the hero 👆". Scribble underline on **"WhatsApp Marketing Automation"**.
  - `instagram.jpg` in a phone frame. Circle the profile picture, with the margin note "still reads at avatar size ✓" (this is the small-size test, passed).
  - `social-post.jpg` as a portrait social-post card. Margin note: "full lockup + tagline on every post". Highlight **"the agent that never forgets"**.
- Emoji: 🚀 · Sticker: `wip`, relabelled "LIVE ✓"

**AB-11 · Reflection** (`11 Reflection`)
- Title: **Looking back**
- **What worked:** "Anchoring the identity in WhatsApp's familiar green and white made the product instantly understandable, and the stakeholders were happy with the result."
- **Next time:** "I'd push further into different visual styles, including directions beyond what the stakeholders initially had in mind, before narrowing down."
- Sticker: `coffeeRing` in a corner. Emoji: ☕

### 3.4 Flow arrows
- Lay the boards out in rows of 4. Draw one hand-drawn arrow from each artboard to the next, in order, across the pasteboard.
- Add a looping arrow from AB-05 (Concepts) back toward AB-04 (Directions), labelled "back to the drawing board…", to show iteration.
- Put small handwritten labels on some arrows: "then…", "too generic → try again", and "finally!" on the arrow into AB-06.

---

## 4. Hand-drawn annotation layer (only when `handDrawn: true`)

**Look**
- Strokes must look like a felt marker: slightly wobbly, variable width, round caps. Use `roughjs` or `perfect-freehand` to generate paths from point lists, with a **fixed seed** per annotation so shapes don't change between renders.
- Ink colours: Dark Forest Green `#1A462D` for arrows and notes, Fresh Leaf Green `#6A9E37` for highlights and circles, plus one accent red `#D64545` only for ❌/rejected marks.
- Handwriting font for margin notes and arrow labels: **Caveat** (Google Fonts), 18–24px at 100% zoom, rotated −2° to 2°.

**Types**
- **arrow**: curved path with a hand-drawn arrowhead, which can span between artboards on the pasteboard.
- **underline**: 1–2 scribble strokes under a target text span (wrap target words in `<span data-anno="id">`).
- **circle**: an imperfect, slightly overlapping loop around an element.
- **highlight**: a translucent marker swipe behind text (`mix-blend-mode: multiply`).
- **marginNote**: handwritten text with an optional short pointer line.
- **emoji**: native emoji, 28–40px, slightly rotated. One per artboard maximum, near the title.
- **sticker**: original SVG stickers built in code. No stock images and no third-party logos. Each sticker has a white die-cut border, a soft drop shadow and a slight rotation:
  - `approved`: red/green rubber-stamp style, "APPROVED ✓", with a grungy edge via SVG filter
  - `rejected` / `v1`: "v1 ❌"
  - `clientFav`: star badge
  - `timer`: stopwatch pill
  - `coffeeRing`: faint brown ring stain at 15% opacity
  - `tape`: semi-transparent washi-tape strip for photo corners
  - `wip`: "WIP ✏️"
  - `live`: green pill sticker, "LIVE ✓"

**Animation**
- When an artboard is ≥40% in view (IntersectionObserver relative to the canvas viewport), its strokes draw on via `stroke-dashoffset` (400–700ms, staggered 80ms), stickers pop in (scale 0.6 → 1, slight overshoot), and emoji fade in.
- Cross-artboard arrows draw when their destination artboard comes into view.
- Each animation plays once per document session. Replaying the case study (×/reset view) replays them.
- `prefers-reduced-motion`: render everything in its final state, with no draw-on and no pops.

**Layer order:** artboard content → highlights (behind text) → underlines/circles → arrows → stickers/emoji on top. Annotations must not block pointer events for panning (`pointer-events: none`), except hover targets used by the Layers panel.

---

## 5. Interaction & responsiveness
- Keep the existing pan (drag) and zoom (scroll/pinch, ± buttons) behaviour. Zoom range: 10%–200%.
- Keyboard: `Ctrl/Cmd + 0` fit all, `Ctrl/Cmd + 1` 100%, arrow keys pan, `[` `]` previous/next artboard (scoped to the focused canvas).
- **Mobile (<768px):** disable free pan/zoom. Render the active document's artboards as a vertical scroll, each scaled to the screen width, with tabs on top and the Artboards list as a horizontal chip row. Between consecutive boards, the flow arrows become short vertical hand-drawn arrows.
- Artboard labels sit above each board on the pasteboard in small grey UI text, as in Illustrator ("01 Brief").

## 6. Constraints
- **No Adobe logo, "Ai" app icon or Adobe wordmark** anywhere. The workspace is Illustrator-inspired only.
- Don't name the AgentBandhu logo's typeface.
- No new heavy dependencies beyond `roughjs` **or** `perfect-freehand` (pick one) and Google Font Caveat.
- Keep Lighthouse performance in the same range as before: lazy-load images, keep the annotation SVGs light, and don't re-render the canvas on every pan frame (use transforms).
- All text on artboards must be real, selectable text (not baked into images), with alt text on every image.

## 7. Acceptance checklist
- [ ] 3 tabs; switching preserves each document's zoom/pan; labels show live zoom and colour mode
- [ ] Directory file looks and works exactly as before
- [ ] AgentBandhu file has 11 artboards, in flow order, with all copy from section 3
- [ ] Artboards panel flies to boards; the Layers panel lists and highlights elements
- [ ] Hand-drawn arrows connect every board, including the iteration loop, and draw on when in view
- [ ] Highlights, underlines, circles, margin notes, one emoji per board and stickers render as specified
- [ ] Missing assets show labelled placeholders, never broken images
- [ ] Mobile vertical layout works with no horizontal page scroll
- [ ] Reduced motion respected; no Adobe branding; typeface never named
- [ ] `project-03.ai` placeholder can be filled by editing data only
