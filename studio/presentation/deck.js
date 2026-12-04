(() => {
  const stage = document.getElementById('stage');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const progressBar = document.getElementById('progress-bar');
  const notesDrawer = document.getElementById('notes-drawer');
  const notesMeta = document.getElementById('notes-meta');
  const notesText = document.getElementById('notes-text');
  const gridModal = document.getElementById('grid-modal');
  const gridCards = document.getElementById('grid-cards');

  let current = 0;

  // Detect capture mode (?capture=1) to keep screenshots spotless
  if (new URLSearchParams(window.location.search).get('capture') === '1') {
    document.body.classList.add('capture-mode');
  }

  function scaleStage() {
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

  function goTo(idx, updateHash = true) {
    const target = Math.max(0, Math.min(slides.length - 1, idx));
    const prev = current;
    slides.forEach((s, i) => s.classList.toggle('active', i === target));
    current = target;
    progressBar.style.width = `${((current + 1) / slides.length) * 100}%`;
    updateNotes(slides[current], current);
    handleSlideMedia(prev, current);
    if (updateHash) {
      history.replaceState(null, '', `#${current + 1}`);
    }
    renderGridHighlight();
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

    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      goTo(current + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === 'Backspace') {
      e.preventDefault();
      goTo(current - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goTo(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goTo(slides.length - 1);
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

  // HUD buttons
  document.getElementById('btn-prev')?.addEventListener('click', () => goTo(current - 1));
  document.getElementById('btn-next')?.addEventListener('click', () => goTo(current + 1));
  document.getElementById('btn-notes')?.addEventListener('click', () => notesDrawer.classList.toggle('open'));
  document.getElementById('btn-grid')?.addEventListener('click', () => gridModal.classList.toggle('open'));
  document.getElementById('btn-fs')?.addEventListener('click', toggleFullscreen);
  document.getElementById('btn-close-grid')?.addEventListener('click', () => gridModal.classList.remove('open'));

  window.addEventListener('resize', scaleStage);
  window.addEventListener('hashchange', () => goTo(parseHash(), false));

  scaleStage();
  renderGrid();
  goTo(parseHash(), false);
})();
