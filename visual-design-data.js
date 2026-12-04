/* ==================================================================== */
/*  VISUAL DESIGN — multi-document workspace config                      */
/*  Data-only description of each "file" open in the Illustrator-style   */
/*  Visual Design window. Adding a document here is enough; the engine    */
/*  in work-apps.js (initVisualDesign) renders tabs, canvases and panels  */
/*  from this list. Tab order = array order.                             */
/*                                                                        */
/*  Per document: id, fileName, tagline, colorMode ('CMYK'|'RGB'),        */
/*  defaultZoom, defaultPan {x,y} (omit to auto-fit), fitAllOnOpen,       */
/*  prerendered (canvas DOM already in index.html), handDrawn, canvasW/H, */
/*  flow [{from,to,label?,fromSide?,toSide?,bow?,color?}], and            */
/*  artboards [{ id, name, x, y, w, h, layers?, content?, annotations? }].*/
/*                                                                        */
/*  Annotation types (artboard-local px coords): arrow {x1,y1,x2,y2,bow}, */
/*  underline {x,y,w}, circle {x,y,w,h}, highlight {x,y,w,h}, note        */
/*  {x,y,w?,text,rot?,pointer?}, emoji {x,y,emoji,rot?}, sticker          */
/*  {x,y,sticker,text?,rot?}. Ink: INK #1A462D, LEAF #6A9E37, red for X.  */
/*                                                                        */
/*  NOTE: there is no notes.md on disk, so the stage/concept copy below   */
/*  is written here directly (light, neutral) rather than parsed from it. */
/* ==================================================================== */
window.VISUAL_DOCS = [

  /* 1 — AgentBandhu logo case study. RGB, hand-drawn annotation layer on.
     Eleven artboards flow left-to-right in rows of four, joined by hand-drawn
     flow arrows (plus an iteration loop AB-05 -> AB-04). Copy is first person;
     final marks are PNG (no SVG supplied); stage/concept notes are written here
     (no notes.md on disk). */
  {
    id: 'agentbandhu-logo',
    fileName: 'agentbandhu-logo',
    tagline: 'From chat bubble to brand mark 💬',
    colorMode: 'RGB',
    defaultZoom: 0.26,
    fitAllOnOpen: true,
    handDrawn: true,
    canvasW: 3420,
    canvasH: 3000,
    flow: [
      { from: 'ab-01', to: 'ab-02', label: 'then…' },
      { from: 'ab-02', to: 'ab-03' },
      { from: 'ab-03', to: 'ab-04', label: 'too generic → try again' },
      { from: 'ab-04', to: 'ab-05', fromSide: 'bottom', toSide: 'top' },
      { from: 'ab-05', to: 'ab-06', label: 'finally!' },
      { from: 'ab-06', to: 'ab-07' },
      { from: 'ab-07', to: 'ab-08' },
      { from: 'ab-08', to: 'ab-09', fromSide: 'bottom', toSide: 'top' },
      { from: 'ab-09', to: 'ab-10' },
      { from: 'ab-10', to: 'ab-11' },
      { from: 'ab-05', to: 'ab-04', fromSide: 'top', toSide: 'bottom', bow: -120, color: '#D64545', label: 'back to the drawing board…', labelDy: -10 }
    ],
    artboards: [

      /* ---- AB-01 Brief ---- */
      {
        id: 'ab-01', name: '01 Brief', x: 160, y: 240, w: 480, h: 660,
        layers: ['Title', 'Fact chips', 'Brief quote', 'Goals'],
        content:
          '<div class="ab-doc cs-doc">' +
            '<div class="cs-kicker">01 · Brief</div>' +
            '<h2 class="cs-title">AgentBandhu: a logo for a WhatsApp marketing tool</h2>' +
            '<p class="cs-body">AgentBandhu is a WhatsApp marketing automation tool that turns leads into customers automatically, on the app they already use. It’s my company’s own product, and I was asked to create its logo and brand guidelines from scratch.</p>' +
            '<div class="cs-chips"><span class="cs-chip">Role: Brand designer</span><span class="cs-chip">Type: New logo</span><span class="cs-chip">Timeline: 3–4 days</span><span class="cs-chip">Audience: Growing businesses</span></div>' +
            '<div class="cs-quote">“Make it <span class="cs-u1">modern</span> and <span class="cs-u2">catchy</span>.”<span class="cs-quote-src">— the brief</span></div>' +
            '<div class="cs-h">Goals</div>' +
            '<ul class="cs-goals"><li>WhatsApp-native</li><li>Relatable</li><li>Modern</li><li>Catchy</li></ul>' +
          '</div>',
        annotations: [
          { type: 'emoji', x: 438, y: 50, emoji: '📝', rot: -8 },
          { type: 'underline', x: 105, y: 334, w: 57, color: '#6A9E37', seed: 11 },
          { type: 'underline', x: 197, y: 334, w: 46, color: '#6A9E37', seed: 12 },
          { type: 'sticker', x: 320, y: 500, sticker: 'timer', text: '3 days ⏱', rot: 5 }
        ]
      },

      /* ---- AB-02 Research ---- */
      {
        id: 'ab-02', name: '02 Research', x: 820, y: 240, w: 520, h: 660,
        layers: ['Title', 'Competitor polaroids', 'Circle', 'Margin note'],
        content:
          '<div class="ab-doc cs-doc">' +
            '<div class="cs-kicker">02 · Research</div>' +
            '<h2 class="cs-title">Looking at the neighbours</h2>' +
            '<p class="cs-body">I studied how CleverTap, Interakt and Wati present themselves, to understand the visual language of the WhatsApp marketing space — and where AgentBandhu could feel different.</p>' +
            '<div class="cs-polas">' +
              '<figure class="cs-pola" style="--r:-4deg"><img loading="lazy" width="150" height="104" src="assets/agentbandhu/research/clevertap.png" alt="CleverTap brand screenshot"><figcaption>CleverTap<small>enterprise, data-heavy, blue</small></figcaption></figure>' +
              '<figure class="cs-pola" style="--r:3deg"><img loading="lazy" width="150" height="111" src="assets/agentbandhu/research/interakt.png" alt="Interakt brand screenshot"><figcaption>Interakt<small>friendly, WhatsApp-green</small></figcaption></figure>' +
              '<figure class="cs-pola" style="--r:-2deg"><img loading="lazy" width="150" height="91" src="assets/agentbandhu/research/wati.png" alt="Wati brand screenshot"><figcaption>Wati<small>clean SaaS, teal + chat</small></figcaption></figure>' +
            '</div>' +
          '</div>',
        annotations: [
          { type: 'emoji', x: 476, y: 50, emoji: '🤔', rot: 6 },
          { type: 'circle', x: 191, y: 158, w: 200, h: 191, color: '#6A9E37', seed: 6 },
          { type: 'note', x: 240, y: 380, w: 250, rot: -2, text: 'everyone leans on the chat bubble 🙄', pointer: { x: 300, y: 345 } }
        ]
      },

      /* ---- AB-03 Sketches ---- */
      {
        id: 'ab-03', name: '03 Sketches', x: 1520, y: 300, w: 680, h: 540,
        layers: ['Title', 'Sketch sheet', 'Margin notes'],
        content:
          '<div class="ab-doc cs-doc">' +
            '<div class="cs-kicker">03 · Sketches</div>' +
            '<h2 class="cs-title">Thinking with a pencil</h2>' +
            '<p class="cs-body">Before any software, I filled a page with directions — chat bubbles, a W from chat tails, connected nodes, retention loops — to get the obvious, sometimes <span class="cs-u1">too generic</span> ideas out and find the few worth testing.</p>' +
            '<figure class="cs-sheet"><img loading="lazy" width="620" height="187" src="assets/agentbandhu/research/logo-research.png" alt="A sketchbook sheet of twelve early logo directions — chat bubbles, a W from chat tails, connected nodes, a retention loop and a minimal monogram — with notes like test at 24px and avoid category cliches"></figure>' +
          '</div>',
        annotations: [
          { type: 'emoji', x: 628, y: 50, emoji: '✏️', rot: -8 },
          { type: 'underline', x: 377, y: 138, w: 72, color: '#6A9E37', seed: 13 },
          { type: 'note', x: 40, y: 392, w: 200, rot: -2, text: 'avoid category clichés' },
          { type: 'note', x: 470, y: 392, w: 170, rot: 2, text: 'test at 24px' }
        ]
      },

      /* ---- AB-04 Directions ---- */
      {
        id: 'ab-04', name: '04 Directions', x: 2380, y: 240, w: 640, h: 720,
        layers: ['Title', 'A · Conversation-led', 'B · Monogram-led', 'vs', 'Margin note'],
        content:
          '<div class="ab-doc cs-doc">' +
            '<div class="cs-kicker">04 · Directions</div>' +
            '<h2 class="cs-title">Two roads</h2>' +
            '<p class="cs-body">The sketches pointed two ways: lean into the conversation itself, or build an abstract AB monogram. I pushed both far enough to really compare them.</p>' +
            '<div class="cs-two">' +
              '<figure class="cs-road"><img loading="lazy" width="260" height="173" src="assets/agentbandhu/research/conversation-led.png" alt="Conversation-led exploration board of chat-bubble logo directions"><figcaption><b>A</b> Conversation-led</figcaption></figure>' +
              '<figure class="cs-road"><img loading="lazy" width="260" height="173" src="assets/agentbandhu/research/monogram.png" alt="Monogram-led exploration board of abstract AB combinations"><figcaption><b>B</b> Monogram-led</figcaption></figure>' +
            '</div>' +
          '</div>',
        annotations: [
          { type: 'emoji', x: 592, y: 50, emoji: '🧭', rot: 6 },
          { type: 'note', x: 308, y: 252, rot: -4, text: 'vs' },
          { type: 'note', x: 140, y: 450, w: 360, rot: -1, text: 'bubbles everywhere… is it different enough?' }
        ]
      },

      /* ---- AB-05 Concepts ---- */
      {
        id: 'ab-05', name: '05 Concepts', x: 160, y: 1120, w: 660, h: 760,
        layers: ['Title', 'Concept C01–C04', 'Rejected marks', 'Arrow'],
        content:
          '<div class="ab-doc cs-doc">' +
            '<div class="cs-kicker">05 · Concepts</div>' +
            '<h2 class="cs-title">Exploring styles</h2>' +
            '<p class="cs-body">Next, I used AI tools to push into full logo concepts, trying very different personalities to see what the brand could feel like.</p>' +
            '<div class="cs-concepts">' +
              '<figure class="cs-concept" style="--r:-3deg"><span class="cs-reject">✗</span><img loading="lazy" width="150" height="150" src="assets/agentbandhu/concepts/c01.png" alt="Concept C01 — code-style wordmark"><figcaption><b>C01</b> Code-style wordmark<small>too techy, not WhatsApp-native</small></figcaption></figure>' +
              '<figure class="cs-concept" style="--r:2deg"><span class="cs-reject">✗</span><img loading="lazy" width="150" height="150" src="assets/agentbandhu/concepts/c02.png" alt="Concept C02 — blue terminal"><figcaption><b>C02</b> Blue terminal<small>blue reads as generic SaaS</small></figcaption></figure>' +
              '<figure class="cs-concept" style="--r:-2deg"><span class="cs-reject">✗</span><img loading="lazy" width="150" height="150" src="assets/agentbandhu/concepts/c03.png" alt="Concept C03 — soft rounded mark"><figcaption><b>C03</b> Soft rounded mark<small>messaging didn’t read clearly</small></figcaption></figure>' +
              '<figure class="cs-concept" style="--r:3deg"><span class="cs-reject">✗</span><img loading="lazy" width="150" height="150" src="assets/agentbandhu/concepts/c04.png" alt="Concept C04 — playful lettering"><figcaption><b>C04</b> Playful lettering<small>felt off-brand for a B2B tool</small></figcaption></figure>' +
            '</div>' +
          '</div>',
        annotations: [
          { type: 'emoji', x: 612, y: 50, emoji: '😵‍💫', rot: -6 },
          { type: 'arrow', x1: 300, y1: 428, x2: 300, y2: 360, bow: -14, color: '#1A462D', seed: 51 },
          { type: 'note', x: 220, y: 432, w: 200, rot: -2, text: 'same idea, greener?' }
        ]
      },

      /* ---- AB-06 Turning point ---- */
      {
        id: 'ab-06', name: '06 Turning point', x: 1000, y: 1120, w: 520, h: 720,
        layers: ['Title', 'Chosen direction', 'Highlight', 'Circle', 'Sticker'],
        content:
          '<div class="ab-doc cs-doc">' +
            '<div class="cs-kicker">06 · Turning point</div>' +
            '<h2 class="cs-title">The moment it clicked 💡</h2>' +
            '<p class="cs-body">Pushing the greener, simpler direction, the mark finally felt right. It felt modern and still made it obvious that <span class="cs-hl-target">we work with WhatsApp</span> — and the stakeholders agreed.</p>' +
            '<div class="cs-chosen"><img loading="lazy" width="230" height="230" src="assets/agentbandhu/refinement/r01.png" alt="The chosen direction — a green chat-bubble mark"></div>' +
          '</div>',
        annotations: [
          { type: 'highlight', x: 256, y: 113, w: 167, h: 23, color: '#6A9E37' },
          { type: 'circle', x: 146, y: 168, w: 228, h: 228, color: '#6A9E37', seed: 7 },
          { type: 'sticker', x: 360, y: 240, sticker: 'clientFav', text: 'stakeholder fav ⭐', rot: 8 }
        ]
      },

      /* ---- AB-07 Refinement ---- */
      {
        id: 'ab-07', name: '07 Refinement', x: 1700, y: 1120, w: 640, h: 660,
        layers: ['Title', 'Lockup steps', 'Arrows'],
        content:
          '<div class="ab-doc cs-doc">' +
            '<div class="cs-kicker">07 · Refinement</div>' +
            '<h2 class="cs-title">Building the lockup</h2>' +
            '<p class="cs-body">From there I refined it step by step, keeping the green and white that people instantly connect with WhatsApp.</p>' +
            '<div class="cs-refine">' +
              '<figure class="cs-ref"><img loading="lazy" width="130" height="130" src="assets/agentbandhu/refinement/r01.png" alt="Lockup step 1 — the chosen direction"><figcaption>chosen direction</figcaption></figure>' +
              '<figure class="cs-ref"><img loading="lazy" width="130" height="130" src="assets/agentbandhu/refinement/r02.png" alt="Lockup step 2 — with the chat-bubble symbol"><figcaption>+ chat-bubble symbol</figcaption></figure>' +
              '<figure class="cs-ref"><img loading="lazy" width="130" height="130" src="assets/agentbandhu/refinement/r03.png" alt="Lockup step 3 — with wordmark and tagline"><figcaption>+ wordmark &amp; tagline</figcaption></figure>' +
            '</div>' +
          '</div>',
        annotations: [
          { type: 'emoji', x: 596, y: 50, emoji: '🎯', rot: 8 },
          { type: 'note', x: 196, y: 320, w: 110, rot: -2, text: '+ symbol', pointer: { x: 249, y: 282 } },
          { type: 'note', x: 338, y: 320, w: 110, rot: 2, text: '+ tagline', pointer: { x: 391, y: 282 } }
        ]
      },

      /* ---- AB-08 Final mark (largest, the visual centre) ---- */
      {
        id: 'ab-08', name: '08 Final logo', x: 2520, y: 1080, w: 720, h: 820,
        layers: ['Logo — primary', 'Breakdown', 'Message', 'WhatsApp', 'Reminder', 'APPROVED stamp'],
        content:
          '<div class="ab-doc cs-doc cs-final">' +
            '<div class="cs-kicker">08 · Final logo</div>' +
            '<div class="cs-logo-stage"><img loading="lazy" width="360" height="360" src="assets/agentbandhu/final/logo-primary.png" alt="AgentBandhu primary logo"></div>' +
            '<div class="cs-breakdown"><img loading="lazy" width="150" height="100" src="assets/agentbandhu/breakdown/bubble.png" alt="The AgentBandhu symbol — a message bubble with a notification spark"></div>' +
            '<div class="cs-callouts">' +
              '<span class="cs-callout cs-c-msg">Message</span>' +
              '<span class="cs-callout cs-c-wa">WhatsApp</span>' +
              '<span class="cs-callout cs-c-rem">Reminder</span>' +
            '</div>' +
            '<p class="cs-caption">A message bubble, a notification spark, in WhatsApp green.</p>' +
            '<div class="cs-tagline">the agent that <span class="cs-u3">never forgets</span></div>' +
          '</div>',
        annotations: [
          { type: 'emoji', x: 648, y: 56, emoji: '🎉', rot: 8 },
          { type: 'arrow', x1: 100, y1: 443, x2: 282, y2: 512, bow: 20, color: '#1A462D', seed: 81 },
          { type: 'arrow', x1: 360, y1: 615, x2: 356, y2: 600, bow: -6, color: '#1A462D', seed: 82 },
          { type: 'arrow', x1: 606, y1: 443, x2: 438, y2: 512, bow: -20, color: '#1A462D', seed: 83 },
          { type: 'underline', x: 365, y: 735, w: 91, color: '#6A9E37', seed: 84 },
          { type: 'sticker', x: 28, y: 120, sticker: 'approved', text: 'APPROVED ✓', rot: -12 }
        ]
      },

      /* ---- AB-09 Colour & variants ---- */
      {
        id: 'ab-09', name: '09 Colour & variants', x: 160, y: 2040, w: 660, h: 760,
        layers: ['Swatches', 'Margin note', 'Variants', 'App icon', 'Underline'],
        content:
          '<div class="ab-doc cs-doc">' +
            '<div class="cs-kicker">09 · Colour &amp; variants</div>' +
            '<div class="cs-swatches">' +
              '<div class="cs-sw"><span class="cs-sw-chip" style="background:#1A462D"></span><div class="cs-sw-meta"><b>Dark Forest Green</b><span>#1A462D · 26, 70, 45</span><small>“agent”, tagline, outlines</small></div></div>' +
              '<div class="cs-sw"><span class="cs-sw-chip" style="background:#6A9E37"></span><div class="cs-sw-meta"><b>Fresh Leaf Green</b><span>#6A9E37 · 106, 158, 55</span><small>“bandhu”, accents</small></div></div>' +
            '</div>' +
            '<div class="cs-wordmark">agent<span class="cs-u3">bandhu</span></div>' +
            '<div class="cs-variants-grid">' +
              '<figure class="cs-var"><img loading="lazy" width="120" height="40" src="assets/agentbandhu/final/logo-primary.png" alt="Final logo"><figcaption>Final</figcaption></figure>' +
              '<figure class="cs-var"><img loading="lazy" width="120" height="40" src="assets/agentbandhu/final/wordmark.png" alt="Horizontal wordmark"><figcaption>Wordmark</figcaption></figure>' +
              '<figure class="cs-var"><img loading="lazy" width="60" height="40" src="assets/agentbandhu/final/symbol.png" alt="Favicon symbol"><figcaption>Favicon</figcaption></figure>' +
              '<figure class="cs-var cs-var-dark"><img loading="lazy" width="120" height="40" src="assets/agentbandhu/final/logo-mono.png" alt="Black / reversed version"><figcaption>Black</figcaption></figure>' +
              '<figure class="cs-var"><img loading="lazy" width="120" height="24" src="assets/agentbandhu/final/tagline.png" alt="Tagline lockup"><figcaption>Tagline</figcaption></figure>' +
              '<figure class="cs-var cs-appicon-cell"><span class="cs-appicon"><img loading="lazy" width="60" height="60" src="assets/agentbandhu/breakdown/bubble-min.png" alt="App icon"></span><span class="cs-favicon"><img loading="lazy" width="32" height="32" src="assets/agentbandhu/final/symbol.png" alt="Favicon at 32px"></span><figcaption>App icon · favicon</figcaption></figure>' +
            '</div>' +
          '</div>',
        annotations: [
          { type: 'emoji', x: 596, y: 50, emoji: '🎨', rot: -6 },
          { type: 'note', x: 180, y: 168, w: 300, rot: 2, text: 'agent in deep green, bandhu in fresh green: two tones, one name', pointer: { x: 150, y: 196 } },
          { type: 'underline', x: 82, y: 214, w: 81, color: '#6A9E37', seed: 91 }
        ]
      },

      /* ---- AB-10 In use ---- */
      {
        id: 'ab-10', name: '10 In use', x: 1000, y: 2040, w: 640, h: 800,
        layers: ['Title', 'Website', 'Instagram', 'Social post'],
        content:
          '<div class="ab-doc cs-doc">' +
            '<div class="cs-kicker">10 · In use</div>' +
            '<h2 class="cs-title">Out in the wild</h2>' +
            '<p class="cs-body">Today the logo leads the product everywhere it shows up: the website header, the Instagram profile, and the social posts that explain what AgentBandhu does.</p>' +
            '<div class="cs-frames">' +
              '<figure class="cs-frame cs-browser"><span class="cs-url">agentbandhu.com</span><img loading="lazy" width="250" height="129" src="assets/agentbandhu/in-use/website.png" alt="AgentBandhu website header"><figcaption><span class="cs-u1">WhatsApp Marketing Automation</span></figcaption></figure>' +
              '<div class="cs-frow">' +
                '<figure class="cs-frame cs-phone"><img loading="lazy" width="96" height="170" src="assets/agentbandhu/in-use/instagram.jpg" alt="AgentBandhu Instagram profile"><figcaption>Instagram</figcaption></figure>' +
                '<figure class="cs-frame cs-social"><img loading="lazy" width="150" height="150" src="assets/agentbandhu/in-use/posters.jpg" alt="AgentBandhu social post"><figcaption>Social post</figcaption></figure>' +
              '</div>' +
            '</div>' +
          '</div>',
        annotations: [
          { type: 'emoji', x: 586, y: 50, emoji: '🚀', rot: 10 },
          { type: 'note', x: 408, y: 312, w: 202, rot: -2, text: 'sits right on top of the hero 👆', pointer: { x: 300, y: 234 } },
          { type: 'circle', x: 44, y: 434, w: 58, h: 58, color: '#6A9E37', seed: 101 },
          { type: 'note', x: 26, y: 548, w: 210, rot: 2, text: 'still reads at avatar size ✓', pointer: { x: 72, y: 496 } },
          { type: 'highlight', x: 229, y: 291, w: 181, h: 21, color: '#6A9E37' },
          { type: 'sticker', x: 450, y: 410, sticker: 'live', text: 'LIVE ✓', rot: 6 }
        ]
      },

      /* ---- AB-11 Reflection ---- */
      {
        id: 'ab-11', name: '11 Reflection', x: 1820, y: 2040, w: 480, h: 560,
        layers: ['What worked', 'Next time', 'Coffee ring'],
        content:
          '<div class="ab-doc cs-doc">' +
            '<div class="cs-kicker">11 · Reflection</div>' +
            '<h2 class="cs-title">Looking back</h2>' +
            '<div class="cs-reflect"><b class="cs-r-good">What worked</b><p>Anchoring the identity in WhatsApp’s familiar green and white made the product instantly understandable, and the stakeholders were happy with the result.</p></div>' +
            '<div class="cs-reflect"><b class="cs-r-next">Next time</b><p>I’d push further into different visual styles, including directions beyond what the stakeholders initially had in mind, before narrowing down.</p></div>' +
          '</div>',
        annotations: [
          { type: 'emoji', x: 412, y: 54, emoji: '☕', rot: -8 },
          { type: 'sticker', x: 330, y: 430, sticker: 'coffeeRing', rot: 0 }
        ]
      }

    ]
  },

  /* 2 — the existing Directory visual system, migrated UNCHANGED. Its canvas
     markup stays in index.html (prerendered:true), so it looks and behaves
     exactly as before; only tab/panel metadata lives here. */
  {
    id: 'directory',
    fileName: 'Directory visual system',
    tagline: 'It’s all in the details 🎨',
    colorMode: 'CMYK',
    defaultZoom: 0.62,
    /* the window's original opening frame (.canvas-content already uses
       transform-origin:0 0), so the Directory opens exactly as it did before. */
    defaultPan: { x: -120, y: -120 },
    prerendered: true,
    handDrawn: false,
    artboards: [
      { id: 'dir-book',   name: 'District directory — the complete book', x: 300,  y: 360, w: 300, h: 420 },
      { id: 'dir-cards',  name: 'Cards and repeated elements',                 x: 720,  y: 360, w: 300, h: 420 },
      { id: 'dir-static', name: 'Static pages and page composition',           x: 1140, y: 360, w: 300, h: 420 }
    ]
  },

  /* 3 — placeholder slot, built from the same schema so it can be filled by
     adding data only. One artboard + a single WIP sticker. */
  {
    id: 'project-03',
    fileName: 'project-03',
    tagline: 'More coming soon ✏️',
    colorMode: 'RGB',
    defaultZoom: 0.9,
    handDrawn: true,
    artboards: [
      {
        id: 'p3-soon',
        name: '01 Coming soon',
        x: 1420, y: 850, w: 360, h: 300,
        sticker: 'wip',
        layers: ['Placeholder'],
        content:
          '<div class="ab-soon">' +
            '<div class="ab-soon-emoji" aria-hidden="true">✏️</div>' +
            '<h3>Project in progress</h3>' +
            '<p>Coming soon</p>' +
          '</div>'
      }
    ]
  }

];
