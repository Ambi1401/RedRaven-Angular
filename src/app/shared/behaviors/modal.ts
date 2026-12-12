/** Bootstrap 3 modal behaviour: same classes and timings, no jQuery. */
const FADE_MS = 300;

export function openModal(modal: HTMLElement): void {
  const body = document.body;
  const scrollbar = window.innerWidth - document.documentElement.clientWidth;

  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop fade';
  body.appendChild(backdrop);
  body.classList.add('modal-open');
  if (scrollbar) body.style.paddingRight = `${scrollbar}px`;

  modal.style.display = 'block';
  modal.scrollTop = 0;
  void modal.offsetWidth; // start the transition
  modal.classList.add('in');
  backdrop.classList.add('in');
  modal.setAttribute('aria-hidden', 'false');
}

export function closeModal(modal: HTMLElement): void {
  if (!modal.classList.contains('in')) return;
  modal.classList.remove('in');
  modal.setAttribute('aria-hidden', 'true');
  document.querySelector('.modal-backdrop')?.classList.remove('in');
  setTimeout(() => {
    modal.style.display = 'none';
    removeModalLeftovers();
  }, FADE_MS);
}

export function removeModalLeftovers(): void {
  document.querySelectorAll('.modal-backdrop').forEach((b) => b.remove());
  document.body.classList.remove('modal-open');
  document.body.style.paddingRight = '';
}
