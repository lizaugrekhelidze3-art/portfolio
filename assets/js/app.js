/* ═══════════════════════════════════════════════════
   NOTES DATA
   ═══════════════════════════════════════════════════ */

const LOCK_SVG = `
  <svg width="52" height="64" viewBox="0 0 52 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M10 28V20C10 12.3 17.2 6 26 6C34.8 6 42 12.3 42 20V28"
          stroke="#AEAEB2" stroke-width="5.5" stroke-linecap="round" fill="none"/>
    <rect x="3" y="27" width="46" height="33" rx="8" fill="#AEAEB2"/>
  </svg>`;

const NOTES = [
  /* ── 1 ─────────────────────────────────────────── */
  {
    id: 1,
    title: "Who do you think you're talking to",
    category: "About Me",
    locked: false,
    interactive: false,
    preview: "cucumber · olives w/o brine · lemon · fruit tea",
    content: `
      <div class="checklist">
        <label class="checklist-item">
          <input type="checkbox" class="check-input">
          <span class="check-icon"></span>
          <span class="check-label">cucumber</span>
        </label>
        <label class="checklist-item">
          <input type="checkbox" class="check-input">
          <span class="check-icon"></span>
          <span class="check-label">olives w/o brine</span>
        </label>
        <label class="checklist-item">
          <input type="checkbox" class="check-input">
          <span class="check-icon"></span>
          <span class="check-label">lemon</span>
        </label>
        <label class="checklist-item">
          <input type="checkbox" class="check-input">
          <span class="check-icon"></span>
          <span class="check-label">fruit tea</span>
        </label>
      </div>
      <span class="note-sep">…</span>
      <p>What connects Cain and Abel? Cable</p>
      <span class="note-sep">…</span>
      <p>Wonder if one day I'll look back to this very moment and miss the stillness I felt.</p>
      <span class="note-sep">…</span>
      <p>Hangover is one day, memories are forever</p>
      <span class="note-sep">…</span>
      <p>Too punk for Christmas</p>
      <span class="note-sep">…</span>
      <p>I no longer have inspirations, just memories</p>
      <span class="note-sep">…</span>
      <p>Things that are always and in every condition cinematic:</p>
      <ul class="note-list">
        <li>Train</li>
        <li>Cigarette</li>
        <li>Donkey</li>
        <li>Vespa</li>
        <li>Hanging laundry</li>
        <li>Tractor</li>
        <li>Sunlight reflected on water</li>
        <li>Hands</li>
        <li>Cards/Tarot</li>
        <li>Lone tree</li>
        <li>Twins</li>
        <li>Foggy environment</li>
        <li>Woven straw hat</li>
        <li>Dried candle wax on a candlestick</li>
        <li>Blood in the snow</li>
      </ul>
      <span class="note-sep">…</span>
      <p>Yeah, it's a notes app... what else were you expecting?</p>
      <p>The notes app is the most random, chaotic space, full of thoughts. From life-changing to brain-rotting, it's all in there... Honestly, there is nothing that speaks about me better. Do whatever you want with this information.</p>
      <p>I'll attach my <a href="https://drive.google.com/drive/u/0/folders/1Sxl1ml7PYm8_MKKLFXZD5hQaaPvCNYgG" class="link" target="_blank" rel="noopener">CV</a>, in case you want to know how I got here.</p>
    `
  },

  /* ── 2 ─────────────────────────────────────────── */
  {
    id: 2,
    title: "Lot to say",
    category: "Articles",
    locked: false,
    interactive: false,
    preview: "Sometimes I like to use many words, so here are some articles written by me:",
    content: `
      <p>Sometimes I like to use many words, so here are some articles written by me:</p>
      <p><a href="https://beyond.stambahotel.com/the-bakery-daily-grind-and-the-way-it-crumbles/" class="link" target="_blank" rel="noopener">The Bakery: Daily Grind, and the Way It Crumbles</a></p>
      <p><a href="https://medium.com/@liza.ugrekhelidze3/the-king-the-artist-a-creative-case-study-5d755c1d1bd4" class="link" target="_blank" rel="noopener">The King &amp; the Artist: A Creative Case Study</a></p>
      <p></p>
      <p>There are a few more notes I've got on some films and yes, I am a Letterboxd girl, such a cliché… What can you do?</p>
      <p><a href="https://letterboxd.com/lizaugr/film/funeral-parade-of-roses/" class="link" target="_blank" rel="noopener">Funeral Parade of Roses</a> <em>1969</em> Toshio Matsumoto<br><em>a highly recommended film</em></p>
      <p><a href="https://boxd.it/dDzCmJ" class="link" target="_blank" rel="noopener">Father Mother Sister Brother</a> <em>2025</em> Jim Jarmusch</p>
      <p><a href="https://boxd.it/dmh5uh" class="link" target="_blank" rel="noopener">Anemia</a> <em>1987</em> Vakhtang Kotetishvili<br><em>Georgian film gets a Georgian review</em></p>
      <p></p>
      <p>Sorry for the long reads, the following notes will be shorter.</p>
      <p>For more reviews, hit <a href="https://letterboxd.com/lizaugr/" class="link" target="_blank" rel="noopener">follow</a></p>
    `
  },

  /* ── 3 ─────────────────────────────────────────── */
  {
    id: 3,
    title: "Made the headlines",
    category: "Concepts & Naming",
    locked: false,
    interactive: false,
    preview: "Coming up with names is harder than one would think, but it's also really fun.",
    content: `
      <p>Coming up with names is harder than one would think, but it's also really fun. Here are a few of the names and concepts I've developed:</p>
      <h3>Stamba Hotel Offers</h3>
      <p>In collaboration with the sales department I came up with creative bundles for hotel guests and gave them fun names. <a href="https://stambahotel.com/offers" class="link" target="_blank" rel="noopener">Explore Offers</a></p>
      <h3>Fireside Talks</h3>
      <p>Fireplaces have always been natural gathering points, where people slow down, talk more softly, and listen. At Rooms Tbilisi, the fireside space in the lobby already carries this energy, like a living room where a small circle shares a moment.</p>
      <p>Fireside Talks is a monthly talk series for writers, readers, musicians, and small communities to meet in an environment that makes conversation easy and where connection comes naturally. Guests become the storytellers, keeping the series authentic, community-led, and aligned with the cozy, slow-life spirit of the fireside.</p>
      <p>We kickstarted the series with a live showcase of a podcast called <a href="https://www.youtube.com/watch?v=_WkMN340NLM" class="link" target="_blank" rel="noopener">Zmuki</a> with a special guest Nika Machaidze.</p>
      <p>Then, we paired up Georgian photographer Guram Tsibakhashvili and writer Ana Kordzaia, and called the meetup <a href="https://www.facebook.com/events/1601333644299993" class="link" target="_blank" rel="noopener">Storytelling with Words and Frames</a></p>
      <h3>BACKSTAGE PASS</h3>
      <p>The Backstage Pass is an upcoming exclusive, behind-the-scenes meeting series by D Block coworking and an actual pass integrated into the web and app, and accessed physically as a touring crew credential.</p>
      <p>The pass will be included in the Flex and Fixed Desk memberships and available as a D Pass add-on.</p>
      <p>It's your access to the real authentic logistics of how things actually get made: the processes behind the events, places and initiatives we all know and love. An ongoing series of raw, real-time masterclasses, unfiltered Q&amp;As, and on-site breakdowns with the creators behind the city's biggest projects.</p>
      <h3>D BRIEF</h3>
      <p>One more upcoming meeting series by D Block, a debrief over lunch.</p>
      <p>Instead of a traditional, dry Q&amp;A panel where an expert lectures an audience, D BRIEF pairs an internal D Block community member with an external heavyweight guest from the same field to sit down for a sharp, fast-paced debrief, over community interactions, lunch and wine.</p>
      <p>The meetups are designed to tie the community together, so the focus is on shared industry friction to spark larger conversations once the floor opens up for wine and mingling.</p>
    `
  },

  /* ── 4 ─────────────────────────────────────────── */
  {
    id: 4,
    title: "Newsflash!",
    category: "Newsletters",
    locked: false,
    interactive: false,
    preview: "Newsletters aren't supposed to be boring. We have free will, so I put mine to good use.",
    content: `
      <p>Newsletters aren't supposed to be boring. We have free will, so I put mine to good use. Here are some of my favorite picks:</p>

      <div class="media-group">
        <p><strong>ROOMS HOTELS</strong></p>
        <div class="note-media">
          <a href="https://drive.google.com/file/d/1Ho9amW7C2V5mIBniZ51lYZIvY4DW2ftA/view?usp=sharing" target="_blank" rel="noopener" class="video-thumb-ext">
            <img src="assets/media/newsletters/rooms/IMG_0607.PNG" alt="">
            <div class="video-play-btn">▶</div>
          </a>
          <a href="https://drive.google.com/file/d/1EvN4mxIXLaiCH-sbnaB0LqgN58DduB36/view?usp=sharing" target="_blank" rel="noopener" class="video-thumb-ext">
            <img src="assets/media/newsletters/rooms/IMG_0610.PNG" alt="">
            <div class="video-play-btn">▶</div>
          </a>
          <a href="https://drive.google.com/file/d/1cLXVNKdYwShzIfVFeZHyesausM-FS8Ny/view?usp=sharing" target="_blank" rel="noopener" class="video-thumb-ext">
            <img src="assets/media/newsletters/rooms/IMG_0608.PNG" alt="">
            <div class="video-play-btn">▶</div>
          </a>
          <a href="https://drive.google.com/file/d/1IKAJ6Fxf75wsK3RXzaQv3OV9pT9rd9Zv/view?usp=sharing" target="_blank" rel="noopener">
            <img class="note-img" src="assets/media/newsletters/rooms/Caru_november-05 (1) (1) (1).png" alt="">
          </a>
        </div>
      </div>

      <div class="media-group">
        <p><strong>STAMBA HOTEL</strong></p>
        <div class="note-media">
          <a href="https://drive.google.com/file/d/18mvHklmtWx0DbO6kCmYcFxDN9us_ycDA/view?usp=sharing" target="_blank" rel="noopener" class="video-thumb-ext">
            <img src="assets/media/newsletters/stamba/IMG_0606.PNG" alt="">
            <div class="video-play-btn">▶</div>
          </a>
        </div>
      </div>

      <div class="media-group">
        <p><strong>D BLOCK</strong></p>
        <div class="note-media">
          <a href="https://drive.google.com/file/d/1j9UzuXcoXl4gYUO7Zs2vAZfbbvof3pNL/view?usp=sharing" target="_blank" rel="noopener">
            <img class="note-img" src="assets/media/newsletters/IMG_0605.PNG" alt="">
          </a>
        </div>
      </div>
    `
  },

  /* ── 5 ─────────────────────────────────────────── */
  {
    id: 5,
    title: "Write Yours",
    category: "Write Yours",
    locked: false,
    interactive: true,
    preview: "",
    content: ``
  },

  /* ── 6 ─────────────────────────────────────────── */
  {
    id: 6,
    title: "Anti-social",
    category: "Campaigns & Content Lines",
    locked: false,
    interactive: false,
    preview: "RUN THE CITY Radio City Launch Campaign",
    content: `
      <h3><a href="https://drive.google.com/file/d/1hWbdnnJlFPj8ZuAMOZuk9KBY0YeflgFm/view?usp=sharing" class="link" target="_blank" rel="noopener"><strong>RUN THE CITY</strong></a></h3>
      <p><em>Radio City Launch Campaign</em></p>
      <p>This campaign is in motion, both literally and figuratively (which means it's still kind of a secret, so shush). To give you the short version of the brief: we needed to launch Radio City as a space for all types of tenants. For everything else, click the <a href="https://drive.google.com/file/d/1hWbdnnJlFPj8ZuAMOZuk9KBY0YeflgFm/view?usp=sharing" class="link" target="_blank" rel="noopener">link</a></p>
      <h3>BAR BRUTAL X STAMBA VOL.2</h3>
      <p>This was more of an event communication strategy than a full campaign, but it was still really fun (both to work on and to attend). So, here are all the <span class="bbw-bigger">BIGGER</span> <span class="bbw-bolder">BOLDER</span> <span class="bbw-wilder">WILDER</span> words I wrote:</p>
      <p><a href="https://www.instagram.com/p/DXOptF0CqJg/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA%3D%3D" class="link" target="_blank" rel="noopener">READY, SET, GO</a></p>
      <p><a href="https://www.instagram.com/p/DX83IIjipKB/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA%3D%3D" class="link" target="_blank" rel="noopener">OK, WRAP IT UP</a></p>
      <p><strong>This Day in History</strong></p>
      <p><em>Olympics Campaign for STY Foundation</em></p>
      <p>This is an older project and probably the first full campaign I have made for a sports tourism and youth foundation Olympics campaign. To make my concept come to life, I did the research, worked with graphic and motion designers, wrote the scripts and voiceovers, see the <a href="https://www.behance.net/gallery/219019669/This-Day-in-History-Paris-2024-Olympics-Motion" class="link" target="_blank" rel="noopener">project</a></p>
    `
  },

  /* ── 7 ─────────────────────────────────────────── */
  {
    id: 7,
    title: "I've got questions",
    category: "Interviews",
    locked: false,
    interactive: false,
    preview: "Everyone who knows me personally knows that my favorite hobby is coming up with questions and bothering people with them",
    content: `
      <p>Everyone who knows me personally knows that my favorite hobby is coming up with questions and bothering people with them, so this is me absolutely thriving:</p>
      <p>Came up with a completely unserious Q&amp;A for big chefs<br><em>see the video <a href="https://www.instagram.com/reel/DV0dvvVCN_H/?igsh=MWRjbDZweXBvdWl6Zw==" class="link" target="_blank" rel="noopener">here</a></em></p>
      <p>Then some creatives and designers got a taste of my questions<br><em>see the video <a href="https://www.instagram.com/reel/DXO3kwLDSQe/?igsh=MnV6NW4zMXJoNGI0" class="link" target="_blank" rel="noopener">here</a></em></p>
      <p>Waaay before that, I targeted two cool girls who climbed Mount Ushba<br><em>see the video <a href="https://www.facebook.com/share/v/18UWtdBRez/?mibextid=wwXIfr" class="link" target="_blank" rel="noopener">here</a></em></p>
    `
  },

  /* ── 8 ─────────────────────────────────────────── */
  {
    id: 8,
    title: "Write Yours",
    category: "Write Yours",
    locked: false,
    interactive: true,
    preview: "",
    content: ``
  },

  /* ── 9 ─────────────────────────────────────────── */
  {
    id: 9,
    title: "Bad on paper…",
    category: "Prints",
    locked: false,
    interactive: false,
    preview: "Let's face it, prints are tough, so don't be too judgemental.",
    content: `
      <p>Let's face it, prints are tough, so don't be too judgemental.</p>
      <h3>Windfor's Workshops</h3>
      <p>Here's the brief</p>
      <p><strong>Brand</strong> Selfie</p>
      <p><strong>Task</strong> Selfie, acting as an ICEBREAKER, encourages people to talk to each other for the New Year.</p>
      <p><strong>Problem</strong> Talking often requires a lot of effort; it is exhausting and stressful.</p>
      <p><strong>Insight</strong> As soon as you say the first words, the stress immediately vanishes and you start talking freely.</p>
      <p><strong>Strategy</strong> For the New Year, let's encourage saying the first words and starting new communication.</p>
      <p><strong>Task</strong> Poster and a merch T-shirt you would wear.</p>
      <p>Long story short, I thought of a crossword. Because the more words you have, the easier the crossword gets, plus a crossword T-shirt is actually a great icebreaker. I even tested it out at the end-of-course exhibition. I brought receipts, <a href="https://www.instagram.com/p/DVgqQfajPhU/?img_index=2&igsh=Mnd2YnMwZTN3NXVx" class="link" target="_blank" rel="noopener">see the 3rd slide</a></p>
      <div class="note-media">
        <img class="note-img" src="assets/media/prints/poster.png" alt="" data-lightbox>
      </div>
      <h3>System Error</h3>
      <p>This print is a personal project, about the current situation in Georgia called the System Error.</p>
      <p>In the USSR, when someone became politically inconvenient, they were erased, not just from records but also from photographs.</p>
      <p>Faces of exiled or executed artists were scratched out, cut away, or burned in an attempt to delete them from memory.</p>
      <p>Poets, writers, and performers – removed to be forgotten.</p>
      <p>But the system failed. Their footprints outlived the regime.</p>
      <p>History tends to repeat itself…</p>
      <div class="note-media">
        <img class="note-img" src="assets/media/prints/system-error.jpg" alt="" data-lightbox>
      </div>
      <p><em>In the photo, you see Zviad Ratiani, a Georgian poet and prisoner of conscience, during his trial, photographed by Mindia Gabadze.</em></p>
    `
  },

  /* ── 10 ─────────────────────────────────────────── */
  {
    id: 10,
    title: "This is getting personal",
    category: "Personal Projects",
    locked: false,
    interactive: false,
    preview: "",
    content: `
      <p>Here is what I wrote for an upcoming essay film. It's a collaboration project with my filmmaker friend, and to put it briefly, it's about stolen memories.</p>
      <p>It is a project in motion, that's why it's locked.</p>
      <p>We still can't decide on a name for it, so if you've got any ideas, help us out (leave a comment in the doc!).</p>
      <p>Give it a <a href="https://docs.google.com/document/d/1xGW9_hxQdSyTXibvaDgcPw2lBmE85sRkJmO3_9pwO7o/edit?tab=t.0" class="link" target="_blank" rel="noopener">read</a></p>
    `
  },

  /* ── 11 ─────────────────────────────────────────── */
  {
    id: 11,
    title: "Look! (Videos)",
    category: "Videos",
    locked: false,
    interactive: false,
    preview: "a few videos and it's over, I swear",
    content: `
      <p>A few videos and it's over, I swear</p>
      <p><a href="https://www.instagram.com/reel/DRhgrb-CB5I/?utm_source=ig_web_copy_link&igsh=NTc4MTIwNjQ2YQ==" class="link" target="_blank" rel="noopener"><strong>Wandering through the fading fall</strong></a></p>
      <p>An artistic project for Rooms Hotel Tbilisi, shot by a friend, subtitles by me.</p>
      <p><a href="https://vimeo.com/1199026273?share=copy&fl=sv&fe=ci" class="link" target="_blank" rel="noopener"><strong>The Chosen Path</strong></a></p>
      <p>A master video for a real estate project in Kobuleti, shot by Gorilla's Production, voiceover by me.</p>
      <p>Deka Development Here are the videos I directed, scripted and supervised, shot by Maverik Agency in-house production team.</p>
      <p><a href="https://www.facebook.com/reel/4277495352495619" class="link" target="_blank" rel="noopener">View 1</a></p>
      <p><a href="https://www.facebook.com/reel/1950065049191557" class="link" target="_blank" rel="noopener">View 2</a></p>
    `
  },

  /* ── 12 ─────────────────────────────────────────── */
  {
    id: 12,
    title: "What are you looking at?!",
    category: "Contact",
    locked: false,
    interactive: false,
    preview: "+995 551 383 403 · liza.Ugrekhelidze3@gmail.com",
    content: `
      <p>Wrote down my contact, so you won't forget to get in touch:</p>
      <p>+995 551 383 403</p>
      <p>liza.Ugrekhelidze3@gmail.com</p>
      <p><a href="https://www.linkedin.com/in/liza-ugrekhelidze-099b04319/" class="link" target="_blank" rel="noopener">LinkedIn</a></p>
      <p><a href="https://www.instagram.com/lizaugr/" class="link" target="_blank" rel="noopener">Instagram</a></p>
      <p><a href="https://www.behance.net/lizaugrekhe" class="link" target="_blank" rel="noopener">Behance</a></p>
    `
  }
];

