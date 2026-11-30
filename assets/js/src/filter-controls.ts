import { typeLabel, unique } from './filter-logic.js';
import { PHASES, EMPTY_STATE, type FilterState, type SortKey, type Tool } from './types.js';

function byId<T extends HTMLElement>(id: string): T | null {
  return document.getElementById(id) as T | null;
}

function fillSelect(select: HTMLSelectElement | null, values: string[], label: (v: string) => string = (v) => v): void {
  if (!select) return;
  // Keep the first "All …" option and rebuild the rest
  while (select.options.length > 1) select.remove(1);
  for (const value of values) select.add(new Option(label(value), value));
}

/** Resolves a (possibly differently-cased) URL value to a real option value, or '' when unknown. */
function canonical(value: string, options: string[]): string {
  const lower = value.toLowerCase();
  return options.find((option) => option.toLowerCase() === lower || typeLabel(option).toLowerCase() === lower) ?? '';
}

export function populateOptions(tools: Tool[]): { families: string[]; types: string[]; maturities: string[] } {
  const families = unique(tools.map((t) => t.Familly));
  const types = unique(tools.map((t) => t.Type));
  const order = ['High', 'Medium', 'Low'];
  const maturities = unique(tools.map((t) => t.Maturity)).sort((a, b) => order.indexOf(a) - order.indexOf(b));

  fillSelect(byId('category-filter'), families);
  fillSelect(byId('type-filter'), types, typeLabel);
  fillSelect(byId('maturity-filter'), maturities);
  fillSelect(
    byId('lifecycle-filter'),
    PHASES.map((p) => p.id),
    (id) => PHASES.find((p) => p.id === id)?.label ?? id,
  );
  return { families, types, maturities };
}

/** Drops URL values that do not exist in the data so a stale link never produces an empty page. */
export function sanitiseState(
  state: FilterState,
  options: { families: string[]; types: string[]; maturities: string[] },
): FilterState {
  return {
    ...state,
    family: canonical(state.family, options.families),
    type: canonical(state.type, options.types),
    maturity: canonical(state.maturity, options.maturities),
    phase: PHASES.some((p) => p.id === state.phase) ? state.phase : '',
  };
}

export function applyStateToControls(state: FilterState): void {
  const set = (id: string, value: string) => {
    const input = byId<HTMLInputElement | HTMLSelectElement>(id);
    if (input) input.value = value;
  };
  const check = (id: string, value: boolean) => {
    const input = byId<HTMLInputElement>(id);
    if (input) input.checked = value;
  };
  set('tool-search', state.query);
  set('category-filter', state.family);
  set('type-filter', state.type);
  set('maturity-filter', state.maturity);
  set('lifecycle-filter', state.phase);
  set('sort-select', state.sort);
  check('is-microsoft-filter', state.microsoft);
  check('is-local-filter', state.local);
  check('api-filter', state.api);
  check('quality-gate-filter', state.gate);
}

export function readControls(): FilterState {
  const value = (id: string) => byId<HTMLInputElement | HTMLSelectElement>(id)?.value ?? '';
  const checked = (id: string) => byId<HTMLInputElement>(id)?.checked ?? false;
  return {
    query: value('tool-search').trim(),
    family: value('category-filter'),
    type: value('type-filter'),
    maturity: value('maturity-filter'),
    phase: value('lifecycle-filter'),
    microsoft: checked('is-microsoft-filter'),
    local: checked('is-local-filter'),
    api: checked('api-filter'),
    gate: checked('quality-gate-filter'),
    sort: (value('sort-select') || EMPTY_STATE.sort) as SortKey,
  };
}

export function bindControls(onChange: (state: FilterState) => void): void {
  const form = byId<HTMLFormElement>('filters');
  const emit = () => onChange(readControls());

  form?.addEventListener('submit', (event) => event.preventDefault());
  form?.addEventListener('change', emit);
  byId('tool-search')?.addEventListener('input', emit);
  byId('sort-select')?.addEventListener('change', emit);

  byId('clear-filters')?.addEventListener('click', () => {
    applyStateToControls({ ...EMPTY_STATE, sort: readControls().sort });
    emit();
  });
}
