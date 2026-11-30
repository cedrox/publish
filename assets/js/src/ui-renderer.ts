import { typeLabel } from './filter-logic.js';
import { PHASES, SCORE_KEYS, type Tool } from './types.js';

type Attrs = Record<string, string>;

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
  attrs?: Attrs,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  if (attrs) for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
  return node;
}

/** Only http(s) links are rendered, so data can never inject a javascript: URL. */
function safeUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch {
    return null;
  }
}

function hueFor(name: string): number {
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) % 360;
  return hash;
}

const METRICS: { key: keyof typeof SCORE_KEYS; label: string; hint: string }[] = [
  { key: 'importance', label: 'Importance', hint: '1 = specific, 5 = important' },
  { key: 'output', label: 'Output', hint: '1 = very light output, 5 = rich output' },
  { key: 'complexity', label: 'Complexity', hint: '1 = easy to implement, 5 = complex' },
  { key: 'ai', label: 'AI use', hint: '1 = not at all, 5 = built on AI' },
];

function renderScores(tool: Tool): HTMLElement {
  const list = el('dl', 'score-bars');
  for (const metric of METRICS) {
    const value = tool[SCORE_KEYS[metric.key]];
    const row = el('div', value == null ? 'score-row score-na' : 'score-row');
    row.title = metric.hint;
    row.append(el('dt', undefined, metric.label));
    const track = el('span', 'score-track', undefined, {
      role: 'img',
      'aria-label': value == null ? `${metric.label}: not rated` : `${metric.label}: ${value} out of 5 (${metric.hint})`,
    });
    const fill = el('span', 'score-fill');
    fill.style.setProperty('--v', String(value ?? 0));
    track.append(fill);
    const cell = el('dd');
    cell.append(track);
    row.append(cell);
    list.append(row);
  }
  return list;
}

function renderLifecycle(tool: Tool): HTMLElement {
  const list = el('ul', 'lifecycle', undefined, { 'aria-label': 'Lifecycle phases covered' });
  for (const phase of PHASES) {
    const on = tool[phase.field] === true;
    const item = el('li', on ? 'on' : '', phase.label);
    if (!on) item.setAttribute('aria-hidden', 'true');
    else item.title = `Covers ${phase.label.toLowerCase()}`;
    list.append(item);
  }
  return list;
}

function renderFlags(tool: Tool): HTMLElement | null {
  const flags: string[] = [];
  if (tool['Is Microsoft']) flags.push('Microsoft');
  if (tool['Is Local']) flags.push('Runs locally');
  if (tool.API) flags.push('API');
  if (tool['Available as quality gate']) flags.push('Quality gate');
  if (flags.length === 0) return null;
  const list = el('ul', 'flags');
  for (const flag of flags) list.append(el('li', undefined, flag));
  return list;
}

export function renderToolCard(tool: Tool): HTMLElement {
  const card = el('article', 'tool-card');

  const head = el('div', 'tool-head');
  const mono = el('span', 'mono', tool.Tools.trim().charAt(0).toUpperCase(), { 'aria-hidden': 'true' });
  mono.style.setProperty('--h', String(hueFor(tool.Tools)));
  const titles = el('div');
  titles.append(el('h3', 'tool-name', tool.Tools));
  titles.append(el('p', 'tool-meta', [typeLabel(tool.Type), tool.Familly].filter(Boolean).join(' · ')));
  head.append(mono, titles);
  if (tool.Maturity) {
    head.append(el('span', `maturity maturity-${tool.Maturity.toLowerCase()}`, `${tool.Maturity} maturity`));
  }
  card.append(head);

  if (tool.Description) card.append(el('p', 'tool-description', tool.Description));
  card.append(renderScores(tool));
  card.append(renderLifecycle(tool));
  const flags = renderFlags(tool);
  if (flags) card.append(flags);

  const foot = el('div', 'tool-foot');
  const owner = [tool.Owner, tool['Type of deployment needed']].filter(Boolean).join(' · ');
  foot.append(el('span', undefined, owner));
  const link = safeUrl(tool['Product Link']);
  if (link) {
    const anchor = el('a', undefined, 'Website ↗', {
      href: link,
      target: '_blank',
      rel: 'noopener noreferrer',
      'aria-label': `${tool.Tools} website (opens in a new tab)`,
    });
    foot.append(anchor);
  }
  card.append(foot);
  return card;
}

export function renderTools(container: HTMLElement, tools: Tool[]): void {
  container.replaceChildren();
  if (tools.length === 0) {
    container.append(el('p', 'no-results', 'No tools match these filters. Try removing one or clear all filters.'));
    return;
  }
  const fragment = document.createDocumentFragment();
  for (const tool of tools) fragment.append(renderToolCard(tool));
  container.append(fragment);
}

export function updateCount(target: HTMLElement | null, shown: number, total: number): void {
  if (!target) return;
  target.textContent = shown === total ? `${total} tools` : `${shown} of ${total} tools`;
}
