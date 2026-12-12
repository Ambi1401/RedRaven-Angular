/** Bootstrap 3 collapse (mobile menu and accordion). */
const DURATION_MS = 350;

export function toggleCollapse(toggle: HTMLElement, target: HTMLElement): void {
  if (target.classList.contains('collapsing')) return;
  const opening = !target.classList.contains('in');
  const group = toggle.getAttribute('data-parent');

  if (opening && group) {
    document
      .querySelectorAll<HTMLElement>(`${group} .panel-collapse.in`)
      .forEach((panel) => {
        setOpen(panel, false);
        mark(document.querySelector<HTMLElement>(`${group} [href="#${panel.id}"]`), false);
      });
  }
  setOpen(target, opening);
  mark(toggle, opening);
}

function mark(toggle: HTMLElement | null, open: boolean): void {
  toggle?.classList.toggle('collapsed', !open);
  toggle?.setAttribute('aria-expanded', String(open));
}

function setOpen(el: HTMLElement, open: boolean): void {
  if (!open) el.style.height = `${el.getBoundingClientRect().height}px`;
  void el.offsetHeight;
  el.classList.remove('collapse', 'in');
  el.classList.add('collapsing');
  if (!open) void el.offsetHeight;
  el.style.height = open ? `${el.scrollHeight}px` : '0px';

  setTimeout(() => {
    el.classList.remove('collapsing');
    el.classList.add('collapse');
    el.classList.toggle('in', open);
    el.style.height = '';
  }, DURATION_MS);
}