/* ═══════════════════════════════════════════════════
   APP STATE
   ═══════════════════════════════════════════════════ */

let currentView  = 'grid';
let activeNoteId = null;
let justUnlocked = false;
let isMobile     = () => window.innerWidth <= 680;

/* ═══════════════════════════════════════════════════
   BACKGROUND CYCLING
   ═══════════════════════════════════════════════════ */

function initBg() {
  const nodeList = document.querySelectorAll('.bg-slide');
  if (nodeList.length === 0) return;

  /* Shuffle into a random order each page load */
  const slides = Array.from(nodeList);
  for (let i = slides.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [slides[i], slides[j]] = [slides[j], slides[i]];
  }

  /* Reset active state, then activate the first shuffled slide */
  nodeList.forEach(s => s.classList.remove('active'));
  slides[0].classList.add('active');

  let current = 0;
  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 6000);
}

/* ═══════════════════════════════════════════════════
   LANDING → APP TRANSITION
   ═══════════════════════════════════════════════════ */

function enterApp() {
  const landing = document.getElementById('landing');
  const app     = document.getElementById('app');
  landing.classList.add('leaving');
  setTimeout(() => { landing.style.display = 'none'; }, 700);
  app.classList.add('visible');
  renderGrid();
  showView('grid');
}

document.getElementById('enter-btn').addEventListener('click', enterApp);
document.getElementById('landing-card').addEventListener('click', enterApp);
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !document.getElementById('app').classList.contains('visible')) {
    enterApp();
  }
});

