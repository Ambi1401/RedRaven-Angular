/** Scroll-in animations for `.wow` elements (WOW.js with offset 120, off on mobile). */
const OFFSET = 120;

export function watchReveals(host: HTMLElement, isMobile: boolean): () => void {
  if (isMobile) return () => {};
  let pending = Array.from(host.querySelectorAll<HTMLElement>('.wow'));
  pending.forEach((el) => {
    el.style.visibility = 'hidden';
    el.style.animationName = 'none';
  });

  const check = () => {
    const bottom = window.scrollY + window.innerHeight - OFFSET;
    pending = pending.filter((el) => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      if (top > bottom || top + el.clientHeight < window.scrollY) return true;
      el.style.visibility = 'visible';
      el.style.animationDuration = el.getAttribute('data-wow-duration') ?? '';
      el.style.animationDelay = el.getAttribute('data-wow-delay') ?? '';
      el.style.animationName = '';
      el.classList.add('animated');
      return false;
    });
  };

  // `.animated` already in the markup must not play before the element is revealed
  pending.forEach((el) => el.classList.remove('animated'));
  window.addEventListener('scroll', check, { passive: true });
  window.addEventListener('resize', check);
  check();

  return () => {
    window.removeEventListener('scroll', check);
    window.removeEventListener('resize', check);
  };
}
