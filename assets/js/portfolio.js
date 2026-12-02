(() => {
  const revealFragment = () => {
    let id;
    try { id = decodeURIComponent(window.location.hash.slice(1)); } catch (_) { return; }
    const target = id && document.getElementById(id);
    if (!target) return;
    let parent = target.parentElement;
    let opened = false;
    while (parent) {
      if (parent.tagName === 'DETAILS' && !parent.open) {
        parent.open = true;
        opened = true;
      }
      parent = parent.parentElement;
    }
    if (opened) requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
  };
  revealFragment();
  window.addEventListener('hashchange', revealFragment);
  document.querySelectorAll('[data-visual-gallery]').forEach((gallery, galleryIndex) => {
    const tabs = [...gallery.querySelectorAll('[data-gallery-tab]')];
    const panels = [...gallery.querySelectorAll('[data-gallery-panel]')];
    gallery.querySelector('.visual-gallery__tabs').setAttribute('role', 'tablist');
    const select = (index, focus = false) => {
      tabs.forEach((tab, i) => {
        tab.setAttribute('aria-selected', String(i === index));
        tab.tabIndex = i === index ? 0 : -1;
        panels[i].hidden = i !== index;
      });
      if (focus) tabs[index].focus();
    };
    tabs.forEach((tab, index) => {
      const id = `visual-${galleryIndex}-${index}`;
      tab.id = `${id}-tab`;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', `${id}-panel`);
      panels[index].id = `${id}-panel`;
      panels[index].setAttribute('role', 'tabpanel');
      panels[index].setAttribute('aria-labelledby', tab.id);
      tab.addEventListener('click', () => select(index));
      tab.addEventListener('keydown', event => {
        let next = index;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault();
        select(next, true);
      });
    });
    select(0);
  });
  document.querySelectorAll('[data-video-chapter]').forEach(button => {
    button.addEventListener('click', () => {
      const video = document.getElementById(button.dataset.videoTarget);
      if (!video) return;
      video.currentTime = Number(button.dataset.videoChapter);
      video.play().catch(() => {});
      video.focus({ preventScroll: true });
      video.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  });
})();