/* ═══════════════════════════════════════════════════
   VIEW SWITCHING
   ═══════════════════════════════════════════════════ */

function showView(view) {
  currentView = view;
  const grid  = document.getElementById('view-grid');
  const split = document.getElementById('view-split');
  grid.classList.toggle('active', view === 'grid');
  split.classList.toggle('active', view === 'split');
  document.getElementById('btn-grid').classList.toggle('active', view === 'grid');
  document.getElementById('btn-list').classList.toggle('active', view === 'split');
}

document.getElementById('btn-grid').addEventListener('click', () => {
  showView('grid');
  setBack(false);
});
document.getElementById('btn-list').addEventListener('click', () => {
  showView('split');
  renderSplit(activeNoteId);
  setBack(false);
});
document.getElementById('btn-back').addEventListener('click', () => {
  if (isMobile() && currentView === 'split') {
    document.getElementById('split-content').classList.remove('mobile-open');
    setBack(false);
  } else {
    showView('grid');
    setBack(false);
  }
});

function setBack(enabled) {
  document.getElementById('btn-back').disabled = !enabled;
}

/* ─── Nav links ─────────────────────────────── */
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const goto = link.dataset.goto;
    if (goto === 'notes') {
      setNavActive('notes');
      showView('grid');
      setBack(false);
    } else if (goto === 'about') {
      openNote(1);
    } else if (goto === 'contact') {
      openNote(12);
    }
  });
});

