/** Bootstrap 3 carousel: auto play, pause on hover, arrows and dots. */
const SLIDE_MS = 600;

export class Carousel {
  private timer?: ReturnType<typeof setInterval>;
  private sliding = false;
  private readonly interval: number;
  private readonly pause = () => this.stop();
  private readonly resume = () => this.start();

  constructor(private readonly root: HTMLElement) {
    this.interval = Number(root.getAttribute('data-interval') ?? 5000);
    root.addEventListener('mouseenter', this.pause);
    root.addEventListener('mouseleave', this.resume);
    if (root.getAttribute('data-ride') === 'carousel') this.start();
  }

  private get items(): HTMLElement[] {
    return Array.from(this.root.querySelectorAll<HTMLElement>('.carousel-inner > .item'));
  }

  private get index(): number {
    return this.items.findIndex((item) => item.classList.contains('active'));
  }

  start(): void {
    this.stop();
    if (this.interval > 0) this.timer = setInterval(() => this.move(1), this.interval);
  }

  stop(): void {
    clearInterval(this.timer);
  }

  destroy(): void {
    this.stop();
    this.root.removeEventListener('mouseenter', this.pause);
    this.root.removeEventListener('mouseleave', this.resume);
  }

  move(step: 1 | -1): void {
    const count = this.items.length;
    this.show((this.index + step + count) % count, step);
  }

  show(target: number, step?: 1 | -1): void {
    const items = this.items;
    const current = this.index;
    const next = items[target];
    const active = items[current];
    if (this.sliding || !next || !active || next === active) return;

    const forward = step ? step === 1 : target > current;
    const position = forward ? 'next' : 'prev';
    const direction = forward ? 'left' : 'right';

    this.root
      .querySelectorAll('.carousel-indicators li')
      .forEach((dot, i) => dot.classList.toggle('active', i === target));

    // a carousel inside a closed popup has no size, so switch without animating
    if (!this.root.offsetWidth) {
      active.classList.remove('active');
      next.classList.add('active');
      return;
    }

    this.sliding = true;
    next.classList.add(position);
    void next.offsetWidth;
    active.classList.add(direction);
    next.classList.add(direction);
    setTimeout(() => {
      next.classList.remove(position, direction);
      next.classList.add('active');
      active.classList.remove('active', direction);
      this.sliding = false;
    }, SLIDE_MS);
  }
}
