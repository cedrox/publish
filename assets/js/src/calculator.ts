/**
 * QA Strategy Calculator.
 * Score = maturity × 2 + risk × 3 + team × 1 + scale × 2, each answer scored 1–5 (range 8–40).
 */

type Dimension = 'maturity' | 'risk' | 'team' | 'scale';

const WEIGHTS: Record<Dimension, number> = { maturity: 2, risk: 3, team: 1, scale: 2 };
const KEYS: Record<Dimension, string> = { maturity: 'm', risk: 'r', team: 't', scale: 's' };
const MIN_SCORE = 8;
const MAX_SCORE = 40;

interface Level {
  id: 'minimal' | 'standard' | 'comprehensive' | 'enterprise';
  name: string;
  max: number;
  investment: string;
  automation: string;
  split: { unit: number; integration: number; e2e: number; manual: number };
  practices: string[];
}

const LEVELS: Level[] = [
  {
    id: 'minimal',
    name: 'Minimal',
    max: 15,
    investment: 'Low',
    automation: '20–40%',
    split: { unit: 60, integration: 25, e2e: 10, manual: 5 },
    practices: [
      'Manual testing plus basic unit tests',
      'Simple frameworks (xUnit, NUnit, Jest) and basic CI',
      'Developer-led, or one QA person',
    ],
  },
  {
    id: 'standard',
    name: 'Standard',
    max: 25,
    investment: 'Medium',
    automation: '50–70%',
    split: { unit: 70, integration: 20, e2e: 8, manual: 2 },
    practices: [
      'Unit and integration tests plus the key end-to-end flows',
      'Automation frameworks, containerised dependencies, CI/CD with PR gates',
      'A dedicated QA or automation engineer',
    ],
  },
  {
    id: 'comprehensive',
    name: 'Comprehensive',
    max: 35,
    investment: 'High',
    automation: '70–85%',
    split: { unit: 75, integration: 18, e2e: 5, manual: 2 },
    practices: [
      'The full pyramid plus performance and security testing',
      'Advanced tooling, performance monitoring, security scanners in the pipeline',
      'A QA team with specialised roles',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    max: 40,
    investment: 'Maximum',
    automation: '85–95%',
    split: { unit: 80, integration: 15, e2e: 4, manual: 1 },
    practices: [
      'Complete coverage, chaos engineering and compliance checks',
      'Enterprise test platforms, custom frameworks and full observability',
      'A dedicated quality organisation',
    ],
  },
];

function selected(dimension: Dimension): number {
  const input = document.querySelector<HTMLInputElement>(`input[name="${dimension}"]:checked`);
  return input ? Number(input.value) : 3;
}

function levelFor(score: number): Level {
  return LEVELS.find((level) => score <= level.max) ?? LEVELS[LEVELS.length - 1];
}

function text(id: string, value: string): void {
  const node = document.getElementById(id);
  if (node) node.textContent = value;
}

function render(): void {
  const answers = {
    maturity: selected('maturity'),
    risk: selected('risk'),
    team: selected('team'),
    scale: selected('scale'),
  };
  const score = (Object.keys(WEIGHTS) as Dimension[]).reduce((sum, key) => sum + answers[key] * WEIGHTS[key], 0);
  const level = levelFor(score);

  text('calc-score', String(score));
  const name = document.getElementById('calc-level');
  if (name) {
    name.textContent = level.name;
    name.className = `result-level level-${level.id}`;
  }
  text('calc-invest', level.investment);
  text('calc-automation', level.automation);

  const meter = document.getElementById('calc-meter');
  if (meter) {
    meter.setAttribute('aria-valuenow', String(score));
    const fill = meter.firstElementChild as HTMLElement | null;
    if (fill) fill.style.width = `${((score - MIN_SCORE) / (MAX_SCORE - MIN_SCORE)) * 100}%`;
  }

  const parts: [string, number][] = [
    ['unit', level.split.unit],
    ['int', level.split.integration],
    ['e2e', level.split.e2e],
    ['man', level.split.manual],
  ];
  for (const [id, value] of parts) {
    const segment = document.getElementById(`split-${id}`);
    if (segment) {
      segment.style.flexBasis = `${value}%`;
      segment.textContent = value >= 6 ? `${value}%` : '';
    }
    text(`legend-${id}`, `${value}%`);
  }

  const list = document.getElementById('calc-practices');
  if (list) {
    list.replaceChildren(
      ...level.practices.map((practice) => {
        const item = document.createElement('li');
        item.textContent = practice;
        return item;
      }),
    );
  }

  const hash = (Object.keys(KEYS) as Dimension[]).map((key) => `${KEYS[key]}=${answers[key]}`).join('&');
  window.history.replaceState(null, '', `#${hash}`);
}

function restoreFromHash(): void {
  const params = new URLSearchParams(window.location.hash.replace(/^#/, ''));
  for (const dimension of Object.keys(KEYS) as Dimension[]) {
    const value = params.get(KEYS[dimension]);
    if (!value || !/^[1-5]$/.test(value)) continue;
    const input = document.querySelector<HTMLInputElement>(`input[name="${dimension}"][value="${value}"]`);
    if (input) input.checked = true;
  }
}

function initShare(): void {
  const button = document.getElementById('calc-share');
  const status = document.getElementById('calc-share-status');
  if (!button) return;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      if (status) status.textContent = 'Link copied';
    } catch {
      if (status) status.textContent = 'Copy the address bar to share this result';
    }
    window.setTimeout(() => {
      if (status) status.textContent = '';
    }, 2500);
  });
}

if (document.getElementById('calc-form')) {
  restoreFromHash();
  document.getElementById('calc-form')?.addEventListener('change', render);
  // replaceState does not fire hashchange, so this only reacts to pasted links and history navigation
  window.addEventListener('hashchange', () => {
    restoreFromHash();
    render();
  });
  initShare();
  render();
}