function setNavActive(section) {
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  document.querySelector(`.nav-link[data-goto="${section}"]`).classList.add('active');
}

/* ═══════════════════════════════════════════════════
   GRID RENDERING
   ═══════════════════════════════════════════════════ */

function renderGrid(filtered) {
  const list = filtered || NOTES;
  const top  = list.filter(n => n.id <= 8);
  const more = list.filter(n => n.id >= 9);
  document.getElementById('grid-top').innerHTML  = top.map(noteCard).join('');
  document.getElementById('grid-more').innerHTML = more.map(noteCard).join('');
  document.querySelectorAll('.note-card').forEach(card => {
    card.addEventListener('click', () => openNote(parseInt(card.dataset.id)));
  });
}

function noteCard(note) {
  const isActive  = note.id === activeNoteId;
  const lockBadge = note.locked
    ? `<div class="note-card-lock">${LOCK_SVG}</div>`
    : '';
  return `
    <div class="note-card${isActive ? ' selected' : ''}" data-id="${note.id}">
      ${lockBadge}
      <div class="note-card-preview">${note.locked ? '' : note.preview}</div>
      <div class="note-card-title">${note.title}</div>
      <div class="note-card-cat">${note.category}</div>
    </div>`;
}

/* ═══════════════════════════════════════════════════
   SPLIT VIEW RENDERING
   ═══════════════════════════════════════════════════ */

