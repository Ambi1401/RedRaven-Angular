/** Counts `[data-to]` numbers up from 50 once they scroll into view (jquery-countTo). */
export function watchCounters(host: HTMLElement): () => void {
  const timers: ReturnType<typeof setInterval>[] = [];
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      entry.target.querySelectorAll<HTMLElement>('[data-to]').forEach((el) => {
        const from = 50;
        const to = Number(el.dataset['to']);
        const steps = 3000 / 50;
        let step = 0;
        const timer = setInterval(() => {
          step++;
          el.textContent = (from + ((to - from) * step) / steps).toFixed(0);
          if (step >= steps) clearInterval(timer);
        }, 50);
        timers.push(timer);
      });
    }
  });
  host.querySelectorAll('.number-counters').forEach((el) => observer.observe(el));

  return () => {
    observer.disconnect();
    timers.forEach(clearInterval);
  };
}
