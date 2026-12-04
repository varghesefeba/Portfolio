/* ================================================================== */
/*  WORK + ABOUT ME app interfaces                                     */
/*  Figma (process) + Claude Code (case studies) share 3 projects;     */
/*  they cross-link project-to-project. Illustrator = visual gallery.  */
/* ================================================================== */
(function () {
  var overlays = {
    figjam:      document.getElementById('app-figjam'),
    claude:      document.getElementById('app-claude'),
    illustrator: document.getElementById('app-illustrator'),
    about:       document.getElementById('app-about'),
    netflix:     document.getElementById('app-netflix'),
    snapchat:    document.getElementById('app-snapchat'),
    resume:      document.getElementById('app-resume')
  };
  var lastFocus = null, openKey = null;

  /* ------------------------------------------------------------------ */
  /*  Shared project content — stored once, rendered into each view      */
  /* ------------------------------------------------------------------ */
  var PROJECTS = [
    {
      id: 'directory-automation',
      title: 'Directory automation',
      tag: 'Directory Book',
      preview: 'directory',
      summary: 'From manual page layouts to an automated directory workflow — I designed the book and built the workflow for its digital output.',
      process: {
        intro: 'Having produced district directories manually, I knew how much of the work returned with every correction.',
        stages: [
          { h: 'The problem I noticed', body: 'Manual district directories ran past 250 pages — some over 800 — and every correction brought the work back. Earlier projects took three people three to four months.', img: { src: 'assets/directory/early-pages.png', alt: 'Early manually laid-out directory pages', cap: 'Early directory pages' } },
          { h: 'The direction I explored', body: 'Automate the repeated layout and production. The first useful step: generate a PDF from dynamic data while keeping it inside the design I had created.', img: { src: 'assets/directory/old-way.png', alt: 'The old way — creating each page one by one', cap: 'The old way: each page built one by one' } },
          { h: 'Decisions I made', body: 'I designed the cards, static pages, dynamic layouts and the whole book, then made them reusable components so one change could apply across the system.', img: { src: 'assets/directory/populated-page.png', alt: 'A reusable card component populated into a finished page', cap: 'Card → populated page' } },
          { h: 'What I refined', body: 'I reviewed the export as a page, not just in the browser — fixed progress to report each sheet, and tuned long names, section colours and backgrounds.', img: { src: 'assets/directory/export-recording.png', alt: 'The PDF export in progress, reporting each rendered sheet', cap: 'Export, reviewed as a page' } }
        ]
      },
      caseStudy: {
        meta: [
          'ROLE        Design and AI-assisted frontend development',
          'PROJECT     Directory Book',
          'DURATION    ~2–3 weeks once content and data were ready',
          'TOOLS       Illustrator, Claude Code, React 18, Vite, TanStack Router',
          'OUTCOME     Digital directory delivered; generated PDF ready, not yet printed'
        ],
        sections: [
          { h: 'Project overview, role and collaborators', body: 'For this directory project I designed the book and used Claude Code to help build a workflow that generates the digital directory from reusable layouts and dynamic data. I coordinated the design and digital production as a link between the client, stakeholders and our team. Backend developers handled the APIs and data, support helped with the dynamic content, and other contributors supplied and reviewed written material.' },
          { h: 'What I built', body: 'I translated my designs into reusable components for member cards, club information, committees and leadership pages. Shared directory data populated the dynamic layouts, while static pages stayed part of the overall book. The workflow brings the pages into a combined PDF, with section-level exports too; framed B5 layouts and a section colour system connect the page types into one publication.', img: { src: 'assets/directory/static-dynamic-pages.png', alt: 'Static and dynamic pages from the generated PDF', cap: 'Static and dynamic pages from the generated PDF' } },
          { h: 'How I used AI', body: 'I directed the development and automation through Claude Code, reviewing the output and refining how the designs worked with real content. The code was part of the process; my focus was the design, the real-content behaviour and the quality of the export.' },
          { h: 'Implementation challenges and refinements', body: 'One export issue was the progress feedback — it advanced by document, which could leave the bar stationary during a long section, so it was changed to report each rendered sheet. The output also needed refinement for long names, section colours and page backgrounds.', img: [{ src: 'assets/directory/pdf-gen-01.png', alt: 'PDF generation in progress — reporting each rendered sheet' }, { src: 'assets/directory/pdf-gen-02.png', alt: 'PDF generation continuing through a section' }] },
          { h: 'Outcome and current status', body: 'Used for one district so far; I handled design, development coordination, corrections and digital output in roughly two to three weeks once the complete data and content were ready. The digital directory has been delivered to the committee and can be shared with members on request. The automatically generated PDF is ready but has not yet been printed; previous manually produced directories were printed.', img: [{ src: 'assets/directory/digital-home.png', alt: 'Home page of the delivered digital directory', cap: 'Digital directory — home' }, { src: 'assets/directory/digital-sections.png', alt: 'Sections view of the delivered digital directory', cap: 'Digital directory — sections' }] },
          { h: 'What I learned', body: 'Removing repeated work gave me more attention for the design and corrections that needed judgment. Next I want to refine the workflow further — automatic page fillers, a lighter export option, and accessibility improvements to the online experience.' }
        ]
      }
    },
    {
      id: 'dashboard-redesign',
      title: 'Kaizen Events dashboard redesign',
      tag: 'Event dashboard · ~40 admin screens',
      preview: 'dashboard',
      summary: 'Giving an event dashboard a more considered design — a clearer visual direction, implemented with Claude Code.',
      process: {
        intro: 'I wanted a more coherent design while keeping familiar workflows understandable for the people using them.',
        stages: [
          { h: 'The problem I noticed', body: 'The dashboard had drifted — inconsistent typography, spacing and components across roughly 40 admin screens — while people needed their familiar workflows to stay clear.', img: { src: 'assets/kaizen-events/before-02-dashboard.jpg', alt: 'The dashboard before the redesign — inconsistent typography and spacing', cap: 'Dashboard, before' } },
          { h: 'The direction I explored', body: '“Give it a premium feel” was too vague and barely changed anything. I went back to examples and turned the impression I wanted into a specific design direction.', img: 'early AI result vs directed revision — to add' },
          { h: 'Decisions I made', body: 'Shared colour tokens, typography and reusable components; a navy, gold and red palette with light and dark themes; a colour-coded form-builder field library tied to its settings panel.', img: { src: 'assets/kaizen-events/design-system-swatches.jpg', alt: 'The design-system swatches — navy, gold and red palette with tokens', cap: 'Design-system swatches' } },
          { h: 'What I refined', body: 'I iterated until it matched what I had in mind, and kept the redesign separate from feature work that is still in progress.', img: { src: 'assets/kaizen-events/after-02-dashboard.jpg', alt: 'The dashboard after the redesign — consistent type, spacing and components', cap: 'Dashboard, after' } }
        ]
      },
      caseStudy: {
        meta: [
          'ROLE          Interface design and AI-assisted frontend implementation',
          'DURATION      ~1 week for the redesign',
          'TOOLS         ChatGPT, Claude Code, React, Tailwind CSS, reusable UI components',
          'COLLABORATION Backend developers and internal daily users'
        ],
        sections: [
          { h: 'Project overview, role and collaborators', body: 'I redesigned the Kaizen Events dashboard, using ChatGPT to explore ideas and Claude Code to help implement the frontend. I directed the frontend changes and reviewed their appearance; backend developers remained responsible for the APIs and underlying data. Internal team members who use the forms and financial sections daily reviewed those areas.' },
          { h: 'What I built', body: 'A refreshed visual direction across the dashboard built on shared colour tokens, typography and reusable components — a navy, gold and red palette with light and dark themes. The form builder uses a colour-coded field library and a settings panel visually connected to the selected field.', img: { cols: 2, items: [{ src: 'assets/kaizen-events/before-02-dashboard.jpg', alt: 'Dashboard before the redesign', cap: 'Dashboard · before' }, { src: 'assets/kaizen-events/after-02-dashboard.jpg', alt: 'Dashboard after the redesign', cap: 'Dashboard · after' }, { src: 'assets/kaizen-events/before-03-events-campaigns.jpg', alt: 'Events and campaigns list before', cap: 'Events & campaigns · before' }, { src: 'assets/kaizen-events/after-03-events-campaigns.jpg', alt: 'Events and campaigns list after', cap: 'Events & campaigns · after' }, { src: 'assets/kaizen-events/before-04-campaign-detail.jpg', alt: 'Campaign detail before', cap: 'Campaign detail · before' }, { src: 'assets/kaizen-events/after-04-campaign-detail.jpg', alt: 'Campaign detail after', cap: 'Campaign detail · after' }, { src: 'assets/kaizen-events/before-08-public-form.jpg', alt: 'Public registration form before', cap: 'Public form · before' }, { src: 'assets/kaizen-events/after-08-public-form.jpg', alt: 'Public registration form after', cap: 'Public form · after' }] } },
          { h: 'How I used AI', body: 'The project taught me that asking AI for a better-looking product is only a starting point. A vague instruction gave a vague interpretation; once I developed the idea and made my preferences explicit, the iterations became more useful. The improvement came from doing more of the design thinking before asking for implementation.' },
          { h: 'Implementation challenges and refinements', body: 'Keeping familiar tasks understandable was a design consideration — changes needed reviewing alongside the tasks people complete, especially in the forms and financial sections. The wider update includes templates, layouts and additional field types still being developed, so I keep the redesign separate from that feature work.', img: { cols: 2, items: [{ src: 'assets/kaizen-events/before-05-form-builder.jpg', alt: 'The form builder before the redesign', cap: 'Form builder · before' }, { src: 'assets/kaizen-events/after-05-form-builder-empty.jpg', alt: 'The redesigned form builder, empty state', cap: 'Form builder · after (empty)' }, { src: 'assets/kaizen-events/after-06-form-builder-fields.jpg', alt: 'The colour-coded field library in the form builder', cap: 'Field library' }, { src: 'assets/kaizen-events/after-07-form-builder-canvas.jpg', alt: 'A form being assembled on the builder canvas', cap: 'Builder canvas' }] } },
          { h: 'Outcome and current status', body: 'The redesign established a more consistent visual direction and a shared frontend foundation. The roughly one-week period covers the redesign; feedback changes and parts of the feature expansion continue in the next update. Requested changes from daily users are still pending — the review is part of ongoing improvement, not evidence every issue is resolved. I have not yet measured changes in task completion or support requests.' },
          { h: 'What I learned', body: 'I take more time now to work out the direction, collect examples and explain what I want to change. The project strengthened my interest in visual design — the small choices that change how an interface feels — and reminded me to connect those choices to the people using the product.' }
        ]
      }
    },
    {
      id: 'company-website',
      title: 'Kaizen company website',
      tag: 'Kaizen Infotech Solutions',
      preview: 'website',
      summary: 'Learning to turn animation ideas into a working website — motion explored in snippets, then a scroll-driven cube storyline integrated after the hero.',
      process: {
        intro: 'I explored motion as smaller sequences before bringing a chosen one into the site.',
        stages: [
          { h: 'The problem I noticed', body: 'The site needed to carry Kaizen’s story, and I wanted motion to be part of that — my first time getting polished animation flows through AI-assisted development.', img: { src: 'assets/kaizen/hero-reference.png', alt: 'Hero reference the Kaizen site took its direction from', cap: 'Hero reference' } },
          { h: 'The direction I explored', body: 'I explored animations as standalone snippets first. One followed a card sequence I specified: stack, then spread, then move through a spotlight.', img: { src: 'assets/kaizen/card-deck-prototype.png', alt: 'Standalone card-deck animation prototype — cards stack, spread, then pass through a spotlight', cap: 'Card-deck prototype' } },
          { h: 'Decisions I made', body: 'A cube storyline right after the hero — scrambled, to solved, breaking apart, into a circular form, with content revealed through scroll. I directed it and used Claude to implement.', img: 'cube storyboard — to add' },
          { h: 'What I refined', body: 'I adjusted card positions and scroll smoothness, then tuned animation speed after senior feedback. The card-deck stayed a separate prototype.', img: 'before/after smoothness — to add' }
        ]
      },
      caseStudy: {
        meta: [
          'ROLE       Website design, motion direction and AI-assisted development',
          'TIMELINE   February–October 2026, intermittent; ongoing as of 13 Oct',
          'CONTENT    Vansh, Marketing Head',
          'TOOLS      Claude Code, Claude Chat, Next.js, React, GSAP, Three.js'
        ],
        sections: [
          { h: 'Project overview, role and collaborators', body: 'I designed and developed the Kaizen Infotech Solutions website, using Claude Code for development and Claude Chat to explore specific scroll-based animations. I owned the website design, animation direction and AI-assisted development; Vansh, the marketing head, provided the content; senior colleagues reviewed the work and their feedback contributed to refinements in animation speed.' },
          { h: 'What I built', body: 'The company website implementation, with the cube storyline integrated into the homepage after the hero, plus standalone animation explorations that show how I developed the motion direction.', img: { src: 'assets/kaizen/cube-storyline.png', alt: 'Homepage hero followed by the integrated scroll-driven cube storyline', cap: 'Hero followed by the integrated cube storyline' } },
          { h: 'How I used AI', body: 'Claude Code supported development while Claude Chat helped with specific animation explorations. I defined what I wanted to see, reviewed the generated output and directed changes to the design and movement. My focus was the idea, the relationship between movement and content, and whether the result matched the experience I wanted.' },
          { h: 'Implementation challenges and refinements', body: 'An animation can be interesting on its own, but integrating it brings another set of decisions — the movement needs to sit alongside content and the pace needs to give that content room. Working in smaller pieces let me develop a flow, refine it, then bring it into the wider experience instead of solving everything in one instruction.', img: { src: 'assets/kaizen/card-deck-standalone.png', alt: 'Standalone card-deck animation exploration, kept separate from the site', cap: 'Standalone card-deck exploration' } },
          { h: 'Outcome and current status', body: 'The website is awaiting launch; I worked on it intermittently from February to October 2026, ongoing as of 13 October. The outcome I can show is the working implementation and the process behind it — visitor engagement and business results will need to be evaluated after release.', img: [{ src: 'assets/kaizen/site-hero.png', alt: 'Kaizen Infotech Solutions website — home page hero', cap: 'Home' }, { src: 'assets/kaizen/site-work.png', alt: 'Kaizen Infotech Solutions website — Our Work page', cap: 'Our Work' }, { src: 'assets/kaizen/site-blog.png', alt: 'Kaizen Infotech Solutions website — Blog page', cap: 'Blog' }] },
          { h: 'What I learned', body: 'Going straight to AI before developing an idea often left me asking for a result I could not clearly describe. Understanding the direction first let me give more precise instructions and make better use of the output. The project gave me a process to carry forward: work out the idea, explain it precisely, review the result, and refine it with feedback.' }
        ]
      }
    }
  ];
  var BY_ID = {};
  PROJECTS.forEach(function (p) { BY_ID[p.id] = p; });

  /* ---- small render helpers ---- */
  function imgFig(o) {
    return '<figure class="cs-shot">' +
      '<img loading="lazy" src="' + o.src + '" alt="' + (o.alt || '') + '">' +
      (o.cap ? '<figcaption>' + o.cap + '</figcaption>' : '') +
    '</figure>';
  }
  /* A stage/section image:
       string                 → dashed placeholder
       {src,alt,cap}          → one real screenshot
       [ ... ]                → screenshots in an auto-fit grid
       {cols:2, items:[ ... ]}→ screenshots in a fixed 2-up grid (before/after) */
  function imgPH(v) {
    if (!v) return '';
    if (typeof v === 'string') {
      return '<div class="img-ph"><span class="img-ph-ic">⌗</span><span>' + v + '</span></div>';
    }
    var items, cls = 'cs-shots';
    if (Array.isArray(v)) { items = v; if (v.length > 1) cls += ' cs-shots-multi'; }
    else if (v.items) { items = v.items; cls += v.cols === 2 ? ' cs-shots-2' : (v.items.length > 1 ? ' cs-shots-multi' : ''); }
    else { items = [v]; }
    return '<div class="' + cls + '">' + items.map(imgFig).join('') + '</div>';
  }
  function previewHTML(kind) {
    if (kind === 'dashboard') return '<span class="pv pv-dash" style="--a:#3b6bd6;--b:#c9a227">' +
      '<span class="pv-stats"><b></b><b></b><b></b></span>' +
      '<span class="pv-chart"><i style="height:38%"></i><i style="height:64%"></i><i style="height:48%"></i><i class="hi" style="height:92%"></i><i style="height:70%"></i></span></span>';
    if (kind === 'website') return '<span class="pv pv-web" style="--a:#6b4fd0">' +
      '<span class="pv-chrome"><i></i><i></i><i></i></span>' +
      '<span class="pv-hero"></span>' +
      '<span class="pv-copy"><span class="pv-bar"></span><span class="pv-btn"></span></span></span>';
    return '<span class="pv pv-dir" style="--a:#1f7a66">' +
      '<span class="pv-band"><span class="pv-ava"></span></span>' +
      '<span class="pv-lines"><span class="pv-h"></span>' +
      '<span class="pv-row"><i></i><i></i><i></i></span>' +
      '<span class="pv-row"><i></i><i></i><i></i></span>' +
      '<span class="pv-row"><i></i><i></i><i></i></span></span></span>';
  }
  function projectCards() {
    return PROJECTS.map(function (p) {
      return '<button class="proj-card" type="button" data-id="' + p.id + '">' +
        '<span class="proj-thumb">' + previewHTML(p.preview) + '</span>' +
        '<span class="proj-info"><span class="proj-title">' + p.title + '</span>' +
        '<span class="proj-tag">' + p.tag + '</span>' +
        '<span class="proj-sum">' + p.summary + '</span></span></button>';
    }).join('');
  }
  var STAGE_TONE = ['y', 'b', 'g', 'pk'];
  function processBoard(p) {
    var html = '<div class="fj-titlecard"><span class="fj-kick">Thinking &amp; Process</span>' +
      '<h3>' + p.title + '</h3><p class="fj-tc-tag">' + p.tag + '</p>' +
      '<p class="fj-intro">' + p.process.intro + '</p></div>';
    p.process.stages.forEach(function (s, i) {
      html += '<div class="fj-stage"><div class="fj-stage-label ' + STAGE_TONE[i % 4] + '">' + s.h + '</div>' +
        '<div class="fj-note">' + s.body + '</div>' + imgPH(s.img) + '</div>';
    });
    html += '<div class="fj-crosscard"><p>See the full build, decisions and outcome in the case study.</p>' +
      '<button class="fj-cross" type="button" data-go="' + p.id + '">See how I built it →</button></div>';
    return html;
  }
  function caseStudy(p) {
    var html = '<div class="cl-msg-user">Walk me through ' + p.title + ' — the full story.</div>' +
      '<div class="cl-msg"><div class="cl-case-h"><h2>' + p.title + '</h2><span class="cl-case-tag">' + p.tag + '</span></div>' +
      '<div class="cl-code">' + p.caseStudy.meta.join('\n') + '</div>';
    p.caseStudy.sections.forEach(function (s) {
      html += '<h4>' + s.h + '</h4><p>' + s.body + '</p>';
      if (s.img) html += imgPH(s.img);
    });
    html += '<div class="cl-crossrow"><button class="cl-cross" type="button" data-go="' + p.id + '">Explore my design process →</button>' +
      '<button class="cl-backproj" type="button">‹ Back to projects</button></div></div>';
    return html;
  }
  function sidebarNav(currentId) {
    return PROJECTS.map(function (p) {
      return '<button class="cl-nav" type="button" data-id="' + p.id + '"' +
        (p.id === currentId ? ' aria-current="true"' : '') + '>' + p.title + '</button>';
    }).join('');
  }

  /* ------------------------------------------------------------------ */
  /*  open / close — the dock drives one content window at a time        */
  /* ------------------------------------------------------------------ */
  var board = document.getElementById('pinboard');      /* Inspiration pin-board */
  var boardOpen = false;
  var openedFrom = null;                                 /* control to refocus on close */
  var lastView = { figjam: null, claude: null };         /* remember each app's place */

  function focusInto(ov) { var c = ov.querySelector('.app-close'); if (c) c.focus(); }
  function hideOverlayInstant(ov) { ov.classList.remove('is-open'); ov.hidden = true; }
  function restoreView(key) {
    if (key === 'figjam') { lastView.figjam ? showFigmaProject(lastView.figjam) : showFigmaList(); }
    else if (key === 'claude') { lastView.claude ? showClaudeProject(lastView.claude) : showClaudeList(); }
  }
  function refocusOpener() {
    if (openedFrom && openedFrom.focus) { try { openedFrom.focus(); } catch (err) {} }
    openedFrom = null;
  }

  function openApp(key, trigger) {
    var ov = overlays[key];
    if (!ov) return;
    if (openKey === key && !boardOpen) { focusInto(ov); return; }   /* re-click active: focus, never reset */
    if (!openKey && !boardOpen) openedFrom = trigger || document.activeElement;
    if (boardOpen) hidePinboardInstant();
    if (openKey && openKey !== key && overlays[openKey]) hideOverlayInstant(overlays[openKey]);
    openKey = key;
    ov.hidden = false;
    void ov.offsetWidth;
    ov.classList.add('is-open');
    restoreView(key);
    document.addEventListener('keydown', onKey);
    setActive(key);
    focusInto(ov);
    routeSync(key);
  }
  function closeApp() {
    if (!openKey) return;
    var ov = overlays[openKey];
    openKey = null;
    ov.classList.remove('is-open');
    document.removeEventListener('keydown', onKey);
    var hide = function (e) { if (e.target !== ov) return; ov.hidden = true; ov.removeEventListener('transitionend', hide); };
    ov.addEventListener('transitionend', hide);
    clearActive();
    refocusOpener();
    routeClear();
  }
  function onKey(e) { if (e.key === 'Escape') { e.preventDefault(); closeApp(); } }

  /* ---- Deep link: /#resume opens the résumé app; closing clears it ---- */
  function routeSync(key) {
    if (key === 'resume') { if (location.hash !== '#resume') location.hash = 'resume'; }
    else if (location.hash === '#resume') { history.replaceState(null, '', location.pathname + location.search); }
  }
  function routeClear() {
    if (location.hash === '#resume') history.replaceState(null, '', location.pathname + location.search);
  }
  window.addEventListener('hashchange', function () {
    if (location.hash === '#resume') { if (openKey !== 'resume') openApp('resume'); }
    else if (openKey === 'resume') { closeApp(); }
  });

  /* ---- Inspiration pin-board (separate overlay pattern) ---- */
  function hidePinboardInstant() {
    boardOpen = false;
    if (board) { board.classList.remove('is-open'); board.hidden = true; }
    document.removeEventListener('keydown', onKeyBoard);
  }
  function openPinboard(trigger) {
    if (!board) return;
    if (boardOpen) { var cb0 = board.querySelector('.board-close'); if (cb0) cb0.focus(); return; }
    if (!openKey) openedFrom = trigger || document.activeElement;
    if (openKey && overlays[openKey]) { hideOverlayInstant(overlays[openKey]); openKey = null; document.removeEventListener('keydown', onKey); }
    boardOpen = true;
    board.hidden = false;
    void board.offsetWidth;
    board.classList.add('is-open');
    document.addEventListener('keydown', onKeyBoard);
    setActive('inspiration');
    var cb = board.querySelector('.board-close');
    if (cb) cb.focus();
  }
  function closePinboard() {
    if (!boardOpen) return;
    boardOpen = false;
    board.classList.remove('is-open');
    document.removeEventListener('keydown', onKeyBoard);
    var onHide = function (e) { if (e.target !== board) return; board.hidden = true; board.removeEventListener('transitionend', onHide); };
    board.addEventListener('transitionend', onHide);
    clearActive();
    refocusOpener();
  }
  function onKeyBoard(e) { if (e.key === 'Escape') { e.preventDefault(); closePinboard(); } }

  /* navigate to a project in a given view, bringing that app into focus */
  function openProject(id, view) {
    if (view === 'process') { openApp('figjam'); showFigmaProject(id); }
    else { openApp('claude'); showClaudeProject(id); }
  }

  /* ------------------------------------------------------------------ */
  /*  DOCK: active indicator, bring-into-view, swipe-vs-tap              */
  /* ------------------------------------------------------------------ */
  var dock = document.querySelector('.dock');
  var dockRow = dock ? dock.querySelector('.dock-row') : null;
  var dockItems = dock ? Array.prototype.slice.call(dock.querySelectorAll('.dock-item[data-app]')) : [];
  var swiping = false;
  var dockGameActive = false;        /* true while the icon-launch game is running */
  var stopMagnify = function () {};  /* assigned by the magnification module below */

  function setActive(key) {
    dockItems.forEach(function (it) {
      if (it.getAttribute('data-app') === key) it.setAttribute('aria-current', 'true');
      else it.removeAttribute('aria-current');
    });
    bringDockItemIntoView(key);
  }
  function clearActive() { dockItems.forEach(function (it) { it.removeAttribute('aria-current'); }); }
  function bringDockItemIntoView(key) {
    if (swiping || !dockRow) return;
    var it = null;
    dockItems.forEach(function (d) { if (d.getAttribute('data-app') === key) it = d; });
    if (it && it.scrollIntoView) { try { it.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (err) { it.scrollIntoView(); } }
  }
  function dockGo(key, trigger) { if (key === 'inspiration') openPinboard(trigger); else openApp(key, trigger); }

  dockItems.forEach(function (it) {
    it.addEventListener('click', function () { dockGo(it.getAttribute('data-app'), it); });
    it.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !openKey && !boardOpen) it.blur();   /* Esc dismisses the tooltip, closes nothing */
    });
  });

  /* a drag/scroll on the dock must not fire a navigation (distinguish swipe from tap) */
  if (dockRow) {
    var dX = 0, dY = 0, moved = false;
    dockRow.addEventListener('pointerdown', function (e) { dX = e.clientX; dY = e.clientY; moved = false; swiping = true; });
    dockRow.addEventListener('pointermove', function (e) {
      if (Math.abs(e.clientX - dX) > 8 || Math.abs(e.clientY - dY) > 8) moved = true;
    });
    var endSwipe = function () { setTimeout(function () { swiping = false; moved = false; }, 80); };  /* clear moved after the gesture's own click, so a later keyboard Enter/Space isn't suppressed */
    window.addEventListener('pointerup', endSwipe);
    window.addEventListener('pointercancel', endSwipe);
    dockRow.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  }

  /* ------------------------------------------------------------------ */
  /*  DOCK magnification — macOS-style fisheye, rAF-eased to flow        */
  /*  like water: the icon under the cursor grows most, neighbours ease   */
  /*  down with a raised-cosine falloff, and the row spreads to match.    */
  /* ------------------------------------------------------------------ */
  (function () {
    if (!dockRow) return;
    var fine = false, reduced = false;
    try { fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches; } catch (e) {}
    try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    if (!fine || reduced) return;

    var MAX = 1.55, RANGE = 150, EASE = 0.23;
    var nodes = [], restCenter = [], pitches = [], iconW = [];
    var curS = [], curX = [], tgtS = [], tgtX = [];
    var measured = false, raf = 0, active = false;

    function measure() {
      nodes = Array.prototype.slice.call(dockRow.children).filter(function (el) {
        return el.classList && (el.classList.contains('dock-item') || el.classList.contains('dock-sep'));
      });
      nodes.forEach(function (el) {
        el.style.transition = 'none'; el.style.transform = '';
        var ic = el.querySelector('.dock-ic'); if (ic) { ic.style.transition = 'none'; ic.style.transform = ''; }
      });
      void dockRow.offsetWidth;
      restCenter = []; iconW = [];
      nodes.forEach(function (el) {
        var r = el.getBoundingClientRect();
        restCenter.push(r.left + r.width / 2);
        var ic = el.querySelector('.dock-ic');
        iconW.push(ic ? ic.getBoundingClientRect().width : 0);
      });
      pitches = [];
      for (var i = 0; i < restCenter.length - 1; i++) pitches.push(restCenter[i + 1] - restCenter[i]);
      var avg = pitches.length ? pitches.reduce(function (a, b) { return a + b; }, 0) / pitches.length : 56;
      RANGE = avg * 2.6;
      curS = restCenter.map(function () { return 1; });
      curX = restCenter.map(function () { return 0; });
      tgtS = curS.slice(); tgtX = curX.slice();
      measured = true;
    }
    function falloff(d) { return d >= RANGE ? 0 : 0.5 * (1 + Math.cos(Math.PI * d / RANGE)); }
    function setTargets(cursorX) {
      var n = restCenter.length, s = new Array(n), i;
      for (i = 0; i < n; i++) {
        s[i] = nodes[i].classList.contains('dock-item')
          ? 1 + (MAX - 1) * falloff(Math.abs(restCenter[i] - cursorX)) : 1;
      }
      var newPitch = [], newCenter = [restCenter[0]];
      for (i = 0; i < n - 1; i++) {
        newPitch[i] = pitches[i] + (s[i] - 1) * iconW[i] / 2 + (s[i + 1] - 1) * iconW[i + 1] / 2;
        newCenter[i + 1] = newCenter[i] + newPitch[i];
      }
      var a = 0;
      while (a < n - 1 && restCenter[a + 1] <= cursorX) a++;
      var frac = (a < n - 1) ? Math.max(0, Math.min(1, (cursorX - restCenter[a]) / (pitches[a] || 1)))
                             : (cursorX > restCenter[n - 1] ? 1 : 0);
      var shift = cursorX - (newCenter[a] + frac * (newPitch[a] || 0));
      for (i = 0; i < n; i++) { tgtS[i] = s[i]; tgtX[i] = (newCenter[i] + shift) - restCenter[i]; }
    }
    function apply() {
      if (dockGameActive) { raf = 0; return; }   /* the launch game owns the icons while it runs */
      var done = true, i;
      for (i = 0; i < nodes.length; i++) {
        curS[i] += (tgtS[i] - curS[i]) * EASE;
        curX[i] += (tgtX[i] - curX[i]) * EASE;
        if (Math.abs(tgtS[i] - curS[i]) > 0.001 || Math.abs(tgtX[i] - curX[i]) > 0.04) done = false;
        var el = nodes[i], ic = el.querySelector('.dock-ic');
        el.style.transition = 'none';
        el.style.transform = 'translateX(' + curX[i].toFixed(2) + 'px)';
        if (ic) { ic.style.transition = 'none'; ic.style.transform = 'scale(' + curS[i].toFixed(3) + ')'; }
      }
      raf = 0;
      if (!done) { raf = requestAnimationFrame(apply); }
      else if (!active) { clearRest(); }   /* settled at rest → hand transforms back to CSS (focus-visible) */
    }
    function clearRest() {
      nodes.forEach(function (el) {
        el.style.transform = ''; el.style.transition = '';
        var ic = el.querySelector('.dock-ic'); if (ic) { ic.style.transform = ''; ic.style.transition = ''; }
      });
    }
    function kick() { cancelAnimationFrame(raf); raf = requestAnimationFrame(apply); }   /* always reschedule → can't deadlock on a dropped frame */
    stopMagnify = function () { cancelAnimationFrame(raf); raf = 0; clearRest(); };      /* the game calls this to take over */
    var resetTimer = 0;

    dockRow.addEventListener('pointerenter', function (e) {
      if (dockGameActive || (e.pointerType && e.pointerType !== 'mouse')) return;
      clearTimeout(resetTimer);
      if (!measured) measure();
      active = true; setTargets(e.clientX); kick();
    });
    dockRow.addEventListener('pointermove', function (e) {
      if (dockGameActive || !active || (e.pointerType && e.pointerType !== 'mouse')) return;
      setTargets(e.clientX); kick();
    });
    dockRow.addEventListener('pointerleave', function (e) {
      if (dockGameActive || (e.pointerType && e.pointerType !== 'mouse')) return;
      active = false;
      for (var i = 0; i < tgtS.length; i++) { tgtS[i] = 1; tgtX[i] = 0; }
      kick();
      clearTimeout(resetTimer);
      resetTimer = setTimeout(function () {   /* definitive reset even if rAF is throttled (e.g. a background tab) */
        if (active) return;
        cancelAnimationFrame(raf); raf = 0;
        for (var i = 0; i < curS.length; i++) { curS[i] = 1; curX[i] = 0; }
        clearRest();
      }, 650);
    });
    window.addEventListener('resize', function () { measured = false; });
  })();

  /* ------------------------------------------------------------------ */
  /*  DOCK launch game — drag any icon and release to "fire" it; the shot  */
  /*  blasts the rest (near = knocked + fall, far = wind sway), then all   */
  /*  spring back to rest. Works with mouse AND touch; respects reduced-mo.*/
  /*  Touch: a horizontal swipe scrolls the dock (touch-action:pan-x); an  */
  /*  upward / diagonal flick on an icon slingshots it. A plain tap opens. */
  /* ------------------------------------------------------------------ */
  (function () {
    if (!dockRow) return;
    var reduced = false;
    try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    if (reduced) return;

    var S = [], raf = 0, drag = null, pend = null, touchDrag = false, activeId = null;
    var playing = false, savedSL = 0;
    var startX = 0, startY = 0, moved = false, pX = 0, pY = 0, pT = 0, flvx = 0, flvy = 0;
    var K = 0.10, DP = 0.88, RK = 0.09, RD = 0.88;   /* spring stiffness / damping (pos + rotation) */

    /* On mobile the row is a horizontal scroller (overflow-x:auto), which coerces
       overflow-y to auto and would clip a flung icon. While the game runs we lift
       the row to overflow:visible; that resets scrollLeft, so we offset the row by
       the old scroll amount to keep everything visually put. */
    function enterPlay() {
      if (playing) return;
      playing = true;
      savedSL = dockRow.scrollLeft || 0;
      if (dock) dock.classList.add('playing');
      dockRow.classList.add('playing');
      dockRow.style.transform = savedSL ? 'translateX(' + (-savedSL) + 'px)' : '';
    }
    function endPlay() {
      if (!playing) return;
      playing = false;
      if (dock) dock.classList.remove('playing');
      dockRow.classList.remove('playing');
      dockRow.style.transform = '';
      try { dockRow.scrollLeft = savedSL; } catch (e) {}
      Array.prototype.forEach.call(dockRow.querySelectorAll('.dock-ic'), function (ic) { ic.style.transition = ''; });  /* hand the .22s hover transition back */
    }

    function measure() {
      /* clear any in-flight transforms first so we read true rest positions
         (getBoundingClientRect already includes the enterPlay row offset) */
      var items = Array.prototype.slice.call(dockRow.querySelectorAll('.dock-item'));
      items.forEach(function (item) {
        var ic = item.querySelector('.dock-ic');
        if (ic) { ic.style.transform = ''; ic.style.transition = 'none'; }  /* rAF drives it; kill the CSS .22s so it tracks the finger (esp. on touch, where magnify never set it) */
        item.style.transform = ''; item.style.zIndex = '';
      });
      void dockRow.offsetWidth;
      S = items.map(function (item) {
        var ic = item.querySelector('.dock-ic'), r = ic.getBoundingClientRect();
        return { item: item, ic: ic, cx: r.left + r.width / 2, cy: r.top + r.height / 2,
                 ox: 0, oy: 0, vx: 0, vy: 0, rot: 0, vrot: 0 };
      });
    }
    function find(item) { for (var i = 0; i < S.length; i++) if (S[i].item === item) return S[i]; return null; }
    function render() {
      for (var i = 0; i < S.length; i++) {
        var o = S[i];
        if (o.ox || o.oy || o.rot || o === drag) {
          o.ic.style.transform = 'translate(' + o.ox.toFixed(1) + 'px,' + o.oy.toFixed(1) + 'px) rotate(' + o.rot.toFixed(1) + 'deg)' + (o === drag ? ' scale(1.12)' : '');
          o.item.style.zIndex = '60';
        } else { o.ic.style.transform = ''; o.item.style.zIndex = ''; }
      }
    }
    function step() {
      var moving = false, i, o;
      for (i = 0; i < S.length; i++) {
        o = S[i];
        if (o === drag) { moving = true; continue; }   /* held icon follows the cursor */
        o.vx = (o.vx - K * o.ox) * DP; o.vy = (o.vy - K * o.oy) * DP;
        o.ox += o.vx; o.oy += o.vy;
        o.vrot = (o.vrot - RK * o.rot) * RD; o.rot += o.vrot;
        if (Math.abs(o.ox) > 0.2 || Math.abs(o.oy) > 0.2 || Math.abs(o.vx) > 0.2 ||
            Math.abs(o.vy) > 0.2 || Math.abs(o.rot) > 0.3 || Math.abs(o.vrot) > 0.3) moving = true;
        else { o.ox = o.oy = o.vx = o.vy = o.rot = o.vrot = 0; }
      }
      render();
      if (moving || drag) { raf = requestAnimationFrame(step); }
      else { raf = 0; dockGameActive = false; endPlay(); }   /* settled → restore the scroller */
    }
    function kick() { cancelAnimationFrame(raf); raf = requestAnimationFrame(step); }

    function launch(o, vx, vy) {
      o.vx = vx; o.vy = vy; o.vrot = Math.max(-18, Math.min(18, vx * 0.5));
      var sp = Math.sqrt(vx * vx + vy * vy) || 1, dx = vx / sp, dy = vy / sp, R = 340;
      for (var i = 0; i < S.length; i++) {
        var t = S[i]; if (t === o) continue;
        var ex = t.cx - o.cx, ey = t.cy - o.cy, d = Math.sqrt(ex * ex + ey * ey);
        var f = Math.max(0, 1 - d / R); if (f <= 0) continue;
        f = f * f;                                   /* sharpen: near ≫ far (far = faint "wind") */
        var rx = d ? ex / d : dx, ry = d ? ey / d : dy, mag = 48 * f;
        t.vx += (rx * 0.85 + dx * 0.4) * mag;           /* mostly pushed away from the shot, + a shot-dir bias */
        t.vy += (ry * 0.55 + dy * 0.4) * mag + 22 * f;  /* + downward so the near ones get knocked down / fall */
        t.vrot += (rx >= 0 ? 1 : -1) * 38 * f;
      }
      dockGameActive = true;
      try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) {}
      kick();
    }

    /* threshold crossed with launch intent → take over the icon */
    function beginDrag(e) {
      var fresh = !playing;                            /* don't re-measure into a still-settling launch */
      if (fresh) {
        stopMagnify();                                 /* clear magnify transforms BEFORE reading rest positions */
        enterPlay();                                   /* lift the scroll clip */
        measure();                                     /* read rest positions (includes the enterPlay offset) */
      }
      drag = find(pend); pend = null;
      if (!drag) { if (fresh) endPlay(); return; }
      moved = true; dockGameActive = true;
      try { dockRow.setPointerCapture(e.pointerId); } catch (err) {}
      drag.ox = e.clientX - drag.cx; drag.oy = e.clientY - drag.cy;
      pX = e.clientX; pY = e.clientY; pT = e.timeStamp || 0; flvx = flvy = 0;
      kick();
    }

    dockRow.addEventListener('pointerdown', function (e) {
      if (e.button != null && e.button !== 0) return;  /* primary button only */
      if (drag || pend) return;                        /* one icon at a time */
      var item = e.target && e.target.closest ? e.target.closest('.dock-item') : null;
      if (!item) return;
      pend = item; touchDrag = !!(e.pointerType && e.pointerType !== 'mouse');
      activeId = e.pointerId;                           /* only this pointer drives/ends the gesture */
      startX = e.clientX; startY = e.clientY; moved = false;
    });
    window.addEventListener('pointermove', function (e) {
      if (activeId !== null && e.pointerId !== activeId) return;   /* ignore a 2nd finger */
      if (drag) {
        drag.ox = e.clientX - drag.cx; drag.oy = e.clientY - drag.cy;
        var t = e.timeStamp || (pT + 16), dt = Math.max(1, t - pT);
        flvx = (e.clientX - pX) / dt * 16; flvy = (e.clientY - pY) / dt * 16;
        pX = e.clientX; pY = e.clientY; pT = t; kick();
        return;
      }
      if (!pend) return;
      var dx = e.clientX - startX, dy = e.clientY - startY;
      if ((dx * dx + dy * dy) <= 64) return;           /* under ~8px → undecided */
      if (touchDrag && Math.abs(dy) < Math.abs(dx)) { pend = null; return; }  /* horizontal → let the dock scroll */
      beginDrag(e);                                    /* mouse: any direction · touch: vertical/diagonal flick */
    });
    window.addEventListener('pointerup', function (e) {
      if (activeId !== null && e.pointerId !== activeId) return;   /* ignore a 2nd finger's release */
      activeId = null; pend = null;
      if (!drag) return;
      var o = drag; drag = null;
      if (!moved) return;                              /* a tap → let the normal click open the app */
      var lvx = o.ox * 0.14 + flvx * 0.6, lvy = o.oy * 0.14 + flvy * 0.6;
      var sp = Math.sqrt(lvx * lvx + lvy * lvy), cap = 58;
      if (sp > cap) { lvx = lvx / sp * cap; lvy = lvy / sp * cap; }
      if (sp < 5) { kick(); return; }                  /* barely moved → just spring home */
      launch(o, lvx, lvy);
    });
    window.addEventListener('pointercancel', function (e) {
      if (activeId !== null && e.pointerId !== activeId) return;
      activeId = null; pend = null; if (drag) { drag = null; kick(); }
    });
    window.addEventListener('resize', function () { if (playing && !drag) measure(); });  /* orientation / URL-bar change mid-play → re-read centers (settling icons snap, then end cleanly) */
  })();

  /* ---- hero: Explore my work (→ Case Studies list) / Get to know me (→ About) ---- */
  function exploreWork(trigger) {
    lastView.claude = null;
    if (openKey === 'claude') showClaudeList();
    else openApp('claude', trigger);
  }
  var heroExplore = document.querySelector('.hero-explore');
  var heroMeet = document.querySelector('.hero-meet');
  if (heroExplore) heroExplore.addEventListener('click', function () { exploreWork(heroExplore); });
  if (heroMeet) heroMeet.addEventListener('click', function () { openApp('about', heroMeet); });

  /* ---- any [data-open-app] control inside content (e.g. About → View résumé) ---- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-open-app]'), function (b) {
    b.addEventListener('click', function () { openApp(b.getAttribute('data-open-app'), b); });
  });

  /* ---- mobile "Change wallpaper" → advance the hero's world ---- */
  var wpBtn = document.querySelector('.wallpaper-btn');
  var heroEl = document.querySelector('hero-webgl');
  if (wpBtn && heroEl) {
    wpBtn.addEventListener('click', function () { if (typeof heroEl._trigger === 'function') heroEl._trigger(); });
  }

  /* ---- pin-board controls (close, backdrop, placeholder links) ---- */
  if (board) {
    var bClose = board.querySelector('.board-close');
    if (bClose) bClose.addEventListener('click', closePinboard);
    board.addEventListener('click', function (e) { if (e.target === board) closePinboard(); });
    Array.prototype.forEach.call(board.querySelectorAll('.polaroid'), function (a) {
      a.addEventListener('click', function (e) { if (a.getAttribute('href') === '#') e.preventDefault(); });
    });
  }

  /* ---- generic close wiring (every .app-close + backdrop click) ---- */
  Object.keys(overlays).forEach(function (k) {
    var ov = overlays[k];
    if (!ov) return;
    ov.addEventListener('mousedown', function (e) { if (e.target === ov) ov._bgdown = true; });
    ov.addEventListener('click', function (e) {
      if (e.target === ov && ov._bgdown) closeApp();
      ov._bgdown = false;
    });
    Array.prototype.forEach.call(ov.querySelectorAll('.app-close'), function (c) {
      c.addEventListener('click', closeApp);
    });
  });

  /* ---- drag-to-pan + zoom ---- */
  function makePannable(viewport, opts) {
    if (!viewport) return null;
    var content = viewport.querySelector('.canvas-content');
    if (!content) return null;
    opts = opts || {};
    var ix = opts.x || 0, iy = opts.y || 0, iz = opts.z || 1;
    var tx = ix, ty = iy, z = iz;
    var minZ = opts.minZ || 0.25, maxZ = opts.maxZ || 2.5;
    var dragging = false, sx = 0, sy = 0, stx = 0, sty = 0;
    var pctEl = opts.pct || null;
    function apply() {
      content.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + z + ')';
      if (pctEl) pctEl.textContent = Math.round(z * 100) + '%';
    }
    apply();
    viewport.addEventListener('pointerdown', function (e) {
      if (e.target.closest && e.target.closest('button, a, [contenteditable="true"], .fj-added')) return;
      if (opts.canPan && !opts.canPan(e)) return;   /* a drawing/placement tool owns this drag */
      dragging = true; sx = e.clientX; sy = e.clientY; stx = tx; sty = ty;
      try { viewport.setPointerCapture(e.pointerId); } catch (err) {}
      viewport.classList.add('grabbing');
    });
    viewport.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      tx = stx + (e.clientX - sx); ty = sty + (e.clientY - sy); apply();
    });
    function end() { dragging = false; viewport.classList.remove('grabbing'); }
    viewport.addEventListener('pointerup', end);
    viewport.addEventListener('pointercancel', end);
    viewport.addEventListener('pointerleave', end);
    viewport.addEventListener('wheel', function (e) {
      e.preventDefault();
      var prev = z;
      z = Math.min(maxZ, Math.max(minZ, z * (e.deltaY < 0 ? 1.12 : 0.89)));
      var r = viewport.getBoundingClientRect();
      var cx = e.clientX - r.left, cy = e.clientY - r.top;
      tx = cx - (cx - tx) * (z / prev); ty = cy - (cy - ty) * (z / prev); apply();
    }, { passive: false });
    return {
      zoomBy: function (f) {
        var prev = z;
        z = Math.min(maxZ, Math.max(minZ, z * f));
        var r = viewport.getBoundingClientRect();
        var cx = r.width / 2, cy = r.height / 2;
        tx = cx - (cx - tx) * (z / prev); ty = cy - (cy - ty) * (z / prev); apply();
      },
      screenToContent: function (clientX, clientY) {
        var r = viewport.getBoundingClientRect();
        return { x: (clientX - r.left - tx) / z, y: (clientY - r.top - ty) / z };
      },
      reset: function () { tx = ix; ty = iy; z = iz; apply(); }
    };
  }
  var fjTool = { name: 'move' };
  var fjPan = makePannable(document.querySelector('#app-figjam .fj-proc-viewport'),
    { x: 44, y: 40, z: 0.74, pct: document.querySelector('#app-figjam .pct'),
      canPan: function () { return fjTool.name === 'move' || fjTool.name === 'hand'; } });
  /* The Illustrator / Visual Design window is driven by its own multi-document
     engine (initVisualDesign, below) — not makePannable — so it can hold several
     documents, each with its own zoom/pan, plus fly-to and layer highlighting. */
  function wireZoom(sel, pan) {
    var box = document.querySelector(sel);
    if (!box || !pan) return;
    var btns = box.querySelectorAll('button');
    if (btns[0]) btns[0].addEventListener('click', function () { pan.zoomBy(0.83); });
    if (btns[1]) btns[1].addEventListener('click', function () { pan.zoomBy(1.2); });
  }
  wireZoom('#app-figjam .zoomctl', fjPan);

  /* ---- FigJam board tools: pen (draw), sticky, shape, text, comment ---- */
  function fjFocusSoon(el) {
    setTimeout(function () {
      el.focus();
      try {
        var r = document.createRange(); r.selectNodeContents(el);
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      } catch (e) {}
    }, 0);
  }
  function fjInk(board) {
    var svg = board.querySelector('svg.fj-ink');
    if (!svg) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'fj-ink');
      board.appendChild(svg);
    }
    return svg;
  }
  function fjStartStroke(board, pt) {
    var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('class', 'fj-stroke');
    fjInk(board).appendChild(path);
    var pts = [pt];
    function render() {
      var d = 'M' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1);
      for (var i = 1; i < pts.length; i++) d += ' L' + pts[i].x.toFixed(1) + ' ' + pts[i].y.toFixed(1);
      path.setAttribute('d', d);
    }
    render();
    return {
      add: function (p) { pts.push(p); render(); },
      finish: function () { if (pts.length < 2) path.remove(); }
    };
  }
  function fjPlace(board, cls, pt, dx, dy, editable, txt, html) {
    var el = document.createElement('div');
    el.className = cls + ' fj-added';
    el.style.left = (pt.x - dx) + 'px';
    el.style.top = (pt.y - dy) + 'px';
    if (html) el.innerHTML = html;
    else if (txt != null) el.textContent = txt;
    if (editable) el.setAttribute('contenteditable', 'true');
    board.appendChild(el);
    if (editable) fjFocusSoon(el);
    return el;
  }
  function initFigjamTools(rootEl, pan, state) {
    if (!rootEl || !pan) return;
    var viewport = rootEl.querySelector('.fj-proc-viewport');
    var board = rootEl.querySelector('.fj-board');
    var dock = rootEl.querySelector('.fj-dock');
    if (!viewport || !board || !dock) return;
    var tools = dock.querySelectorAll('.t');
    function setTool(name) {
      state.name = name;
      Array.prototype.forEach.call(tools, function (t) {
        t.classList.toggle('sel', t.getAttribute('data-tool') === name);
      });
      var place = (name !== 'move' && name !== 'hand');
      viewport.style.cursor = name === 'pen' ? 'crosshair' : place ? 'copy' : '';
    }
    dock.addEventListener('click', function (e) {
      var t = e.target.closest('.t'); if (!t) return;
      var name = t.getAttribute('data-tool'); if (!name) return;
      setTool(name === 'more' ? 'sticky' : name);
    });
    var stroke = null;
    viewport.addEventListener('pointerdown', function (e) {
      var tool = state.name;
      if (tool === 'move' || tool === 'hand') return;              /* panning handled by makePannable */
      if (e.target.closest('button, a, .fj-added')) return;        /* don't stack onto an existing item */
      var pt = pan.screenToContent(e.clientX, e.clientY);
      if (tool === 'pen') {
        e.preventDefault();
        stroke = fjStartStroke(board, pt);
        try { viewport.setPointerCapture(e.pointerId); } catch (err) {}
        return;
      }
      if (tool === 'sticky') fjPlace(board, 'sticky y', pt, 78, 22, true, 'New note');
      else if (tool === 'shape') fjPlace(board, 'fj-shape', pt, 60, 40, false);
      else if (tool === 'text') fjPlace(board, 'fj-text', pt, 0, 12, true, 'Text');
      else if (tool === 'comment') fjPlace(board, 'fj-pin', pt, 6, 28, false, null,
        '<svg viewBox="0 0 24 24"><path d="M5 4h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H10l-5 4V5a1 1 0 0 1 1-1z"/></svg>');
      setTool('move');                                             /* one placement, then back to move */
    });
    viewport.addEventListener('pointermove', function (e) {
      if (!stroke) return;
      stroke.add(pan.screenToContent(e.clientX, e.clientY));
    });
    function endStroke() { if (stroke) { stroke.finish(); stroke = null; } }
    viewport.addEventListener('pointerup', endStroke);
    viewport.addEventListener('pointercancel', endStroke);
  }
  initFigjamTools(document.querySelector('#app-figjam'), fjPan, fjTool);

  /* ------------------------------------------------------------------ */
  /*  FIGMA — Thinking & Process (project list + process board)          */
  /* ------------------------------------------------------------------ */
  var fj = overlays.figjam;
  function showFigmaList() {
    if (!fj) return;
    lastView.figjam = null;
    fj.querySelector('.fj-projects').hidden = false;
    fj.querySelector('.fj-proc').hidden = true;
    var crumb = fj.querySelector('.fj-crumb'); if (crumb) crumb.hidden = true;
  }
  function showFigmaProject(id) {
    if (!fj) return;
    var p = BY_ID[id]; if (!p) return;
    lastView.figjam = id;
    fj.querySelector('.fj-board').innerHTML = processBoard(p);
    fj.querySelector('.fj-projects').hidden = true;
    fj.querySelector('.fj-proc').hidden = false;
    var crumb = fj.querySelector('.fj-crumb'); if (crumb) crumb.hidden = false;
    if (fjPan) fjPan.reset();
  }
  if (fj) {
    fj.querySelector('.fj-projects').innerHTML =
      '<div class="proj-head"><span class="app-introline fj-introline">Before the pixels made sense 💭</span><h2>Thinking &amp; Process</h2><p>A guided look at how I approached each project — the problems I noticed, the directions I explored and the decisions I made. Open a project to explore its board.</p></div>' +
      projectCards();
    fj.addEventListener('click', function (e) {
      var card = e.target.closest('.proj-card'); if (card) { showFigmaProject(card.getAttribute('data-id')); return; }
      var cross = e.target.closest('.fj-cross'); if (cross) { openProject(cross.getAttribute('data-go'), 'case-study'); return; }
      var back = e.target.closest('.fj-backproj'); if (back) { showFigmaList(); }
    });
  }

  /* ------------------------------------------------------------------ */
  /*  CLAUDE CODE — Case Studies & Builds (project list + case study)    */
  /* ------------------------------------------------------------------ */
  var cl = overlays.claude;
  function showClaudeList() {
    if (!cl) return;
    lastView.claude = null;
    cl.querySelector('.cl-projects').hidden = false;
    cl.querySelector('.cl-case').hidden = true;
    cl.querySelector('.cl-proj-nav').innerHTML = sidebarNav(null);
    var doc = cl.querySelector('.cl-doc'); if (doc) doc.textContent = 'Case Studies & Builds';
    var sc = cl.querySelector('.cl-scroll'); if (sc) sc.scrollTop = 0;
  }
  function showClaudeProject(id) {
    if (!cl) return;
    var p = BY_ID[id]; if (!p) return;
    lastView.claude = id;
    cl.querySelector('.cl-case').innerHTML = caseStudy(p);
    cl.querySelector('.cl-projects').hidden = true;
    cl.querySelector('.cl-case').hidden = false;
    cl.querySelector('.cl-proj-nav').innerHTML = sidebarNav(id);
    var doc = cl.querySelector('.cl-doc'); if (doc) doc.textContent = p.title;
    var sc = cl.querySelector('.cl-scroll'); if (sc) sc.scrollTop = 0;
  }
  if (cl) {
    cl.querySelector('.cl-projects').innerHTML =
      '<div class="proj-head"><span class="app-introline cl-introline">I had a plan. Then we built it. 🛠️</span><h2>Case Studies &amp; Builds</h2><p>The full story of each project — what I built, how I used AI, the outcome and what I learned. Open a project to read its case study.</p></div>' +
      projectCards();
    cl.querySelector('.cl-proj-nav').innerHTML = sidebarNav(null);
    cl.addEventListener('click', function (e) {
      var card = e.target.closest('.proj-card'); if (card) { showClaudeProject(card.getAttribute('data-id')); return; }
      var nav = e.target.closest('.cl-nav'); if (nav) { showClaudeProject(nav.getAttribute('data-id')); return; }
      var cross = e.target.closest('.cl-cross'); if (cross) { openProject(cross.getAttribute('data-go'), 'process'); return; }
      var back = e.target.closest('.cl-backproj'); if (back) { showClaudeList(); var d = cl.querySelector('.cl-doc'); if (d) d.textContent = 'Case Studies & Builds'; }
    });
  }

  /* ------------------------------------------------------------------ */
  /*  ILLUSTRATOR — Visual Design: multi-document workspace engine        */
  /*  Renders tabs, canvases and the Artboards/Layers panels from         */
  /*  window.VISUAL_DOCS. Each document keeps its own zoom + pan; the      */
  /*  Artboards panel flies the camera to a board; hovering a Layers row   */
  /*  outlines that element with an Illustrator-style selection box.       */
  /* ------------------------------------------------------------------ */
  (function initVisualDesign() {
    var ov = overlays.illustrator;
    var docs = window.VISUAL_DOCS;
    if (!ov || !docs || !docs.length) return;

    var viewport   = ov.querySelector('.ai-viewport');
    var tabsEl     = ov.querySelector('.ai-tabs');
    var introEl    = ov.querySelector('.ai-introline');
    var pctEl      = ov.querySelector('.ai-statusbar .pct');
    var modeEl     = ov.querySelector('.ai-statusbar .ai-mode');
    var abPanel    = ov.querySelector('.ai-artboards');
    var layerPanel = ov.querySelector('.ai-layers');
    var zoomBtns   = ov.querySelectorAll('#app-illustrator .zoomctl button');
    if (!viewport || !tabsEl || !abPanel || !layerPanel) return;

    var MINZ = 0.25, MAXZ = 2.5;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var state = {};        /* id -> { tx, ty, z, inited } — per-document view */
    var activeId = null;
    var raf = null;        /* in-flight fly-to animation handle */

    function esc(s) {
      return String(s).replace(/[&<>"]/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
      });
    }
    function byId(id) { for (var i = 0; i < docs.length; i++) if (docs[i].id === id) return docs[i]; return null; }
    function canvasOf(id) { return viewport.querySelector('.ai-canvas[data-doc="' + id + '"]'); }
    function clampZ(z) { return Math.max(MINZ, Math.min(MAXZ, z)); }

    /* --- selection box (hover highlight driven by the Layers panel) --- */
    var selBox = document.createElement('div');
    selBox.className = 'ai-selbox';
    selBox.hidden = true;
    selBox.innerHTML = '<i></i><i></i><i></i><i></i>';
    viewport.appendChild(selBox);
    function hideSel() { selBox.hidden = true; }
    function showSelFor(abId) {
      var c = canvasOf(activeId); if (!c) { hideSel(); return; }
      var el = c.querySelector('.ab-piece[data-ab="' + abId + '"] .artboard');
      if (!el) { hideSel(); return; }
      var vr = viewport.getBoundingClientRect(), er = el.getBoundingClientRect();
      selBox.style.left   = (er.left - vr.left) + 'px';
      selBox.style.top    = (er.top - vr.top) + 'px';
      selBox.style.width  = er.width + 'px';
      selBox.style.height = er.height + 'px';
      selBox.hidden = false;
    }

    /* --- build canvases for data-rendered (non-prerendered) documents --- */
    function stickerSVG(kind) {
      if (kind === 'wip') return '<div class="ab-sticker st-wip" aria-hidden="true">WIP ✏️</div>';
      return '';
    }
    function renderArtboard(a) {
      return '<div class="ab-piece" data-ab="' + esc(a.id) + '" style="left:' + a.x +
        'px; top:' + a.y + 'px; width:' + a.w + 'px;">' +
        '<div class="artboard" style="width:' + a.w + 'px; height:' + a.h + 'px;">' +
          '<span class="ab-name">' + esc(a.name) + '</span>' +
          (a.content || '') + (a.sticker ? stickerSVG(a.sticker) : '') +
        '</div>' +
        (a.cap ? '<div class="ab-cap">' + esc(a.cap) + '</div>' : '') +
      '</div>';
    }
    docs.forEach(function (d) {
      if (d.prerendered || canvasOf(d.id)) return;
      var c = document.createElement('div');
      c.className = 'ai-canvas canvas-content';
      c.setAttribute('data-doc', d.id);
      c.hidden = true;
      if (d.canvasW) c.style.width = d.canvasW + 'px';
      if (d.canvasH) c.style.height = d.canvasH + 'px';
      c.innerHTML = (d.artboards || []).map(renderArtboard).join('');
      viewport.insertBefore(c, selBox);
    });
    /* Remember each board's authored position so the mobile stack can be undone. */
    Array.prototype.forEach.call(viewport.querySelectorAll('.ab-piece'), function (p) {
      p._orig = { left: p.style.left, top: p.style.top, width: p.style.width };
    });

    /* ================= hand-drawn annotation layer (roughjs) ================= */
    var INK = '#1A462D', LEAF = '#6A9E37', RED = '#D64545';
    var annoRAF = null;
    function getRough(svg) { return window.rough ? window.rough.svg(svg) : null; }
    function svgNode(tag, attrs) {
      var e = document.createElementNS('http://www.w3.org/2000/svg', tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      return e;
    }
    function strokePaths(root) { return Array.prototype.slice.call(root.querySelectorAll('path,line,ellipse,circle,polyline')); }
    function findAb(d, id) { for (var i = 0; i < d.artboards.length; i++) if (d.artboards[i].id === id) return d.artboards[i]; return null; }

    function roughArrow(rc, parent, x1, y1, x2, y2, bow, color, seed) {
      var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
      var nx = -dy / len, ny = dx / len, cxp = mx + nx * (bow || 0), cyp = my + ny * (bow || 0);
      var opts = { stroke: color, strokeWidth: 2.2, roughness: 1.4, bowing: 1, seed: seed || 1 };
      var d = 'M' + x1 + ' ' + y1 + ' Q' + cxp + ' ' + cyp + ' ' + x2 + ' ' + y2;
      parent.appendChild(rc ? rc.path(d, opts) : svgNode('path', { d: d, fill: 'none', stroke: color, 'stroke-width': 2.2 }));
      var ang = Math.atan2(y2 - cyp, x2 - cxp), hl = 15, sp = 0.44;
      for (var s = -1; s <= 1; s += 2) {
        var a = ang + Math.PI - s * sp, hx = x2 + Math.cos(a) * hl, hy = y2 + Math.sin(a) * hl;
        parent.appendChild(rc ? rc.line(x2, y2, hx, hy, opts) : svgNode('line', { x1: x2, y1: y2, x2: hx, y2: hy, stroke: color, 'stroke-width': 2.2 }));
      }
    }
    function roughUnderline(rc, parent, an) {
      var c = an.color || LEAF, o = { stroke: c, strokeWidth: 2.4, roughness: 2, bowing: 2.5, seed: an.seed || 1 };
      var d = 'M' + an.x + ' ' + an.y + ' q' + (an.w / 2) + ' 7 ' + an.w + ' 0';
      parent.appendChild(rc ? rc.path(d, o) : svgNode('path', { d: d, fill: 'none', stroke: c, 'stroke-width': 2.4 }));
    }
    function roughCircle(rc, parent, an) {
      var cx = an.x + an.w / 2, cy = an.y + an.h / 2, c = an.color || LEAF;
      var o = { stroke: c, strokeWidth: 2.6, roughness: 1.7, bowing: 1.5, seed: an.seed || 1 };
      parent.appendChild(rc ? rc.ellipse(cx, cy, an.w, an.h, o) : svgNode('ellipse', { cx: cx, cy: cy, rx: an.w / 2, ry: an.h / 2, fill: 'none', stroke: c, 'stroke-width': 2.6 }));
    }
    function roughPointer(rc, parent, an) {
      var o = { stroke: INK, strokeWidth: 1.8, roughness: 1.4, seed: (an.seed || 1) + 5 };
      parent.appendChild(rc ? rc.line(an.x + 12, an.y - 2, an.pointer.x, an.pointer.y, o) : svgNode('line', { x1: an.x + 12, y1: an.y - 2, x2: an.pointer.x, y2: an.pointer.y, stroke: INK, 'stroke-width': 1.8 }));
    }
    function stickerInner(kind, text) {
      if (kind === 'approved') return '<span class="st-stamp">' + esc(text || 'APPROVED ✓') + '</span>';
      if (kind === 'coffeeRing') return '';
      return '<span class="st-txt">' + esc(text || (kind === 'wip' ? 'WIP ✏️' : kind)) + '</span>';
    }
    function htmlAbsNode(cls, an, extra) {
      var d = document.createElement('div');
      d.className = cls;
      d.style.cssText = 'left:' + an.x + 'px;top:' + an.y + 'px;' + (extra || '');
      return d;
    }
    function buildBoardAnno(a) {
      var art = viewport.querySelector('.ab-piece[data-ab="' + a.id + '"] .artboard');
      if (!art) return;
      var anno = document.createElement('div');
      anno.className = 'ab-anno';
      var svg = svgNode('svg', { 'class': 'ab-anno-svg', viewBox: '0 0 ' + a.w + ' ' + a.h });
      anno.appendChild(svg);
      var rc = getRough(svg);
      (a.annotations || []).forEach(function (an) {
        if (an.type === 'arrow') roughArrow(rc, svg, an.x1, an.y1, an.x2, an.y2, an.bow || 0, an.color || INK, an.seed);
        else if (an.type === 'underline') roughUnderline(rc, svg, an);
        else if (an.type === 'circle') roughCircle(rc, svg, an);
        else if (an.type === 'highlight') anno.appendChild(htmlAbsNode('cs-hl', an, 'width:' + an.w + 'px;height:' + an.h + 'px;--hl:' + (an.color || LEAF)));
        else if (an.type === 'note') { var n = htmlAbsNode('cs-note', an, (an.w ? 'width:' + an.w + 'px;' : '') + '--rot:' + (an.rot || 0) + 'deg'); n.textContent = an.text || ''; anno.appendChild(n); if (an.pointer) roughPointer(rc, svg, an); }
        else if (an.type === 'emoji') { var e = htmlAbsNode('cs-emoji', an, 'font-size:' + (an.size || 34) + 'px;--rot:' + (an.rot || 0) + 'deg'); e.textContent = an.emoji || ''; anno.appendChild(e); }
        else if (an.type === 'sticker') { var s = htmlAbsNode('ab-sticker ab-sticker-anno st-' + an.sticker, an, '--rot:' + (an.rot || 0) + 'deg'); s.innerHTML = stickerInner(an.sticker, an.text); anno.appendChild(s); }
      });
      anno._paths = strokePaths(svg);
      anno._html = Array.prototype.slice.call(anno.querySelectorAll('.cs-note,.cs-emoji,.ab-sticker,.cs-hl'));
      art.appendChild(anno);
      a._anno = anno;
    }
    function buildFlow(d) {
      if (!d.flow || !d.flow.length) return;
      var c = canvasOf(d.id); if (!c) return;
      var W = d.canvasW || 3200, H = d.canvasH || 2000;
      var svg = svgNode('svg', { 'class': 'ab-flow', viewBox: '0 0 ' + W + ' ' + H });
      var labels = document.createElement('div'); labels.className = 'ab-flow-labels';
      var rc = getRough(svg);
      d._flow = [];
      function anchor(b, side) {
        if (side === 'top') return [b.x + b.w / 2, b.y];
        if (side === 'bottom') return [b.x + b.w / 2, b.y + b.h];
        if (side === 'left') return [b.x, b.y + b.h / 2];
        return [b.x + b.w, b.y + b.h / 2];
      }
      d.flow.forEach(function (f, idx) {
        var A = findAb(d, f.from), B = findAb(d, f.to); if (!A || !B) return;
        var fs = f.fromSide || (A.x <= B.x ? 'right' : 'left');
        var ts = f.toSide || (A.x <= B.x ? 'left' : 'right');
        var p1 = anchor(A, fs), p2 = anchor(B, ts), bow = f.bow != null ? f.bow : 40;
        var g = svgNode('g', {}); svg.appendChild(g);
        roughArrow(rc, g, p1[0], p1[1], p2[0], p2[1], bow, f.color || INK, f.seed || (idx + 1) * 7);
        var lbl = null;
        if (f.label) {
          lbl = document.createElement('div'); lbl.className = 'cs-flow-label';
          lbl.textContent = f.label;
          /* place the label just OUTSIDE the arc apex (along the true
             perpendicular) so the stroke never runs through the words;
             labelDx/labelDy allow a per-flow nudge. */
          var ldx = p2[0] - p1[0], ldy = p2[1] - p1[1], llen = Math.hypot(ldx, ldy) || 1;
          var lux = -ldy / llen, luy = ldx / llen;
          var lmx = (p1[0] + p2[0]) / 2, lmy = (p1[1] + p2[1]) / 2;
          var lax = lmx + lux * bow / 2, lay = lmy + luy * bow / 2;
          var lsgn = bow >= 0 ? 1 : -1, lclr = 24;
          var llx = lax + lux * lsgn * lclr + (f.labelDx || 0);
          var lly = lay + luy * lsgn * lclr + (f.labelDy || 0);
          lbl.style.cssText = 'left:' + llx + 'px;top:' + lly + 'px;--c:' + (f.color || INK);
          labels.appendChild(lbl);
        }
        d._flow.push({ toId: B.id, paths: strokePaths(g), label: lbl, drawn: false });
      });
      c.appendChild(svg);
      c.appendChild(labels);
    }
    function hideStrokes(paths) {
      paths.forEach(function (p) {
        var L = 0; try { L = p.getTotalLength ? p.getTotalLength() : 0; } catch (e) {}
        p.style.transition = 'none';
        if (L) { p.style.strokeDasharray = L; p.style.strokeDashoffset = L; p.style.opacity = '1'; }
        else { p.style.opacity = '0'; }
      });
    }
    function playStrokes(paths) {
      paths.forEach(function (p, i) {
        var L = 0; try { L = p.getTotalLength ? p.getTotalLength() : 0; } catch (e) {}
        if (L) {
          p.style.transition = 'none'; p.style.strokeDasharray = L; p.style.strokeDashoffset = L; p.style.opacity = '1';
          void p.getBoundingClientRect();
          p.style.transition = 'stroke-dashoffset 600ms ease ' + (i * 70) + 'ms';
          p.style.strokeDashoffset = '0';
        } else { p.style.transition = 'opacity 400ms ease'; p.style.opacity = '1'; }
      });
    }
    function buildAnno(d) {
      if (d._annoBuilt) return;
      (d.artboards || []).forEach(function (a) { if (a.annotations && a.annotations.length) buildBoardAnno(a); });
      buildFlow(d);
      d._annoBuilt = true;
      d._roughUsed = !!window.rough;
      if (reduce) {
        (d.artboards || []).forEach(function (a) { if (a._anno) a._anno._html.forEach(function (h) { h.classList.add('in'); }); });
      } else {
        (d.artboards || []).forEach(function (a) { if (a._anno) { hideStrokes(a._anno._paths); a._anno._html.forEach(function (h) { h.classList.remove('in'); }); } a._drawn = false; });
        (d._flow || []).forEach(function (e) { hideStrokes(e.paths); if (e.label) e.label.classList.remove('in'); e.drawn = false; });
      }
    }
    function resetAnno(d) {
      if (!d._annoBuilt || reduce) return;
      (d.artboards || []).forEach(function (a) { if (a._anno) { hideStrokes(a._anno._paths); a._anno._html.forEach(function (h) { h.classList.remove('in'); }); } a._drawn = false; });
      (d._flow || []).forEach(function (e) { hideStrokes(e.paths); if (e.label) e.label.classList.remove('in'); e.drawn = false; });
    }
    function visRatio(el, vr) {
      var r = el.getBoundingClientRect();
      var ix = Math.max(0, Math.min(r.right, vr.right) - Math.max(r.left, vr.left));
      var iy = Math.max(0, Math.min(r.bottom, vr.bottom) - Math.max(r.top, vr.top));
      var area = r.width * r.height;
      return area ? (ix * iy) / area : 0;
    }
    function updateAnno() {
      annoRAF = null;
      var d = byId(activeId); if (!d || !d._annoBuilt || reduce) return;
      var vr = viewport.getBoundingClientRect();
      (d.artboards || []).forEach(function (a) {
        if (a._drawn || !a._anno) return;
        var piece = viewport.querySelector('.ab-piece[data-ab="' + a.id + '"]');
        if (piece && visRatio(piece, vr) >= 0.4) { a._drawn = true; playStrokes(a._anno._paths); a._anno._html.forEach(function (h) { h.classList.add('in'); }); }
      });
      (d._flow || []).forEach(function (e) {
        if (e.drawn) return;
        var piece = viewport.querySelector('.ab-piece[data-ab="' + e.toId + '"]');
        if (piece && visRatio(piece, vr) >= 0.4) { e.drawn = true; playStrokes(e.paths); if (e.label) e.label.classList.add('in'); }
      });
    }
    function scheduleAnno() { if (!annoRAF) annoRAF = requestAnimationFrame(updateAnno); }

    /* ================= mobile vertical stack ================= */
    function isMobile() { return window.matchMedia('(max-width:768px)').matches; }
    function layoutActive() {
      var d = byId(activeId), c = canvasOf(activeId); if (!d || !c) return;
      var mobile = isMobile();
      viewport.classList.toggle('is-mobile', mobile);
      var pieces = Array.prototype.slice.call(c.querySelectorAll('.ab-piece'));
      if (mobile) {
        c.style.transform = 'none';
        var cw = viewport.clientWidth, pad = 16, y = pad;
        pieces.forEach(function (p) {
          var bw = parseFloat(p.style.width) || p.offsetWidth || 300;
          var k = Math.min(1, (cw - 2 * pad) / bw);
          p.style.position = 'absolute';
          p.style.left = Math.max(pad, (cw - bw * k) / 2) + 'px';
          p.style.top = y + 'px';
          p.style.transformOrigin = '0 0';
          p.style.transform = 'scale(' + k + ')';
          y += p.offsetHeight * k + 40;
        });
        c.style.width = cw + 'px'; c.style.height = y + 'px';
      } else {
        pieces.forEach(function (p) {
          if (p._orig) { p.style.left = p._orig.left; p.style.top = p._orig.top; p.style.width = p._orig.width; }
          p.style.position = ''; p.style.transform = ''; p.style.transformOrigin = '';
        });
        c.style.width = d.canvasW ? d.canvasW + 'px' : '';
        c.style.height = d.canvasH ? d.canvasH + 'px' : '';
        apply();
      }
    }

    /* --- transform / view (transform-origin is 0 0; see work-apps.css) --- */
    function tabLabel(d, z) {
      return d.fileName + '.ai @ ' + Math.round((z != null ? z : d.defaultZoom) * 100) +
        '% (' + d.colorMode + '/Preview)';
    }
    function apply() {
      var d = byId(activeId), s = state[activeId]; if (!d || !s) return;
      var c = canvasOf(activeId); if (!c) return;
      c.style.transform = 'translate(' + s.tx + 'px,' + s.ty + 'px) scale(' + s.z + ')';
      if (pctEl) pctEl.textContent = Math.round(s.z * 100) + '%';
      var lbl = tabsEl.querySelector('.ai-doctab[data-doc="' + activeId + '"] .ai-doctab-lbl');
      if (lbl) lbl.textContent = tabLabel(d, s.z);
      scheduleAnno();
    }
    function setView(tx, ty, z) { var s = state[activeId]; if (!s) return; s.tx = tx; s.ty = ty; s.z = clampZ(z); apply(); }
    function cancelFly() { if (raf) { cancelAnimationFrame(raf); raf = null; } }
    function flyTo(tx, ty, z, ms) {
      cancelFly(); hideSel();
      var s = state[activeId]; if (!s) return;
      z = clampZ(z);
      if (reduce || !ms) { s.tx = tx; s.ty = ty; s.z = z; apply(); return; }
      var x0 = s.tx, y0 = s.ty, z0 = s.z, t0 = null;
      function ease(p) { return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }
      function step(ts) {
        if (t0 === null) t0 = ts;
        var p = Math.min(1, (ts - t0) / ms), k = ease(p);
        s.tx = x0 + (tx - x0) * k; s.ty = y0 + (ty - y0) * k; s.z = z0 + (z - z0) * k;
        apply();
        raf = p < 1 ? requestAnimationFrame(step) : null;
      }
      raf = requestAnimationFrame(step);
    }
    function fitBox(box, ms, padX, padTop, padBot) {
      var r = viewport.getBoundingClientRect();
      if (!r.width || !r.height) return;   /* overlay not visible yet */
      padX = padX == null ? 90 : padX; padTop = padTop == null ? 70 : padTop; padBot = padBot == null ? 120 : padBot;
      var z = clampZ(Math.min((r.width - padX * 2) / box.w, (r.height - padTop - padBot) / box.h));
      var cx = box.x + box.w / 2, cy = box.y + box.h / 2;
      var tx = r.width / 2 - cx * z;
      var ty = (padTop + (r.height - padTop - padBot) / 2) - cy * z;
      flyTo(tx, ty, z, ms);
    }
    function fitArtboard(abId, ms) {
      var d = byId(activeId); if (!d) return;
      for (var i = 0; i < d.artboards.length; i++)
        if (d.artboards[i].id === abId) { d._cur = abId; fitBox(d.artboards[i], ms); return; }
    }
    function allBounds(d) {
      var a = d.artboards; if (!a || !a.length) return null;
      var x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
      a.forEach(function (b) {
        x1 = Math.min(x1, b.x); y1 = Math.min(y1, b.y);
        x2 = Math.max(x2, b.x + b.w); y2 = Math.max(y2, b.y + b.h);
      });
      return { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
    }
    function fitAll(ms) { var d = byId(activeId), b = d && allBounds(d); if (b) fitBox(b, ms, 110, 90, 90); }
    function resetView(ms) {
      var d = byId(activeId); if (!d) return;
      resetAnno(d);
      if (d.defaultPan) flyTo(d.defaultPan.x, d.defaultPan.y, d.defaultZoom, ms);
      else if (d.fitAllOnOpen) fitAll(ms);
      else if (d.artboards[0]) fitArtboard(d.artboards[0].id, ms);
      scheduleAnno();
    }

    /* --- tabs + panels --- */
    function renderTabs() {
      tabsEl.innerHTML = docs.map(function (d) {
        var s = state[d.id], z = s ? s.z : d.defaultZoom;
        return '<span class="ai-doctab' + (d.id === activeId ? ' active' : '') +
          '" data-doc="' + d.id + '" role="tab" tabindex="0" aria-selected="' + (d.id === activeId) + '">' +
          '<span class="ai-doctab-lbl">' + esc(tabLabel(d, z)) + '</span>' +
          '<span class="x" title="Reset view" role="button" aria-label="Reset view">×</span>' +
        '</span>';
      }).join('');
    }
    function renderPanels() {
      var d = byId(activeId); if (!d) return;
      abPanel.innerHTML = d.artboards.map(function (a) {
        return '<div class="ai-ab-item" data-ab="' + esc(a.id) + '" role="listitem" tabindex="0">' +
          '<span class="ai-ab-thumb"></span><span class="ai-ab-name">' + esc(a.name) + '</span></div>';
      }).join('');
      var eye = '<span class="ai-eye"><svg viewBox="0 0 16 16"><path d="M1 8s2.5-4 7-4 7 4 7 4-2.5 4-7 4-7-4-7-4z"/><circle cx="8" cy="8" r="2"/></svg></span>';
      var rows = '';
      d.artboards.forEach(function (a) {
        rows += '<div class="ai-layer" data-ab="' + esc(a.id) + '">' + eye + '<span class="ai-sw"></span> ' + esc(a.name) + '</div>';
        (a.layers || []).forEach(function (ln) {
          rows += '<div class="ai-layer child" data-ab="' + esc(a.id) + '">' + eye + '<span class="ai-sw"></span> ' + esc(ln) + '</div>';
        });
      });
      layerPanel.innerHTML = rows;
    }

    /* --- activate a document --- */
    function activate(id) {
      var d = byId(id); if (!d) return;
      cancelFly();
      activeId = id;
      docs.forEach(function (o) { var c = canvasOf(o.id); if (c) c.hidden = (o.id !== id); });
      if (!d.prerendered && d.handDrawn) buildAnno(d);
      if (!state[id]) {
        state[id] = { tx: 0, ty: 0, z: d.defaultZoom, inited: false };
        if (d.defaultPan) { state[id].tx = d.defaultPan.x; state[id].ty = d.defaultPan.y; }
      }
      introEl.textContent = d.tagline;
      if (modeEl) modeEl.textContent = d.colorMode + ' / Preview';
      renderTabs(); renderPanels(); hideSel(); apply();
      if (!state[id].inited) {
        state[id].inited = true;
        if (!d.defaultPan) { if (d.fitAllOnOpen) fitAll(0); else if (d.artboards[0]) fitArtboard(d.artboards[0].id, 0); }
      }
      if (isMobile()) layoutActive();
      scheduleAnno();
    }

    /* --- tab interactions --- */
    tabsEl.addEventListener('click', function (e) {
      var tab = e.target.closest('.ai-doctab'); if (!tab) return;
      var id = tab.getAttribute('data-doc');
      if (e.target.closest('.x')) { if (id === activeId) resetView(600); return; } /* × resets active; ignored on inactive */
      if (id !== activeId) activate(id);
    });
    tabsEl.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var tab = e.target.closest('.ai-doctab'); if (!tab) return;
      e.preventDefault(); activate(tab.getAttribute('data-doc'));
    });

    /* --- Artboards panel: fly the camera to a board --- */
    function abActivate(e) {
      var it = e.target.closest('.ai-ab-item'); if (!it) return;
      if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
      if (e.type === 'keydown') e.preventDefault();
      fitArtboard(it.getAttribute('data-ab'), 600);
    }
    abPanel.addEventListener('click', abActivate);
    abPanel.addEventListener('keydown', abActivate);

    /* --- Layers panel: hover outlines the element --- */
    layerPanel.addEventListener('mouseover', function (e) {
      var row = e.target.closest('.ai-layer'); if (row) showSelFor(row.getAttribute('data-ab'));
    });
    layerPanel.addEventListener('mouseleave', hideSel);

    /* --- drag to pan + wheel to zoom (active document) --- */
    var dragging = false, sx = 0, sy = 0, stx = 0, sty = 0;
    viewport.addEventListener('pointerdown', function (e) {
      if (isMobile()) return;                                   /* mobile: native vertical scroll */
      if (e.target.closest && e.target.closest('button, a')) return;
      cancelFly(); hideSel();
      var s = state[activeId]; if (!s) return;
      dragging = true; sx = e.clientX; sy = e.clientY; stx = s.tx; sty = s.ty;
      try { viewport.setPointerCapture(e.pointerId); } catch (err) {}
      viewport.classList.add('grabbing');
    });
    viewport.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var s = state[activeId]; if (!s) return;
      s.tx = stx + (e.clientX - sx); s.ty = sty + (e.clientY - sy); apply();
    });
    function endDrag() { dragging = false; viewport.classList.remove('grabbing'); }
    viewport.addEventListener('pointerup', endDrag);
    viewport.addEventListener('pointercancel', endDrag);
    viewport.addEventListener('wheel', function (e) {
      if (isMobile()) { scheduleAnno(); return; }               /* mobile: let the page scroll */
      e.preventDefault(); cancelFly();
      var s = state[activeId]; if (!s) return;
      var prev = s.z, z = clampZ(s.z * (e.deltaY < 0 ? 1.12 : 0.89));
      var r = viewport.getBoundingClientRect(), cx = e.clientX - r.left, cy = e.clientY - r.top;
      s.tx = cx - (cx - s.tx) * (z / prev); s.ty = cy - (cy - s.ty) * (z / prev); s.z = z; apply();
    }, { passive: false });

    /* --- zoom buttons --- */
    function zoomBy(f) {
      cancelFly();
      var s = state[activeId]; if (!s) return;
      var prev = s.z, z = clampZ(s.z * f), r = viewport.getBoundingClientRect();
      var cx = r.width / 2, cy = r.height / 2;
      s.tx = cx - (cx - s.tx) * (z / prev); s.ty = cy - (cy - s.ty) * (z / prev); s.z = z; apply();
    }
    if (zoomBtns[0]) zoomBtns[0].addEventListener('click', function () { zoomBy(0.83); });
    if (zoomBtns[1]) zoomBtns[1].addEventListener('click', function () { zoomBy(1.2); });

    /* --- keyboard (scoped to the focused canvas) --- */
    viewport.addEventListener('keydown', function (e) {
      var d = byId(activeId), s = state[activeId]; if (!d || !s) return;
      var mod = e.ctrlKey || e.metaKey;
      if (mod && e.key === '0') { e.preventDefault(); fitAll(500); }
      else if (mod && e.key === '1') { e.preventDefault(); flyTo(s.tx, s.ty, 1, 300); }
      else if (e.key === '[' || e.key === ']') {
        e.preventDefault();
        var ids = d.artboards.map(function (a) { return a.id; });
        var cur = ids.indexOf(d._cur || ids[0]);
        cur = (cur + (e.key === ']' ? 1 : -1) + ids.length) % ids.length;
        fitArtboard(ids[cur], 500);
      } else if (e.key.indexOf('Arrow') === 0) {
        e.preventDefault(); var step = 60;
        if (e.key === 'ArrowLeft') s.tx += step; else if (e.key === 'ArrowRight') s.tx -= step;
        else if (e.key === 'ArrowUp') s.ty += step; else if (e.key === 'ArrowDown') s.ty -= step;
        apply();
      }
    });

    var rsT = null;
    window.addEventListener('resize', function () { clearTimeout(rsT); rsT = setTimeout(function () { layoutActive(); scheduleAnno(); }, 150); });
    viewport.addEventListener('scroll', scheduleAnno);
    /* If roughjs finishes loading after a hand-drawn doc was first shown with the
       plain fallback, rebuild that doc's strokes once for the wobbly look. */
    window.addEventListener('rough-ready', function () {
      var d = byId(activeId);
      if (d && d._annoBuilt && d.handDrawn && !d._roughUsed) {
        var c = canvasOf(d.id);
        if (c) { Array.prototype.forEach.call(c.querySelectorAll('.ab-anno,.ab-flow,.ab-flow-labels'), function (n) { n.remove(); }); }
        (d.artboards || []).forEach(function (a) { a._anno = null; a._drawn = false; });
        d._annoBuilt = false; d._flow = null; buildAnno(d); scheduleAnno();
      }
    });

    activate(docs[0].id);   /* boot on the first document */
  })();

  /* ------------------------------------------------------------------ */

  /* ------------------------------------------------------------------ */
  /*  NETFLIX — one mixed row; the nav switches views: Home (all) /       */
  /*  Movies (films) / TV Shows (series) / Genre (a visual genre grid).   */
  /*  Side arrows scroll the row; click a poster to feature its review.   */
  /* ------------------------------------------------------------------ */
  (function () {
    var nf = overlays.netflix;
    if (!nf) return;
    var cards = Array.prototype.slice.call(nf.querySelectorAll('.nf-card'));
    var hero = nf.querySelector('.nf-hero');
    var tEl = nf.querySelector('.nf-title'), tagEl = nf.querySelector('.nf-tags'),
        mEl = nf.querySelector('.nf-meta'), rEl = nf.querySelector('.nf-review');
    var row = nf.querySelector('.nf-row');
    var rowwrap = nf.querySelector('.nf-rowwrap');
    var genres = nf.querySelector('.nf-genres');
    var win = nf.querySelector('.app-window');
    var headEl = nf.querySelector('.nf-rowhead h4');
    var edgeL = nf.querySelector('.nf-edge-l'), edgeR = nf.querySelector('.nf-edge-r');
    var links = Array.prototype.slice.call(nf.querySelectorAll('.nf-links [data-view]'));
    var VIEW_LABEL = { home: 'MY WATCHLIST', movies: 'FILMS I RETURN TO', tv: 'SERIES I GET LOST IN' };

    function toRGBA(hex, a) {
      var h = (hex || '').replace('#', '');
      if (h.length !== 6) return 'rgba(18,18,18,' + a + ')';
      return 'rgba(' + parseInt(h.substr(0,2),16) + ',' + parseInt(h.substr(2,2),16) + ',' + parseInt(h.substr(4,2),16) + ',' + a + ')';
    }
    function heroImageOf(card) {
      var p = card.querySelector('.nf-poster');
      var m = p && (p.style.backgroundImage || '').match(/url\(["']?([^"')]+)["']?\)/);
      return m ? m[1] : null;
    }
    /* hero backdrop = the title's image on the bottom-right, its colour fading in from the top,
       the left kept dark for the text (left-darkening lives in .nf-hero::after) */
    function applyHeroBg(card) {
      if (!hero) return;
      var bg = card.getAttribute('data-bg') || '';
      var hexes = bg.match(/#[0-9a-fA-F]{6}/g) || [];
      var accent = hexes.length ? hexes[hexes.length - 1] : '#2a2a2a';
      var dark = hexes.length ? hexes[0] : '#141414';
      var img = heroImageOf(card);
      if (img) {
        hero.style.background =
          'linear-gradient(to bottom, ' + toRGBA(accent, 0.8) + ' 0%, ' + toRGBA(accent, 0) + ' 46%), ' +     /* colour fades in from the top */
          'linear-gradient(to right, ' + toRGBA(dark, 1) + ' 24%, ' + toRGBA(dark, 0) + ' 64%), ' +           /* clean colour on the left (text) → image on the right */
          'url("' + img + '") no-repeat right bottom / auto 116%, ' + bg;
      } else {
        hero.style.background = bg;
      }
    }
    function selectCard(card) {
      if (!card) return;
      cards.forEach(function (c) { c.classList.remove('sel'); });
      card.classList.add('sel');
      if (tEl) tEl.textContent = card.getAttribute('data-title') || '';
      if (tagEl) tagEl.textContent = card.getAttribute('data-tags') || '';
      if (mEl) mEl.innerHTML = card.getAttribute('data-meta') || '';
      if (rEl) rEl.textContent = card.getAttribute('data-review') || '';
      applyHeroBg(card);
    }
    cards.forEach(function (card) {
      card.addEventListener('click', function () { selectCard(card); });
    });
    var _initSel = nf.querySelector('.nf-card.sel');
    if (_initSel) applyHeroBg(_initSel);

    function firstVisible() {
      for (var i = 0; i < cards.length; i++) { if (!cards[i].hidden) return cards[i]; }
      return null;
    }
    function applyView(view) {
      var isGenre = (view === 'genre');
      if (win) win.classList.toggle('genre-view', isGenre);   /* collapse the hero billboard → room for big square tiles */
      if (rowwrap) rowwrap.hidden = isGenre;      /* Genre view swaps the title row for the genre grid */
      if (genres) genres.hidden = !isGenre;
      if (isGenre) {
        if (hero) hero.style.background = '#0b0b0b';   /* clean strip behind the nav in genre view */
      } else {
        cards.forEach(function (c) {
          var kind = c.getAttribute('data-kind');
          var show = (view === 'home') || (view === 'movies' && kind === 'film') || (view === 'tv' && kind === 'series');
          c.hidden = !show;
        });
        if (headEl) headEl.textContent = VIEW_LABEL[view] || 'MY WATCHLIST';
        if (row) row.scrollLeft = 0;
        var cur = nf.querySelector('.nf-card.sel');
        if (!cur || cur.hidden) selectCard(firstVisible());
        else applyHeroBg(cur);   /* restore the featured backdrop when returning from genre */
      }
      updateEdges();
    }

    /* edge scroll "signs" show only when the row overflows (Home) — not when it fits (Movies/TV) */
    function updateEdges() {
      if (!row || !edgeL || !edgeR) return;
      var overflow = row.scrollWidth > row.clientWidth + 2;
      edgeL.hidden = !overflow;
      edgeR.hidden = !overflow;
    }
    if (window.ResizeObserver) { try { new ResizeObserver(updateEdges).observe(row); } catch (e) {} }
    window.addEventListener('resize', updateEdges);
    /* recompute the moment the Watchlist overlay opens (dimensions are ready immediately) */
    if (window.MutationObserver) {
      new MutationObserver(function () { if (!nf.hidden) requestAnimationFrame(updateEdges); })
        .observe(nf, { attributes: true, attributeFilter: ['hidden', 'class'] });
    }

    function setActiveLink(view) {
      links.forEach(function (a) {
        if (a.getAttribute('data-view') === view) a.classList.add('on');
        else a.classList.remove('on');
      });
    }
    links.forEach(function (a) {
      var handler = function (e) {
        if (e) e.preventDefault();
        var view = a.getAttribute('data-view');
        setActiveLink(view);
        applyView(view);
      };
      a.addEventListener('click', handler);
      a.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(e); } });
    });

    (function () {
      if (!row) return;
      function animScroll(delta) {
        var reduce = false;
        try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
        if (reduce) { row.scrollLeft += delta; return; }
        var start = row.scrollLeft, t0 = null, dur = 360;
        function frame(ts) {
          if (t0 === null) t0 = ts;
          var p = Math.min(1, (ts - t0) / dur);
          var e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;   /* easeInOutQuad */
          row.scrollLeft = start + delta * e;
          if (p < 1) requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
      }
      function step(dir) { animScroll(dir * Math.max(300, Math.round(row.clientWidth * 0.8))); }
      if (edgeL) edgeL.addEventListener('click', function () { step(-1); });
      if (edgeR) edgeR.addEventListener('click', function () { step(1); });

      /* drag-to-scroll with the mouse (touch keeps its native horizontal swipe) */
      var dragging = false, startX = 0, startScroll = 0, moved = false;
      row.addEventListener('pointerdown', function (e) {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        dragging = true; moved = false; startX = e.clientX; startScroll = row.scrollLeft;
      });
      row.addEventListener('pointermove', function (e) {
        if (!dragging) return;
        var dx = e.clientX - startX;
        if (!moved && Math.abs(dx) > 4) {   /* promote to a drag only past the threshold — a plain click still selects a card */
          moved = true;
          row.classList.add('dragging');
          try { row.setPointerCapture(e.pointerId); } catch (err) {}
        }
        if (moved) row.scrollLeft = startScroll - dx;
      });
      function endDrag() { dragging = false; row.classList.remove('dragging'); }
      row.addEventListener('pointerup', endDrag);
      row.addEventListener('pointercancel', endDrag);
      row.addEventListener('click', function (e) {    /* a drag must not also select a card */
        if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
      }, true);
    })();
  })();

  /* ---- Snapchat: switch the Memories tabs (visual) ---- */
  (function () {
    var sc = overlays.snapchat;
    if (!sc) return;
    var tabs = sc.querySelectorAll('.sc-tab');
    Array.prototype.forEach.call(tabs, function (t) {
      t.addEventListener('click', function () {
        Array.prototype.forEach.call(tabs, function (x) { x.classList.remove('on'); });
        t.classList.add('on');
      });
    });
  })();

  /* ---- Resume: Download = print only the resume to a real-text PDF ---- */
  (function () {
    var rs = overlays.resume;
    if (!rs) return;
    var dl = rs.querySelector('.rs-dl');
    if (dl) {
      dl.addEventListener('click', function () {
        document.body.classList.add('printing-resume');
        window.print();
      });
      window.addEventListener('afterprint', function () {
        document.body.classList.remove('printing-resume');
      });
    }

    /* Copy a direct, shareable link to the résumé (/#resume) */
    var link = rs.querySelector('.rs-link');
    var txt = link && link.querySelector('.rs-link-txt');
    if (link && txt) {
      var reset = null, base = txt.textContent;
      link.addEventListener('click', function () {
        var url = location.origin + location.pathname + '#resume';
        var done = function (ok) {
          txt.textContent = ok ? 'Link copied' : 'Copy failed';
          link.classList.toggle('is-copied', ok);
          clearTimeout(reset);
          reset = setTimeout(function () { txt.textContent = base; link.classList.remove('is-copied'); }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function () { done(true); }, function () { done(false); });
        } else {
          try {
            var ta = document.createElement('textarea');
            ta.value = url; ta.style.position = 'fixed'; ta.style.opacity = '0';
            document.body.appendChild(ta); ta.select();
            done(document.execCommand('copy')); document.body.removeChild(ta);
          } catch (e) { done(false); }
        }
      });
    }
  })();

  /* Open directly when the page is loaded at /#resume */
  if (location.hash === '#resume') openApp('resume');
})();