function renderSplit(selectedId) {
  const listEl = document.getElementById('split-list');
  listEl.innerHTML = NOTES.map(n => {
    const lockBadge = n.locked
      ? `<span class="list-lock">${LOCK_SVG}</span>`
      : '';
    return `
      <div class="list-item${n.id === selectedId ? ' active' : ''}" data-id="${n.id}">
        <div class="list-item-title">${lockBadge}${n.title}</div>
        <div class="list-item-cat">${n.category}</div>
      </div>`;
  }).join('');
  listEl.querySelectorAll('.list-item').forEach(item => {
    item.addEventListener('click', () => openNote(parseInt(item.dataset.id)));
  });
  if (selectedId) {
    renderContent(selectedId);
  } else {
    document.getElementById('content-inner').innerHTML = '';
  }
}

/* ═══════════════════════════════════════════════════
   OPEN A NOTE
   ═══════════════════════════════════════════════════ */

function openNote(id) {
  const note = NOTES.find(n => n.id === id);
  if (!note) return;
  activeNoteId = id;

  /* Smart nav active state */
  if (id === 1) {
    setNavActive('about');
  } else if (id === 12) {
    setNavActive('contact');
  } else {
    setNavActive('notes');
  }

  showView('split');
  renderSplit(id);

  if (isMobile()) {
    document.getElementById('split-content').classList.add('mobile-open');
    setBack(true);
  } else {
    setBack(false);
  }

  document.querySelectorAll('.note-card').forEach(c => {
    c.classList.toggle('selected', parseInt(c.dataset.id) === id);
  });
}

