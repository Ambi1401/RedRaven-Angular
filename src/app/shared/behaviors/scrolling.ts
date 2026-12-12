/** Smooth scrolling and scroll-driven effects (singlePageNav, parallax, back-to-top). */
const easeInOutExpo = (t: number) =>
  t === 0 || t === 1 ? t : t < 0.5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2;

export function scrollToY(target: number, duration: number): void {
  const from = window.scrollY;
  let start: number | undefined;
  const frame = (now: number) => {
    start ??= now;
    const t = Math.min(1, (now - start) / duration);
    window.scrollTo({ top: from + (target - from) * easeInOutExpo(t), behavior: 'instant' });
    if (t < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

function navHeight(host: HTMLElement): number {
  return host.querySelector<HTMLElement>('#nav')?.offsetHeight ?? 0;
}

/** Scrolls to a section; returns false when there is no such section. */
export function scrollToSection(host: HTMLElement, id: string): boolean {
  if (id === document.body.id) {
    scrollToY(0, 1200);
    return true;
  }
  const section = document.getElementById(id);
  if (!section) return false;
  scrollToY(section.getBoundingClientRect().top + window.scrollY - navHeight(host), 1200);
  return true;
}

export function watchScroll(host: HTMLElement): () => void {
  const bar = host.querySelector<HTMLElement>('#navigation');
  const backTop = host.querySelector<HTMLElement>('#back-top');
  const facts = host.querySelector<HTMLElement>('#facts');
  const links = Array.from(host.querySelectorAll<HTMLAnchorElement>('#nav a[href^="#"]'));
  let shown = false;
  let scrolled = false;

  const update = () => {
    const y = window.scrollY;

    // the stylesheet colour applies until the first scroll
    scrolled ||= y > 0;
    if (bar && scrolled) bar.style.backgroundColor = y > 400 ? '#c51414' : 'rgba(16, 22, 54, 0.6)';

    if (backTop && y > 400 !== shown) {
      shown = y > 400;
      if (shown) backTop.style.display = 'block';
      const fade = backTop.animate([{ opacity: shown ? 0 : 1 }, { opacity: shown ? 1 : 0 }], 200);
      fade.onfinish = () => {
        if (!shown) backTop.style.display = 'none';
      };
    }

    if (facts) {
      const top = facts.getBoundingClientRect().top + y;
      if (top < y + window.innerHeight && top + facts.offsetHeight > y) {
        facts.style.backgroundPosition = `50% ${Math.round((top - y) * 0.3)}px`;
      }
    }

    // highlight the menu item of the section in view (home page)
    if (links.length) {
      let current = links[0];
      for (const link of links) {
        const id = link.getAttribute('href')!.slice(1);
        const section = id === document.body.id ? null : document.getElementById(id);
        if (section && section.getBoundingClientRect().top - navHeight(host) <= 1) current = link;
      }
      links.forEach((link) => link.classList.toggle('current', link === current));
    }
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
  return () => window.removeEventListener('scroll', update);
}
