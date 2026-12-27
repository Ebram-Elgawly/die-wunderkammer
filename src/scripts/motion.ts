/*
 * Creative Experience motion runtime.
 * Intersection Observer reveals, subtle parallax, custom cursor and
 * magnetic micro-interactions. No library, no scroll-jacking, and
 * everything degrades to a fully visible static page.
 */
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const page = document.body.dataset.page ?? '';
const legal = page === 'impressum' || page === 'datenschutz';

root.classList.add('motion-ready');

if (!reduced.matches && !legal) {
  /* ---------- Tag reveal targets (below the hero) ---------- */
  const targets = new Set<HTMLElement>();
  document
    .querySelectorAll<HTMLElement>(
      'main section:not(.hero) :is(h2, h3, .eyebrow, .lead, article, li, .actions, .links)',
    )
    .forEach((el) => {
      if (!el.closest('article') || el.tagName === 'ARTICLE') targets.add(el);
    });
  document
    .querySelectorAll<HTMLElement>('main section:not(.hero) figure.frame')
    .forEach((el) => {
      el.dataset.reveal = 'image';
      targets.add(el);
    });
  targets.forEach((el) => {
    if (!el.dataset.reveal) el.dataset.reveal = 'text';
    const siblings = el.parentElement
      ? Array.from(el.parentElement.children).filter(
          (c) => c instanceof HTMLElement && targets.has(c),
        )
      : [];
    const index = siblings.indexOf(el);
    if (index > 0) el.style.setProperty('--reveal-delay', `${Math.min(index, 5) * 80}ms`);
  });

  const revealAll = () => targets.forEach((el) => el.classList.add('is-visible'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    targets.forEach((el) => io.observe(el));
    /* Safety net: never leave content hidden. */
    setTimeout(revealAll, 4000);
  } else {
    revealAll();
  }

  /* ---------- Scroll progress, header state, parallax ---------- */
  const progress = document.querySelector<HTMLElement>('.wk-progress');
  const parallaxEls = Array.from(
    document.querySelectorAll<HTMLElement>('[data-parallax]'),
  );
  let ticking = false;
  const updateScroll = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    document.body.classList.toggle('is-scrolled', scrollY > 24);
    for (const el of parallaxEls) {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > innerHeight) continue;
      const factor = Number(el.dataset.parallax || 0);
      const offset = (rect.top + rect.height / 2 - innerHeight / 2) * factor;
      el.style.setProperty('--parallax', `${offset.toFixed(1)}px`);
    }
  };
  addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    },
    { passive: true },
  );
  updateScroll();

  if (finePointer.matches) {
    /* ---------- Custom cursor (native cursor remains visible) ---------- */
    const cursor = document.querySelector<HTMLElement>('.wk-cursor');
    if (cursor) {
      let x = -100, y = -100, cx = -100, cy = -100, raf = 0;
      const loop = () => {
        cx += (x - cx) * 0.2;
        cy += (y - cy) * 0.2;
        cursor.style.left = `${cx}px`;
        cursor.style.top = `${cy}px`;
        if (Math.abs(x - cx) > 0.1 || Math.abs(y - cy) > 0.1) {
          raf = requestAnimationFrame(loop);
        } else {
          raf = 0;
        }
      };
      addEventListener(
        'pointermove',
        (e) => {
          x = e.clientX;
          y = e.clientY;
          cursor.classList.add('is-active');
          if (!raf) raf = requestAnimationFrame(loop);
          const t = e.target instanceof Element ? e.target : null;
          const discover = t?.closest(
            'a:has(figure.frame), article:has(a) figure.frame, figure.frame[data-discover]',
          );
          const link = t?.closest('a, button');
          cursor.classList.toggle('is-discover', Boolean(discover));
          cursor.classList.toggle('is-link', Boolean(link) && !discover);
        },
        { passive: true },
      );
      addEventListener('pointerdown', () => cursor.classList.add('is-down'));
      addEventListener('pointerup', () => cursor.classList.remove('is-down'));
      document.documentElement.addEventListener('pointerleave', () =>
        cursor.classList.remove('is-active'),
      );
    }

    /* ---------- Magnetic buttons (max 5px, click-safe) ---------- */
    document
      .querySelectorAll<HTMLElement>('.button, .header .contact')
      .forEach((el) => {
        el.addEventListener('pointermove', (e) => {
          const r = el.getBoundingClientRect();
          const dx = ((e.clientX - r.left) / r.width - 0.5) * 10;
          const dy = ((e.clientY - r.top) / r.height - 0.5) * 6 - 2;
          el.style.setProperty('--mx', `${dx.toFixed(1)}px`);
          el.style.setProperty('--my', `${dy.toFixed(1)}px`);
        });
        el.addEventListener('pointerleave', () => {
          el.style.removeProperty('--mx');
          el.style.removeProperty('--my');
        });
      });

    /* ---------- Cursor-aware image drift ---------- */
    document.querySelectorAll<HTMLElement>('figure.frame').forEach((frame) => {
      frame.addEventListener('pointermove', (e) => {
        const r = frame.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / r.width - 0.5) * -12;
        const dy = ((e.clientY - r.top) / r.height - 0.5) * -8;
        frame.style.setProperty('--tilt-x', `${dx.toFixed(1)}px`);
        frame.style.setProperty('--tilt-y', `${dy.toFixed(1)}px`);
      });
      frame.addEventListener('pointerleave', () => {
        frame.style.removeProperty('--tilt-x');
        frame.style.removeProperty('--tilt-y');
      });
    });
  }
} else {
  /* Reduced motion or legal page: show everything immediately. */
  document
    .querySelectorAll<HTMLElement>('[data-reveal]')
    .forEach((el) => el.classList.add('is-visible'));
}