/* ═══════════════════════════════════════════════════
   CONTENT RENDERING
   ═══════════════════════════════════════════════════ */

function renderContent(id) {
  const note  = NOTES.find(n => n.id === id);
  const inner = document.getElementById('content-inner');

  /* ── Locked ── */
  if (note.locked && !justUnlocked) {
    inner.innerHTML = `
      <div class="lock-screen">
        <div class="lock-screen-icon">${LOCK_SVG}</div>
        <p class="lock-screen-title">This note is locked.</p>
        <button class="lock-screen-btn" id="view-note-btn">View Note</button>
      </div>`;
    document.getElementById('view-note-btn').addEventListener('click', () => showPasswordModal(id));
    return;
  }
  justUnlocked = false;

  /* ── Interactive ── */
  if (note.interactive) {
    inner.innerHTML = `
      <p class="write-sub">New Note</p>
      <div class="editor-wrap">
        <div class="editor-toolbar">
          <button class="editor-btn" data-cmd="bold"><strong>B</strong></button>
          <button class="editor-btn" data-cmd="italic"><em>I</em></button>
          <button class="editor-btn" data-cmd="underline"><u>U</u></button>
        </div>
        <div class="editor-area" contenteditable="true" spellcheck="true"></div>
      </div>`;
    inner.querySelectorAll('.editor-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.execCommand(btn.dataset.cmd, false, null);
        inner.querySelector('.editor-area').focus();
      });
    });
    return;
  }

  /* ── Regular ── */
  inner.innerHTML = note.content;

  /* Photo lightbox */
  inner.querySelectorAll('img[data-lightbox]').forEach(img => {
    img.addEventListener('click', () => openLightbox(img.src));
  });

  /* Video thumbnail lightbox */
  inner.querySelectorAll('.video-thumb-wrap').forEach(wrap => {
    wrap.addEventListener('click', () => openVideoLightbox(wrap.dataset.videoSrc));
  });
}

