import { EMPTY_STATE, type FilterState, type SortKey } from './types.js';

const SORTS: SortKey[] = ['name', 'importance', 'ai', 'complexity'];

function flag(params: URLSearchParams, key: string): boolean {
  const value = params.get(key);
  return value === '1' || value === 'true';
}

/** Parses filter state from a query string (so filtered views are shareable and deep-linkable). */
export function readState(search: string): FilterState {
  const params = new URLSearchParams(search);
  const sort = params.get('sort') as SortKey | null;
  return {
    query: params.get('q') ?? '',
    family: params.get('family') ?? params.get('familly') ?? '',
    type: params.get('type') ?? '',
    maturity: params.get('maturity') ?? '',
    phase: params.get('phase') ?? '',
    microsoft: flag(params, 'ms'),
    local: flag(params, 'local'),
    api: flag(params, 'api'),
    gate: flag(params, 'gate'),
    sort: sort && SORTS.includes(sort) ? sort : EMPTY_STATE.sort,
  };
}

/** Keeps the address bar in sync with the filters without adding history entries. */
export function writeState(state: FilterState): void {
  const params = new URLSearchParams();
  if (state.query) params.set('q', state.query);
  if (state.family) params.set('family', state.family);
  if (state.type) params.set('type', state.type);
  if (state.maturity) params.set('maturity', state.maturity);
  if (state.phase) params.set('phase', state.phase);
  if (state.microsoft) params.set('ms', '1');
  if (state.local) params.set('local', '1');
  if (state.api) params.set('api', '1');
  if (state.gate) params.set('gate', '1');
  if (state.sort !== EMPTY_STATE.sort) params.set('sort', state.sort);

  const query = params.toString();
  const url = `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`;
  window.history.replaceState(null, '', url);
}
