/* ============================================================
   EXHALE v3 — App logic
   ============================================================ */

(() => {
  'use strict';

  // ---------- Configuration ---------------------------------
  const ROTATION_MS    = 3 * 60 * 60 * 1000;   // 3 hours
  const READ_WPM       = 240;
  const FADE_IN_DELAY  = 1300;
  const PRESS_MS       = 200;
  const DAY_MS         = 24 * 60 * 60 * 1000;

  // ---------- State ------------------------------------------

  let karaokeTimers   = [];
  let isSeeActive     = false;

  // Random override: when user rolls the dice, we override the time-based
  // passage and artwork until the dice is rolled again or the slot rolls over.
  let randomPassageIdx = null;
  let randomArtIdx     = null;

  // The artwork currently shown (including title/artist/image url).
  // Set by showArtwork() once an image actually loads — this is what the
  // download button uses, and ensures we never offer a download for a broken url.
  let cachedArt        = null;

  // Indices we've tried but couldn't load (404, broken image, blocked, etc.)
  // We skip these on subsequent picks for the rest of the session.
  const brokenArtIndices = new Set();

  // Click sound
  const clickSound = new Audio('click.mp3');
  clickSound.volume = 0.55;
  clickSound.preload = 'auto';

  function playClick() {
    const s = clickSound.cloneNode();
    s.volume = clickSound.volume;
    s.play().catch(() => {});
  }

  // ---------- Helpers ---------------------------------------

  function timeBasedPassageIndex() {
    const slot = Math.floor(Date.now() / ROTATION_MS);
    return ((slot % PASSAGES.length) + PASSAGES.length) % PASSAGES.length;
  }

  function currentPassageIndex() {
    return randomPassageIdx !== null ? randomPassageIdx : timeBasedPassageIndex();
  }

  function msUntilNextRotation() {
    const slotEnd = (Math.floor(Date.now() / ROTATION_MS) + 1) * ROTATION_MS;
    return slotEnd - Date.now();
  }

  function wrapTextInChars(targetEl, text) {
    targetEl.innerHTML = '';
    const words = text.split(' ');
    const chars = [];

    words.forEach((word, wi) => {
      const wordSpan = document.createElement('span');
      wordSpan.className = 'word';

      [...word].forEach(ch => {
        const charSpan = document.createElement('span');
        charSpan.className = 'char';
        charSpan.textContent = ch;
        wordSpan.appendChild(charSpan);
        chars.push(charSpan);
      });

      targetEl.appendChild(wordSpan);

      if (wi < words.length - 1) {
        targetEl.appendChild(document.createTextNode(' '));
      }
    });

    return chars;
  }

  function startKaraoke(allChars) {
    cancelKaraoke();
    if (!allChars.length) return;

    const approxWords = allChars.length / 5;
    const minutes = approxWords / READ_WPM;
    const totalMs = Math.max(4500, minutes * 60 * 1000);
    const perCharMs = totalMs / allChars.length;

    allChars.forEach((char, i) => {
      const t = setTimeout(() => char.classList.add('char--read'), i * perCharMs);
      karaokeTimers.push(t);
    });
  }

  function cancelKaraoke() {
    karaokeTimers.forEach(clearTimeout);
    karaokeTimers = [];
  }

  function getAllChars() {
    return [
      ...document.querySelectorAll('#passage-text .char'),
      ...document.querySelectorAll('#passage-attribution .char')
    ];
  }

  // ---------- Slot rollover watcher --------------------------
  // No visible timer anymore, but we still need to refresh the passage
  // when the 3-hour slot ticks over.

  function rolloverWatcher() {
    let lastSlot = Math.floor(Date.now() / ROTATION_MS);
    setInterval(() => {
      const currentSlot = Math.floor(Date.now() / ROTATION_MS);
      if (currentSlot !== lastSlot) {
        lastSlot = currentSlot;
        randomPassageIdx = null;     // clear any dice override
        loadCurrentPassage();
      }
    }, 30000);   // check every 30s — plenty for a 3-hour rotation
  }

  // ---------- Load passage -----------------------------------

  function loadCurrentPassage(opts = {}) {
    const passage = PASSAGES[currentPassageIndex()];
    const textEl = document.getElementById('passage-text');
    const attrEl = document.getElementById('passage-attribution');
    const passageWrap = document.getElementById('passage');

    const quoted = `\u201C${passage.text}\u201D`;
    const passageChars = wrapTextInChars(textEl, quoted);
    const authorChars  = wrapTextInChars(attrEl, passage.author);

    // Re-trigger the fade-in animation
    passageWrap.classList.remove('passage--fade');
    void passageWrap.offsetWidth;       // force reflow
    passageWrap.classList.add('passage--fade');

    const delay = opts.immediate ? 100 : FADE_IN_DELAY;
    setTimeout(() => startKaraoke([...passageChars, ...authorChars]), delay);
  }

  // ---------- Mechanical button press ------------------------

  function pressKnob(knob) {
    knob.classList.add('knob--pressed');
    setTimeout(() => knob.classList.remove('knob--pressed'), PRESS_MS);
  }

  function lockOtherKnobs(activeKnob) {
    document.querySelectorAll('.knob').forEach(k => {
      if (k !== activeKnob) k.classList.add('knob--disabled');
    });
  }

  function unlockAllKnobs() {
    document.querySelectorAll('.knob').forEach(k => k.classList.remove('knob--disabled'));
  }

  // ---------- Action button (Copy in read mode, Download in see mode)

  // Icon SVGs as strings — swapped based on current mode
  const COPY_ICON = `<svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M14.375 5.625H3.125V16.875H14.375V5.625Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M5.625 3.125H16.875V14.375" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  </svg>`;

  const DOWNLOAD_ICON = `<svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M10 11.25V2.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M16.875 11.25V16.25H3.125V11.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M13.125 8.125L10 11.25L6.875 8.125" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  </svg>`;

  function setActionIcon(mode) {
    const iconEl = document.getElementById('action-icon');
    const btn    = document.getElementById('btn-action');
    if (mode === 'see') {
      iconEl.innerHTML = DOWNLOAD_ICON;
      btn.setAttribute('aria-label', 'Download artwork');
    } else {
      iconEl.innerHTML = COPY_ICON;
      btn.setAttribute('aria-label', 'Copy passage');
    }
  }

  async function copyPassageToClipboard() {
    const passage = PASSAGES[currentPassageIndex()];
    const text = `\u201C${passage.text}\u201D\n\u2014 ${passage.author}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      console.error('Copy failed:', err);
    }
  }

  async function downloadCurrentArtwork() {
    if (!cachedArt || !cachedArt.image) return;

    const safeName = `${cachedArt.title} - ${cachedArt.artist}`
      .replace(/[<>:"/\\|?*]/g, '')
      .slice(0, 80);

    // Open the image in a new tab — user can right-click → Save As, or
    // browsers that respect the download attribute will save directly.
    // We avoid fetch+blob because the Met's CDN doesn't serve CORS headers,
    // which blocks blob conversion in the browser.
    const a = document.createElement('a');
    a.href = cachedArt.image;
    a.download = safeName;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function setupActionButton() {
    const btn = document.getElementById('btn-action');

    btn.addEventListener('click', async () => {
      playClick();
      pressKnob(btn);

      if (isSeeActive) {
        await downloadCurrentArtwork();
      } else {
        await copyPassageToClipboard();
      }
    });
  }

  // ---------- Read / See toggle -------------------------------

  function setupModeToggle() {
    const wrap = document.getElementById('toggle-mode');
    const knob = document.getElementById('knob-mode');
    const passageEl = document.getElementById('passage');
    const artworkEl = document.getElementById('artwork');

    knob.addEventListener('click', async () => {
      playClick();
      pressKnob(knob);

      const newState = wrap.dataset.state === 'read' ? 'see' : 'read';
      wrap.dataset.state = newState;
      knob.setAttribute('aria-checked', newState === 'see' ? 'true' : 'false');

      if (newState === 'see') {
        // Stop any running karaoke before we hide the passage
        cancelKaraoke();
        await showArtwork();
        passageEl.classList.add('passage--hidden');
        artworkEl.classList.add('artwork--visible');
        artworkEl.setAttribute('aria-hidden', 'false');
        isSeeActive = true;
      } else {
        artworkEl.classList.remove('artwork--visible');
        artworkEl.setAttribute('aria-hidden', 'true');
        passageEl.classList.remove('passage--hidden');
        isSeeActive = false;
        // Reset and replay the karaoke from the empty state every time we
        // come back to read mode. Otherwise the chars stay marked as read
        // from the prior cycle and the passage appears fully filled in.
        replayKaraoke();
      }

      // Swap the action icon (copy ↔ download)
      setActionIcon(newState);
    });
  }

  // Strip the .char--read class from every character and re-run the
  // karaoke from scratch on whatever passage is currently rendered.
  function replayKaraoke() {
    cancelKaraoke();
    const chars = getAllChars();
    chars.forEach(c => c.classList.remove('char--read'));
    // small delay so the eye registers the empty state before fill begins
    setTimeout(() => startKaraoke(chars), 200);
  }

  // ---------- Light / Dark toggle ----------------------------

  function setupThemeToggle() {
    const wrap = document.getElementById('toggle-theme');
    const knob = document.getElementById('knob-theme');

    knob.addEventListener('click', () => {
      playClick();
      pressKnob(knob);

      const newState = wrap.dataset.state === 'light' ? 'dark' : 'light';
      wrap.dataset.state = newState;
      knob.setAttribute('aria-checked', newState === 'dark' ? 'true' : 'false');
      document.documentElement.dataset.theme = newState;
    });
  }

  // ---------- Dice button ------------------------------------

  // Dice face SVG paths (the rounded square frame is shared, dots vary)
  const DICE_FRAME = `<path d="M15 3.125H5C3.96447 3.125 3.125 3.96447 3.125 5V15C3.125 16.0355 3.96447 16.875 5 16.875H15C16.0355 16.875 16.875 16.0355 16.875 15V5C16.875 3.96447 16.0355 3.125 15 3.125Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;

  // Each dot is positioned. Dot syntax: cx,cy
  const DOT = (cx, cy) =>
    `<circle cx="${cx}" cy="${cy}" r="0.94" fill="currentColor"/>`;

  const DICE_FACES = {
    1: [[10, 10]],
    2: [[7.1875, 6.5625], [12.8125, 13.4375]],
    3: [[7.1875, 6.5625], [10, 10], [12.8125, 13.4375]],
    4: [[7.1875, 6.5625], [12.8125, 6.5625], [7.1875, 13.4375], [12.8125, 13.4375]],
    5: [[7.1875, 6.5625], [12.8125, 6.5625], [10, 10], [7.1875, 13.4375], [12.8125, 13.4375]],
    6: [[7.1875, 6.5625], [12.8125, 6.5625], [7.1875, 10], [12.8125, 10], [7.1875, 13.4375], [12.8125, 13.4375]]
  };

  function renderDice(face) {
    const dots = DICE_FACES[face].map(([cx, cy]) => DOT(cx, cy)).join('');
    const svg = `<svg viewBox="0 0 20 20">${DICE_FRAME}${dots}</svg>`;
    document.getElementById('dice-face').innerHTML = svg;
  }

  let lastDiceFace = 1;

  function rollDice() {
    // Truly random — but if we get the same face as last time, re-roll once
    // so consecutive rolls always look different (gentle UX nicety).
    let face;
    do {
      face = Math.floor(Math.random() * 6) + 1;
    } while (face === lastDiceFace && Math.random() > 0.2);
    lastDiceFace = face;
    renderDice(face);
  }

  function rollNewPassageAndArt() {
    // Pick a random passage different from the current one
    const current = currentPassageIndex();
    let next;
    do {
      next = Math.floor(Math.random() * PASSAGES.length);
    } while (next === current && PASSAGES.length > 1);
    randomPassageIdx = next;

    // Pick a random artwork different from the current one
    if (artworkPool.length > 1) {
      const currentArt = randomArtIdx !== null ? randomArtIdx : dailyArtIndex();
      let nextArt;
      do {
        nextArt = Math.floor(Math.random() * artworkPool.length);
      } while (nextArt === currentArt);
      randomArtIdx = nextArt;
    }

    loadCurrentPassage({ immediate: true });
  }

  function setupDiceButton() {
    const btn = document.getElementById('btn-dice');
    renderDice(1);             // initial face

    btn.addEventListener('click', async () => {
      playClick();
      pressKnob(btn);
      rollDice();
      rollNewPassageAndArt();

      // If the user is currently in See mode, refresh the artwork view too
      if (isSeeActive) await showArtwork();
    });
  }

  // ---------- Artwork pool (Met + Art Institute + Rijksmuseum) -----------
  //
  // We build a pool of vetted artworks from three free APIs:
  //   - Met Museum (highlights flagged by curators) — ~50% weight
  //   - Art Institute of Chicago (boosted + public domain) — ~35%
  //   - Rijksmuseum (paintings with images) — ~15%
  //
  // The first visitor of each day waits ~5-10 seconds while we fetch.
  // Result is cached in localStorage for the day. The dice picks
  // randomly from the pool; the daily rotation deterministically picks
  // based on the day index.

  const POOL_CACHE_KEY     = 'exhale.pool.v1';
  const POOL_CACHE_DAY_KEY = 'exhale.pool.day';

  // Targets — how many we try to fetch from each source. Real numbers will
  // be slightly lower because some artworks lack images or metadata.
  const MET_TARGET   = 200;
  const AIC_TARGET   = 600;
  const RIJKS_TARGET = 200;

  let artworkPool = [];           // populated on first load
  let poolReady   = false;        // becomes true once the pool is loaded
  let poolReadyResolve;
  const poolReadyPromise = new Promise(r => { poolReadyResolve = r; });

  /* ---------- Met Museum ----------
     Two-step: get a list of highlight IDs, then fetch each by ID.
     The listing endpoint returns ~1,800 IDs. We sample MET_TARGET of them.
     To avoid rate-limiting, we fetch with a small concurrency limit. */
  async function fetchMetHighlights() {
    try {
      const idsRes = await fetch(
        'https://collectionapi.metmuseum.org/public/collection/v1/search?isHighlight=true&hasImages=true&q=*'
      );
      if (!idsRes.ok) return [];
      const idsData = await idsRes.json();
      const allIds = idsData.objectIDs || [];
      if (!allIds.length) return [];

      // Random sample of MET_TARGET
      const shuffled = allIds.slice().sort(() => Math.random() - 0.5);
      const sample = shuffled.slice(0, MET_TARGET);

      // Fetch each in parallel batches (browser handles ~6 concurrent reqs)
      const BATCH = 12;
      const out = [];
      for (let i = 0; i < sample.length; i += BATCH) {
        const batch = sample.slice(i, i + BATCH);
        const results = await Promise.all(
          batch.map(id =>
            fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`)
              .then(r => r.ok ? r.json() : null)
              .catch(() => null)
          )
        );
        results.forEach(d => {
          if (d && (d.primaryImageSmall || d.primaryImage)) {
            out.push({
              image:  d.primaryImageSmall || d.primaryImage,
              title:  d.title || 'Untitled',
              artist: d.artistDisplayName || 'Unknown',
              source: 'met'
            });
          }
        });
      }
      return out;
    } catch (e) {
      console.warn('Met fetch failed:', e);
      return [];
    }
  }

  /* ---------- Art Institute of Chicago ----------
     Single bulk endpoint with filters. Returns image_id we have to compose
     into the IIIF image URL. Their /full/843, IIIF spec gives 843px wide. */
  async function fetchArtInstitute() {
    try {
      // Their API limits to 100 per page; we paginate to AIC_TARGET
      const out = [];
      const PAGE_SIZE = 100;
      const pages = Math.ceil(AIC_TARGET / PAGE_SIZE);

      for (let p = 1; p <= pages; p++) {
        const url =
          'https://api.artic.edu/api/v1/artworks/search' +
          '?fields=id,title,artist_display,image_id,is_public_domain,is_boosted' +
          '&limit=' + PAGE_SIZE +
          '&page=' + p +
          '&query[bool][must][][term][is_public_domain]=true' +
          '&query[bool][must][][term][is_boosted]=true';

        const res = await fetch(url);
        if (!res.ok) break;
        const data = await res.json();
        const items = data.data || [];
        if (!items.length) break;

        items.forEach(item => {
          if (!item.image_id) return;
          out.push({
            image:  `https://www.artic.edu/iiif/2/${item.image_id}/full/843,/0/default.jpg`,
            title:  item.title || 'Untitled',
            artist: (item.artist_display || 'Unknown').split('\n')[0],
            source: 'aic'
          });
        });

        if (items.length < PAGE_SIZE) break;   // no more
      }
      return out;
    } catch (e) {
      console.warn('AIC fetch failed:', e);
      return [];
    }
  }

  /* ---------- Rijksmuseum ----------
     New keyless Linked Open Data API. Search for paintings with images. */
  async function fetchRijksmuseum() {
    try {
      const url = 'https://data.rijksmuseum.nl/search/collection?type=painting&imageAvailable=true&pageSize=' + RIJKS_TARGET;
      const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
      if (!res.ok) return [];
      const data = await res.json();

      // The LOD API returns JSON-LD; the items are under `orderedItems`
      const items = data.orderedItems || data.items || data['@graph'] || [];
      const out = [];

      items.forEach(item => {
        // Image URL — Rijks LOD uses `image` field (URL string or object)
        let image = null;
        if (typeof item.image === 'string') image = item.image;
        else if (item.image?.id) image = item.image.id;
        else if (item.image?.['@id']) image = item.image['@id'];

        // Title
        const title = (typeof item.title === 'string'
          ? item.title
          : (item.title?.value || item.title?.['@value'] || 'Untitled'));

        // Artist (creator)
        let artist = 'Unknown';
        if (item.creator) {
          if (typeof item.creator === 'string') artist = item.creator;
          else if (Array.isArray(item.creator) && item.creator[0]) {
            artist = typeof item.creator[0] === 'string'
              ? item.creator[0]
              : (item.creator[0].name || item.creator[0].label || 'Unknown');
          } else if (item.creator.name) artist = item.creator.name;
          else if (item.creator.label) artist = item.creator.label;
        }

        if (image) {
          out.push({
            image,
            title:  String(title),
            artist: String(artist),
            source: 'rijks'
          });
        }
      });

      return out;
    } catch (e) {
      console.warn('Rijksmuseum fetch failed:', e);
      return [];
    }
  }

  /* ---------- Pool builder ---------- */
  async function buildPool() {
    // Try cache first
    try {
      const cachedDay = localStorage.getItem(POOL_CACHE_DAY_KEY);
      const cached    = localStorage.getItem(POOL_CACHE_KEY);
      const today     = String(Math.floor(Date.now() / DAY_MS));
      if (cachedDay === today && cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length >= 100) {
          return parsed;
        }
      }
    } catch (e) { /* localStorage unavailable; ignore */ }

    // Fetch all three in parallel
    const [met, aic, rijks] = await Promise.all([
      fetchMetHighlights(),
      fetchArtInstitute(),
      fetchRijksmuseum()
    ]);

    // Combine with weighting via duplication.
    // 50% Met / 35% AIC / 15% Rijks — we duplicate refs in the pool array
    // so random picks naturally hit the right ratios. This is simpler than
    // storing weights and biasing the random pick.
    const combined = [];
    const targetSize = met.length + aic.length + rijks.length;
    if (targetSize === 0) return [];

    // For weighting: we want ratio Met:AIC:Rijks = 50:35:15.
    // We append entries proportionally — the larger source gets more slots.
    // Simplest: combine all three with their natural sizes. Met is small,
    // AIC is large, Rijks is small. To keep Met heavy, we'll oversample Met.
    const totalWeight = (met.length > 0 ? 50 : 0) + (aic.length > 0 ? 35 : 0) + (rijks.length > 0 ? 15 : 0);
    if (totalWeight === 0) return [];

    // Calculate how many slots each source should occupy. We'll target a
    // pool size of ~1500.
    const POOL_SIZE = 1500;
    const metSlots   = met.length   > 0 ? Math.round(POOL_SIZE * 50 / totalWeight) : 0;
    const aicSlots   = aic.length   > 0 ? Math.round(POOL_SIZE * 35 / totalWeight) : 0;
    const rijksSlots = rijks.length > 0 ? Math.round(POOL_SIZE * 15 / totalWeight) : 0;

    function fillSlots(arr, slots) {
      if (!arr.length || !slots) return [];
      const out = [];
      for (let i = 0; i < slots; i++) {
        out.push(arr[i % arr.length]);
      }
      return out;
    }

    combined.push(...fillSlots(met,   metSlots));
    combined.push(...fillSlots(aic,   aicSlots));
    combined.push(...fillSlots(rijks, rijksSlots));

    // Cache it
    try {
      const today = String(Math.floor(Date.now() / DAY_MS));
      localStorage.setItem(POOL_CACHE_KEY, JSON.stringify(combined));
      localStorage.setItem(POOL_CACHE_DAY_KEY, today);
    } catch (e) { /* ignore */ }

    return combined;
  }

  /* ---------- Loading state in UI ---------- */
  function showPoolLoading(visible) {
    const titleEl = document.getElementById('artwork-title');
    if (visible) {
      titleEl.textContent = 'Loading...';
    }
  }

  /* ---------- Index helpers ---------- */
  function dailyArtIndex() {
    const dayIndex = Math.floor(Date.now() / DAY_MS);
    if (!artworkPool.length) return 0;
    return ((dayIndex % artworkPool.length) + artworkPool.length) % artworkPool.length;
  }

  function activeArtIndex() {
    return randomArtIdx !== null ? randomArtIdx : dailyArtIndex();
  }

  async function showArtwork() {
    // Wait for the pool to be ready (no-op if already ready)
    if (!poolReady) {
      showPoolLoading(true);
      await poolReadyPromise;
    }

    const img      = document.getElementById('artwork-image');
    const titleEl  = document.getElementById('artwork-title');
    const artistEl = document.getElementById('artwork-artist');

    // Clear stale state so a slow/failed load doesn't show the prior artwork's caption
    img.removeAttribute('src');
    img.alt = '';
    titleEl.textContent  = 'Loading...';
    artistEl.textContent = '';

    if (!artworkPool.length) {
      titleEl.textContent  = 'Artwork unavailable';
      artistEl.textContent = '';
      return;
    }

    // Try to load the chosen artwork; if its image fails (404, blocked,
    // unsupported, etc.), mark it broken and try a different one.
    // We give up after a reasonable number of tries to avoid infinite loops
    // if the whole pool is broken.
    const maxAttempts = 8;
    let attempt = 0;
    let chosenIdx = activeArtIndex();

    while (attempt < maxAttempts) {
      // If this idx is already known-broken, jump to a different one
      if (brokenArtIndices.has(chosenIdx)) {
        chosenIdx = pickFallbackArtIdx();
        if (chosenIdx === null) break;
      }

      const art = artworkPool[chosenIdx];
      if (!art || !art.image) {
        brokenArtIndices.add(chosenIdx);
        chosenIdx = pickFallbackArtIdx();
        if (chosenIdx === null) break;
        attempt++;
        continue;
      }

      // Try loading this image. preloadImage resolves true on success,
      // false on error or timeout — never throws.
      const ok = await preloadImage(art.image, 9000);
      if (ok) {
        // Commit: write src + caption only after a confirmed successful load.
        img.src = art.image;
        img.alt = `${art.title} by ${art.artist}`;
        titleEl.textContent  = art.title;
        artistEl.textContent = art.artist;
        cachedArt = art;
        // If the user rolled the dice and we landed on a different idx
        // because of fallbacks, sync randomArtIdx so a re-roll behaves sensibly
        if (randomArtIdx !== null) randomArtIdx = chosenIdx;
        return;
      }

      brokenArtIndices.add(chosenIdx);
      chosenIdx = pickFallbackArtIdx();
      if (chosenIdx === null) break;
      attempt++;
    }

    // All attempts failed
    titleEl.textContent  = 'Artwork unavailable';
    artistEl.textContent = '';
    cachedArt = null;
  }

  // Pre-load an image with a timeout. Resolves to true on full load, false otherwise.
  function preloadImage(url, timeoutMs) {
    return new Promise(resolve => {
      const probe = new Image();
      let done = false;
      const finish = (ok) => {
        if (done) return;
        done = true;
        resolve(ok);
      };
      probe.onload  = () => finish(true);
      probe.onerror = () => finish(false);
      // crossOrigin not needed for mere visibility check
      probe.src = url;
      setTimeout(() => finish(false), timeoutMs);
    });
  }

  // Pick another artwork index that we haven't already marked broken.
  function pickFallbackArtIdx() {
    if (!artworkPool.length) return null;
    // Build the set of available indices
    const available = [];
    for (let i = 0; i < artworkPool.length; i++) {
      if (!brokenArtIndices.has(i)) available.push(i);
    }
    if (!available.length) return null;
    return available[Math.floor(Math.random() * available.length)];
  }

  // ---------- Boot -------------------------------------------

  document.addEventListener('DOMContentLoaded', () => {
    loadCurrentPassage();
    setupActionButton();
    setupModeToggle();
    setupThemeToggle();
    setupDiceButton();
    rolloverWatcher();

    // Kick off the artwork pool build in the background. The user can read
    // and copy passages immediately; only entering See mode would wait if
    // the pool isn't ready yet.
    buildPool().then(pool => {
      artworkPool = pool;
      poolReady = true;
      poolReadyResolve();
    }).catch(e => {
      console.error('Pool build failed:', e);
      poolReady = true;     // resolve anyway so See mode shows error state
      poolReadyResolve();
    });
  });

})();
