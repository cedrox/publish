/** Step-through animation for the "before / with Aspire" pipeline diagram. */

type Mode = 'before' | 'aspire';

const STEP_MS = 3800;

function initAspirePipeline(figure: HTMLElement): void {
  const controls = figure.querySelector<HTMLElement>('.ap-controls');
  const playButton = figure.querySelector<HTMLButtonElement>('[data-action="play"]');
  const counter = figure.querySelector<HTMLElement>('.ap-counter');
  if (!controls || !playButton || !counter) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const modeButtons = Array.from(figure.querySelectorAll<HTMLButtonElement>('[data-set-mode]'));
  const callouts = Array.from(figure.querySelectorAll<SVGGElement>('.ap-callout'));
  const columns = Array.from(figure.querySelectorAll<SVGGElement>('.ap-stage, .ap-gate'));
  const storyItems = Array.from(figure.querySelectorAll<HTMLLIElement>('.ap-steps li'));

  const maxStep = (m: Mode) => callouts.filter((c) => c.dataset.show === m).length;

  let mode: Mode = 'before';
  let step = 0;
  let timer: number | undefined;

  const render = () => {
    figure.dataset.mode = mode;
    figure.dataset.step = String(step);
    modeButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setMode === mode)));

    let focusCol: string | undefined;
    for (const callout of callouts) {
      const n = Number(callout.dataset.step);
      const on = callout.dataset.show === mode && n <= step;
      callout.classList.toggle('is-on', on);
      if (callout.dataset.show === mode && n === step) focusCol = callout.dataset.col;
    }
    columns.forEach((c) => c.classList.toggle('is-focus', focusCol !== undefined && c.dataset.col === focusCol));

    for (const item of storyItems) {
      const list = item.parentElement as HTMLElement;
      item.hidden = list.dataset.list !== mode || Number(item.dataset.step) !== step;
    }

    const total = maxStep(mode);
    counter.textContent = step === 0 ? `Overview · ${total} steps` : `Step ${step} of ${total}`;
  };

  const stop = () => {
    window.clearInterval(timer);
    timer = undefined;
    playButton.textContent = '▶ Play';
    playButton.setAttribute('aria-pressed', 'false');
  };

  const advance = (): boolean => {
    if (step < maxStep(mode)) {
      step += 1;
    } else if (mode === 'before') {
      mode = 'aspire';
      step = 0;
    } else {
      return false;
    }
    render();
    return true;
  };

  const back = () => {
    if (step > 0) {
      step -= 1;
    } else if (mode === 'aspire') {
      mode = 'before';
      step = maxStep('before');
    }
    render();
  };

  const play = () => {
    if (mode === 'aspire' && step === maxStep('aspire')) {
      mode = 'before';
      step = 0;
      render();
    }
    playButton.textContent = '❚❚ Pause';
    playButton.setAttribute('aria-pressed', 'true');
    timer = window.setInterval(() => {
      if (!advance()) stop();
    }, STEP_MS);
  };

  playButton.addEventListener('click', () => (timer === undefined ? play() : stop()));
  figure.querySelector('[data-action="next"]')?.addEventListener('click', () => {
    stop();
    advance();
  });
  figure.querySelector('[data-action="prev"]')?.addEventListener('click', () => {
    stop();
    back();
  });
  modeButtons.forEach((button) =>
    button.addEventListener('click', () => {
      stop();
      mode = button.dataset.setMode as Mode;
      step = reducedMotion ? maxStep(mode) : 0;
      render();
    }),
  );

  controls.hidden = false;
  figure.classList.add('is-ready');
  render();

  if (reducedMotion || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        observer.disconnect();
        if (timer === undefined && mode === 'before' && step === 0) play();
      }
    },
    { threshold: 0.5 },
  );
  observer.observe(figure);
}

document.querySelectorAll<HTMLElement>('.ap-fig').forEach(initAspirePipeline);