/* ═══════════════════════════════════════════════════
   SEARCH  (searches full note content)
   ═══════════════════════════════════════════════════ */

function stripHtml(html) {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
}

document.getElementById('search').addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase();
  if (!q) { renderGrid(); return; }
  const filtered = NOTES.filter(n =>
    n.title.toLowerCase().includes(q) ||
    n.category.toLowerCase().includes(q) ||
    n.preview.toLowerCase().includes(q) ||
    stripHtml(n.content).includes(q)
  );
  renderGrid(filtered);
  showView('grid');
});

/* ═══════════════════════════════════════════════════
   DRAGGABLE DIVIDER
   ═══════════════════════════════════════════════════ */

function initDivider() {
  const handle  = document.getElementById('split-handle');
  const listEl  = document.getElementById('split-list');
  const splitEl = document.getElementById('view-split');
  let dragging = false, startX = 0, startW = 0;

  handle.addEventListener('mousedown', e => {
    if (isMobile()) return;
    dragging = true;
    startX   = e.clientX;
    startW   = listEl.offsetWidth;
    handle.classList.add('dragging');
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  });
  document.addEventListener('mousemove', e => {
    if (!dragging) return;
    const totalW = splitEl.offsetWidth;
    const newW   = Math.min(Math.max(startW + (e.clientX - startX), 160), totalW * 0.6);
    listEl.style.width = newW + 'px';
  });
  document.addEventListener('mouseup', () => {
    if (!dragging) return;
    dragging = false;
    handle.classList.remove('dragging');
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
  });
}

/* ═══════════════════════════════════════════════════
   PASSWORD MODAL
   ═══════════════════════════════════════════════════ */

let pendingUnlockId = null;

function showPasswordModal(id) {
  pendingUnlockId = id;
  const modal = document.getElementById('modal-lock');
  modal.classList.add('open');
  document.getElementById('lock-input').value = '';
  document.getElementById('lock-error').style.display = 'none';
  setTimeout(() => document.getElementById('lock-input').focus(), 50);
}

function attemptUnlock() {
  const val = document.getElementById('lock-input').value.toUpperCase().trim();
  if (val === 'MASE') {
    const id = pendingUnlockId;
    closeModal();
    justUnlocked = true;
    openNote(id);
  } else {
    document.getElementById('lock-error').style.display = 'block';
    document.getElementById('lock-input').value = '';
  }
}

function closeModal() {
  document.getElementById('modal-lock').classList.remove('open');
  pendingUnlockId = null;
}

document.getElementById('lock-submit').addEventListener('click', attemptUnlock);
document.getElementById('lock-cancel').addEventListener('click', closeModal);
document.getElementById('lock-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') attemptUnlock();
  if (e.key === 'Escape') closeModal();
});

/* ═══════════════════════════════════════════════════
   LIGHTBOX  (images + videos, with zoom + pan)
   ═══════════════════════════════════════════════════ */

