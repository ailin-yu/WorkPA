(() => {
  const viewer = document.querySelector('#screenshot-viewer');
  if (!viewer) return;
  const image = viewer.querySelector('img');
  const stage = viewer.querySelector('.screenshot-viewer-stage');
  let trigger;
  let openingFrame = 0;
  let version = 0;
  let preparing = false;

  function syncRadius() {
    const thumbnail = trigger?.querySelector('img');
    if (!thumbnail || trigger.classList.contains('prototype-cover-desktop')) return;
    const {width, height} = thumbnail.getBoundingClientRect();
    if (!width || !height) return;
    const radius = parseFloat(getComputedStyle(thumbnail).borderTopLeftRadius);
    image.style.setProperty('--screenshot-radius', `${radius / width * 100}% / ${radius / height * 100}%`);
  }

  document.querySelectorAll('.prototype-shot').forEach(link => {
    link.addEventListener('click', async event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (viewer.open || preparing) return;
      preparing = true;
      const request = ++version;
      trigger = link;
      viewer.setAttribute('aria-label', link.dataset.screenshotTitle);
      image.alt = link.querySelector('img').alt;
      image.classList.toggle('prototype-cover-desktop', link.classList.contains('prototype-cover-desktop'));
      image.src = link.href;
      // Decode before revealing so the high-resolution image doesn't pop in mid-transition.
      try { await image.decode(); } catch {}
      preparing = false;
      if (request !== version) return;
      syncRadius();
      viewer.dataset.state = 'opening';
      viewer.showModal();
      getComputedStyle(image).opacity;
      getComputedStyle(viewer, '::backdrop').opacity;
      openingFrame = requestAnimationFrame(() => {
        openingFrame = 0;
        if (viewer.open && viewer.dataset.state === 'opening') viewer.dataset.state = 'open';
      });
    });
  });
  async function closeViewer() {
    if (!viewer.open || viewer.dataset.state === 'closing') return;
    cancelAnimationFrame(openingFrame);
    openingFrame = 0;
    const request = ++version;
    viewer.dataset.state = 'closing';
    getComputedStyle(image).opacity;
    // Keep the native dialog mounted until the exit has actually finished.
    await Promise.allSettled(image.getAnimations().map(animation => animation.finished));
    if (request === version && viewer.open) viewer.close();
  }
  viewer.querySelector('[data-screenshot-close]').addEventListener('click', closeViewer);
  viewer.addEventListener('cancel', event => {
    event.preventDefault();
    void closeViewer();
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer || event.target === stage) void closeViewer();
  });
  viewer.addEventListener('close', () => {
    ++version;
    cancelAnimationFrame(openingFrame);
    delete viewer.dataset.state;
    image.removeAttribute('src');
    image.style.removeProperty('--screenshot-radius');
    trigger?.focus({preventScroll: true});
  });
  window.addEventListener('resize', () => { if (viewer.open) syncRadius(); });
})();
