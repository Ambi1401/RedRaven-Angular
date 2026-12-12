import { DOCUMENT, DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Carousel } from './carousel';
import { toggleCollapse } from './collapse';
import { watchCounters } from './counters';
import { closeModal, openModal, removeModalLeftovers } from './modal';
import { watchReveals } from './reveal';
import { scrollToSection, scrollToY, watchScroll } from './scrolling';

declare const wheelzoom: (elements: NodeListOf<Element>) => void;

/**
 * Brings a page to life: everything the old jQuery plugins did is wired up here,
 * so the page templates can keep their original markup.
 */
@Directive({ selector: '[appPageBehaviors]' })
export class PageBehaviorsDirective {
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  private readonly document = inject(DOCUMENT);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  private readonly carousels = new Map<Element, Carousel>();
  private readonly cleanups: (() => void)[] = [];
  private readonly isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|Windows Phone/i.test(
    navigator.userAgent,
  );

  constructor() {
    this.document.body.id = this.route.snapshot.data['bodyId'] ?? '';
    afterNextRender(() => this.start());
    inject(DestroyRef).onDestroy(() => {
      this.cleanups.forEach((cleanup) => cleanup());
      this.carousels.forEach((carousel) => carousel.destroy());
      removeModalLeftovers();
    });
  }

  private start(): void {
    this.hidePreloader();
    this.sizeSliders();
    this.host
      .querySelectorAll<HTMLElement>('.carousel[data-ride="carousel"]')
      .forEach((el) => this.carousel(el));
    wheelzoom(this.host.querySelectorAll('.zoom'));
    this.cleanups.push(watchScroll(this.host), watchCounters(this.host));
    // the animations were only enabled on the home page
    if (this.document.body.id === 'home') {
      this.cleanups.push(watchReveals(this.host, this.isMobile));
    }
    this.listen(this.document, 'click', (event) => this.onClick(event as MouseEvent));
    this.listen(this.document, 'keydown', (event) => {
      if ((event as KeyboardEvent).key === 'Escape') {
        this.host.querySelectorAll<HTMLElement>('.modal.in').forEach(closeModal);
      }
    });

    const fragment = this.route.snapshot.fragment;
    if (fragment) setTimeout(() => scrollToSection(this.host, fragment), 100);
  }

  private listen(target: EventTarget, type: string, handler: (event: Event) => void): void {
    target.addEventListener(type, handler);
    this.cleanups.push(() => target.removeEventListener(type, handler));
  }

  private carousel(element: HTMLElement): Carousel {
    let carousel = this.carousels.get(element);
    if (!carousel) {
      carousel = new Carousel(element);
      this.carousels.set(element, carousel);
    }
    return carousel;
  }

  private hidePreloader(): void {
    const preloader = this.host.querySelector<HTMLElement>('#preloader');
    if (!preloader) return;
    let done = false;
    const fade = () => {
      if (done) return;
      done = true;
      preloader.animate([{ opacity: 1 }, { opacity: 0 }], 600).onfinish = () => {
        preloader.style.display = 'none';
      };
    };
    const images = Array.from(this.host.querySelectorAll('img'));
    Promise.all(
      images.map((img) => (img.complete ? null : new Promise((r) => (img.onload = img.onerror = r)))),
    ).then(fade);
    const fallback = setTimeout(fade, 5000);
    this.cleanups.push(() => clearTimeout(fallback));
  }

  private sizeSliders(): void {
    const height = window.innerHeight * (this.isMobile ? 0.5 : 0.8);
    this.host
      .querySelectorAll<HTMLElement>('#slider, .carousel.slide, .carousel-inner, .carousel-inner .item')
      .forEach((el) => (el.style.height = `${height}px`));
  }

  private onClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    if (target.classList.contains('modal')) return closeModal(target);

    // close any open dropdown, then toggle the one that was clicked
    const dropdown = target.closest('[data-toggle="dropdown"]')?.parentElement;
    this.host.querySelectorAll('.open').forEach((el) => el !== dropdown && el.classList.remove('open'));
    if (dropdown) {
      dropdown.classList.toggle('open');
      return;
    }

    const trigger = target.closest<HTMLElement>(
      '[data-toggle="collapse"], [data-toggle="modal"], [data-dismiss="modal"], [data-slide], [data-slide-to], #back-top, a[href]',
    );
    if (!trigger || !this.host.contains(trigger)) return;

    const href = trigger.getAttribute('href');
    const selector = trigger.getAttribute('data-target') ?? href;
    const find = () =>
      selector && /^[#.]\S+/.test(selector) ? this.document.querySelector<HTMLElement>(selector) : null;

    if (trigger.id === 'back-top') {
      scrollToY(0, 1500);
    } else if (trigger.dataset['toggle'] === 'collapse') {
      event.preventDefault();
      const panel = find();
      if (panel) toggleCollapse(trigger, panel);
    } else if (trigger.dataset['toggle'] === 'modal') {
      const modal = find();
      if (modal) openModal(modal);
    } else if (trigger.dataset['dismiss'] === 'modal') {
      const modal = trigger.closest<HTMLElement>('.modal');
      if (modal) closeModal(modal);
    } else if (trigger.hasAttribute('data-slide') || trigger.hasAttribute('data-slide-to')) {
      event.preventDefault();
      const element = find();
      if (!element) return;
      const slide = trigger.getAttribute('data-slide');
      if (slide) this.carousel(element).move(slide === 'prev' ? -1 : 1);
      else this.carousel(element).show(Number(trigger.getAttribute('data-slide-to')));
    } else if (href !== null && (href === '' || href.startsWith('#'))) {
      // with <base href="/"> these would otherwise leave the current page
      event.preventDefault();
      const id = href.slice(1);
      if (id && scrollToSection(this.host, id)) {
        history.replaceState(history.state, '', `${this.router.url.split('#')[0]}#${id}`);
      }
    }
  }
}