let zoomLevel = 1;
let panX = 0, panY = 0;

function applyTransform() {
  const img = document.getElementById('lightbox-img');
  img.style.transform = `translate(${panX}px, ${panY}px) scale(${zoomLevel})`;
  img.style.cursor = zoomLevel > 1 ? 'grab' : 'zoom-in';
}

function resetTransform() { zoomLevel = 1; panX = 0; panY = 0; }

function openLightbox(src) {
  resetTransform();
  const lb  = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  img.src = src;
  applyTransform();
  lb.classList.remove('video-mode');
  lb.classList.add('open');
}

function openVideoLightbox(src) {
  const lb  = document.getElementById('lightbox');
  const vid = document.getElementById('lightbox-video');
  vid.src = src;
  vid.load();
  lb.classList.add('open', 'video-mode');
  vid.play().catch(() => {});
}

function closeLightbox() {
  const lb  = document.getElementById('lightbox');
  const vid = document.getElementById('lightbox-video');
  lb.classList.remove('open', 'video-mode');
  vid.pause();
  vid.src = '';
  resetTransform();
  applyTransform();
}

(function () {
  const lb  = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');

  /* ── Scroll-wheel zoom centered on cursor ── */
  lb.addEventListener('wheel', e => {
    if (!lb.classList.contains('open') || lb.classList.contains('video-mode')) return;
    e.preventDefault();
    const oldZoom = zoomLevel;
    const newZoom = Math.min(4, Math.max(1, oldZoom + (e.deltaY < 0 ? 0.3 : -0.3)));
    if (newZoom === oldZoom) return;
    const rect = img.getBoundingClientRect();
    panX += (e.clientX - (rect.left + rect.width  / 2)) * (1 - newZoom / oldZoom);
    panY += (e.clientY - (rect.top  + rect.height / 2)) * (1 - newZoom / oldZoom);
    zoomLevel = newZoom;
    if (zoomLevel <= 1) { zoomLevel = 1; panX = 0; panY = 0; }
    applyTransform();
  }, { passive: false });

  /* ── Mouse drag to pan ── */
  let isDragging = false, didDrag = false;
  let dragStartX = 0, dragStartY = 0, panStartX = 0, panStartY = 0;

  img.addEventListener('mousedown', e => {
    if (!lb.classList.contains('open') || lb.classList.contains('video-mode')) return;
    isDragging = true; didDrag = false;
    dragStartX = e.clientX; dragStartY = e.clientY;
    panStartX  = panX;      panStartY  = panY;
    img.style.cursor = 'grabbing';
    e.preventDefault();
  });

  document.addEventListener('mousemove', e => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) didDrag = true;
    if (zoomLevel > 1) { panX = panStartX + dx; panY = panStartY + dy; applyTransform(); }
  });

  document.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    if (!didDrag) {
      zoomLevel = zoomLevel > 1 ? 1 : 2;
      if (zoomLevel <= 1) { zoomLevel = 1; panX = 0; panY = 0; }
    }
    applyTransform();
  });

  /* ── Pinch-to-zoom + single-touch pan (mobile) ── */
  let initDist = 0, initZoom = 1, touchDragStart = null, touchPanStart = null;

  img.addEventListener('touchstart', e => {
    if (e.touches.length === 2) {
      initDist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      initZoom = zoomLevel; touchDragStart = null;
    } else if (e.touches.length === 1 && zoomLevel > 1) {
      touchDragStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      touchPanStart  = { x: panX, y: panY };
    }
  }, { passive: true });

  img.addEventListener('touchmove', e => {
    if (e.touches.length === 2) {
      e.preventDefault();
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      zoomLevel = Math.min(4, Math.max(1, initZoom * (dist / initDist)));
      if (zoomLevel <= 1) { zoomLevel = 1; panX = 0; panY = 0; }
      applyTransform();
    } else if (e.touches.length === 1 && touchDragStart && zoomLevel > 1) {
      e.preventDefault();
      panX = touchPanStart.x + (e.touches[0].clientX - touchDragStart.x);
      panY = touchPanStart.y + (e.touches[0].clientY - touchDragStart.y);
      applyTransform();
    }
  }, { passive: false });

})();

document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
document.getElementById('lightbox-overlay').addEventListener('click', closeLightbox);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeLightbox(); closeModal(); }
});

/* ═══════════════════════════════════════════════════
   BOOT
   ═══════════════════════════════════════════════════ */

initBg();
initDivider();
