(() => {
  const root = document.documentElement;
  const viewport = document.getElementById('viewport');
  const stage = document.getElementById('stage');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const progressBar = document.getElementById('progress-bar');
  const notesDrawer = document.getElementById('notes-drawer');
  const notesMeta = document.getElementById('notes-meta');
  const notesText = document.getElementById('notes-text');
  const gridModal = document.getElementById('grid-modal');
  const gridCards = document.getElementById('grid-cards');

  const params = new URLSearchParams(window.location.search);
  const forcedMode = params.get('mode'); // ?mode=read | ?mode=stage overrides the automatic choice
  const mqRead = window.matchMedia('(max-width: 820px) and (orientation: portrait)');

  let current = 0;
  let reading = null; // true: upright phone, one slide per screen in one column · false: fixed 16:9 stage
  const rnPrev = document.getElementById('rn-prev');
  const rnNext = document.getElementById('rn-next');
  const rnCount = document.getElementById('rn-count');

  // Detect capture mode (?capture=1) to keep screenshots spotless
  if (params.get('capture') === '1') {
    document.body.classList.add('capture-mode');
  }

  // Opened straight from disk there is no studio above this folder
  if (window.location.protocol === 'file:') {
    document.querySelectorAll('.studio-link').forEach((a) => { a.style.display = 'none'; });
  }

  if (!document.fullscreenEnabled) {
    const fs = document.getElementById('btn-fs');
    if (fs) fs.style.display = 'none';
  }

  function wantReading() {
    if (forcedMode === 'read') return true;
    if (forcedMode === 'stage') return false;
    return mqRead.matches;
  }

  function scaleStage() {
    if (reading) return;
    const sw = window.innerWidth / 1920;
    const sh = window.innerHeight / 1080;
    const scale = Math.min(sw, sh);
    stage.style.transform = `scale(${scale})`;
  }

  function parseHash() {
    const m = window.location.hash.match(/^#(\d+)$/);
    if (!m) return 0;
    const idx = parseInt(m[1], 10) - 1;
    return Math.max(0, Math.min(slides.length - 1, idx));
  }

  function updateNotes(slideEl, idx) {
    const title = slideEl.dataset.title || `Slide ${idx + 1}`;
    const min = slideEl.dataset.min || '';
    const cum = slideEl.dataset.cum || '';
    const notes = slideEl.dataset.notes || '';
    notesMeta.innerHTML = `<span>SLIDE ${String(idx + 1).padStart(2, '0')} / ${slides.length} · ${title}</span><span>${min} · ${cum}</span>`;
    notesText.textContent = notes;
  }

  function handleSlideMedia(prevIdx, nextIdx) {
    if (prevIdx !== nextIdx && slides[prevIdx]) {
      slides[prevIdx].querySelectorAll('video').forEach((v) => v.pause());
    }
    const nextSlide = slides[nextIdx];
    if (nextSlide && !document.body.classList.contains('capture-mode')) {
      nextSlide.querySelectorAll('video').forEach((v) => {
        v.muted = true;
        v.play().catch(() => {});
      });
    }
  }

  // The stage shows hidden slides instantly, so everything is fetched up front;
  // on a phone only the current slide and its neighbours are fetched.
  function loadAllImages() {
    document.querySelectorAll('img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; });
  }

  function loadNear(idx) {
    for (let i = idx - 1; i <= idx + 1; i++) {
      if (slides[i]) slides[i].querySelectorAll('img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; });
    }
  }

  function setCurrent(target, updateHash) {
    root.classList.toggle('back', target < current);
    current = target;
    if (reading) loadNear(current);
    if (rnCount) rnCount.textContent = `${String(current + 1).padStart(2, '0')} / ${slides.length}`;
    if (rnPrev) rnPrev.disabled = current === 0;
    if (rnNext) rnNext.disabled = current === slides.length - 1;
    slides.forEach((s, i) => s.classList.toggle('active', i === current));
    progressBar.style.width = `${((current + 1) / slides.length) * 100}%`;
    updateNotes(slides[current], current);
    if (updateHash) {
      try { history.replaceState(null, '', `#${current + 1}`); } catch (e) { /* rate-limited: keep going */ }
    }
    renderGridHighlight();
  }

  function goTo(idx, updateHash = true) {
    const target = Math.max(0, Math.min(slides.length - 1, idx));
    const prev = current;
    setCurrent(target, updateHash);
    if (prev !== current) slides[current].scrollTop = 0;
    handleSlideMedia(prev, current);
  }

  function applyMode() {
    const want = wantReading();
    if (want === reading) return;
    reading = want;
    root.classList.toggle('reading', reading);
    gridModal.classList.remove('open');
    notesDrawer.classList.remove('open');
    window.scrollTo(0, 0);
    if (reading) {
      stage.style.transform = '';
      loadNear(current);
    } else {
      loadAllImages();
      slides.forEach((sl) => { sl.scrollTop = 0; });
      scaleStage();
    }
    handleSlideMedia(current, current);
  }

  function renderGrid() {
    gridCards.innerHTML = '';
    slides.forEach((s, i) => {
      const div = document.createElement('div');
      div.className = 'g-card';
      div.innerHTML = `<div class="g-n"><span>${String(i + 1).padStart(2, '0')}</span><span>${s.dataset.min || ''}</span></div><div class="g-t">${s.dataset.title || ''}</div>`;
      div.addEventListener('click', () => {
        gridModal.classList.remove('open');
        goTo(i);
      });
      gridCards.appendChild(div);
    });
  }

  function renderGridHighlight() {
    Array.from(gridCards.children).forEach((el, i) => {
      el.classList.toggle('current', i === current);
    });
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  function toggleActiveVideo() {
    const v = slides[current]?.querySelector('video');
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      gridModal.classList.remove('open');
      notesDrawer.classList.remove('open');
      return;
    }
    if (gridModal.classList.contains('open')) return;
    const pageKeys = !reading; // upright phone layout: Space / PageDown scroll inside a tall slide

    if (e.key === 'ArrowRight' || (pageKeys && (e.key === 'PageDown' || e.key === ' '))) {
      e.preventDefault();
      goTo(current + 1);
    } else if (e.key === 'ArrowLeft' || (pageKeys && (e.key === 'PageUp' || e.key === 'Backspace'))) {
      e.preventDefault();
      goTo(current - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goTo(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goTo(slides.length - 1);
    } else if (reading) {
      return;
    } else if (e.key === 'n' || e.key === 'N') {
      notesDrawer.classList.toggle('open');
    } else if (e.key === 'g' || e.key === 'G') {
      gridModal.classList.toggle('open');
    } else if (e.key === 'f' || e.key === 'F') {
      toggleFullscreen();
    } else if (e.key === 'v' || e.key === 'V') {
      toggleActiveVideo();
    }
  });

  // Touch: a sideways swipe turns the slide everywhere; on the 16:9 stage (phone held
  // sideways, tablet) a tap on the left third goes back and anywhere else goes forward.
  let touch = null;
  viewport.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) { touch = null; return; }
    const t = e.touches[0];
    touch = { x: t.clientX, y: t.clientY, at: Date.now(), target: e.target };
  }, { passive: true });

  // A drag that is clearly sideways is ours: stop the browser from treating it as back/forward
  viewport.addEventListener('touchmove', (e) => {
    if (!touch || e.touches.length !== 1 || !e.cancelable) return;
    const t = e.touches[0];
    const dx = Math.abs(t.clientX - touch.x);
    const dy = Math.abs(t.clientY - touch.y);
    if (dx > 10 && dx > dy * 1.2) e.preventDefault();
  }, { passive: false });

  viewport.addEventListener('touchend', (e) => {
    const s = touch;
    touch = null;
    if (!s || e.touches.length) return;
    if (window.visualViewport && window.visualViewport.scale > 1.05) return; // zoomed in: fingers pan the picture
    const on = (sel) => s.target.closest && s.target.closest(sel);
    if (on('video, .video-shell')) return; // the player keeps its own gestures
    const t = e.changedTouches[0];
    const dx = t.clientX - s.x;
    const dy = t.clientY - s.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      goTo(current + (dx < 0 ? 1 : -1));
    } else if (!reading && !on('a, button') && Math.abs(dx) < 12 && Math.abs(dy) < 12 && Date.now() - s.at < 450) {
      goTo(current + (t.clientX < window.innerWidth * 0.3 ? -1 : 1));
    }
  }, { passive: true });

  // HUD buttons
  document.getElementById('btn-prev')?.addEventListener('click', () => goTo(current - 1));
  document.getElementById('btn-next')?.addEventListener('click', () => goTo(current + 1));
  rnPrev?.addEventListener('click', () => goTo(current - 1));
  rnNext?.addEventListener('click', () => goTo(current + 1));
  document.getElementById('btn-notes')?.addEventListener('click', () => notesDrawer.classList.toggle('open'));
  document.getElementById('btn-grid')?.addEventListener('click', () => gridModal.classList.toggle('open'));
  document.getElementById('btn-toc')?.addEventListener('click', () => gridModal.classList.toggle('open'));
  document.getElementById('btn-fs')?.addEventListener('click', toggleFullscreen);
  document.getElementById('btn-close-grid')?.addEventListener('click', () => gridModal.classList.remove('open'));

  window.addEventListener('resize', () => { applyMode(); scaleStage(); });
  mqRead.addEventListener?.('change', () => { applyMode(); scaleStage(); });
  window.addEventListener('hashchange', () => goTo(parseHash(), false));

  renderGrid();
  setCurrent(parseHash(), false);
  applyMode();
})();
