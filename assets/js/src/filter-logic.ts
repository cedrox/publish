import { PHASES, SCORE_KEYS, type FilterState, type Tool } from './types.js';

/** The source data spells "Test runtime" as "Test Rutime"; show the corrected label but keep the raw value for filtering. */
export function typeLabel(type: string): string {
  return type.replace(/Rutime/gi, 'runtime');
}

export function unique(values: string[]): string[] {
  return Array.from(new Set(values.filter((v) => v && v.trim() !== ''))).sort((a, b) => a.localeCompare(b));
}

function haystack(tool: Tool): string {
  return [
    tool.Tools,
    tool.Description,
    tool.Owner,
    tool.Familly,
    tool.Type,
    typeLabel(tool.Type),
    tool['Type of deployment needed'],
  ]
    .join(' ')
    .toLowerCase();
}

export function matchesFilters(tool: Tool, state: FilterState): boolean {
  if (state.family && tool.Familly !== state.family) return false;
  if (state.type && tool.Type !== state.type) return false;
  if (state.maturity && tool.Maturity !== state.maturity) return false;
  if (state.microsoft && tool['Is Microsoft'] !== true) return false;
  if (state.local && tool['Is Local'] !== true) return false;
  if (state.api && tool.API !== true) return false;
  if (state.gate && tool['Available as quality gate'] !== true) return false;

  if (state.phase) {
    const phase = PHASES.find((p) => p.id === state.phase);
    if (phase && tool[phase.field] !== true) return false;
  }

  const tokens = state.query.toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length > 0) {
    const text = haystack(tool);
    if (!tokens.every((token) => text.includes(token))) return false;
  }
  return true;
}

function score(tool: Tool, key: keyof typeof SCORE_KEYS): number {
  return tool[SCORE_KEYS[key]] ?? 0;
}

export function applyFilters(tools: Tool[], state: FilterState): Tool[] {
  const result = tools.filter((tool) => matchesFilters(tool, state));
  const byName = (a: Tool, b: Tool) => a.Tools.localeCompare(b.Tools);

  switch (state.sort) {
    case 'importance':
      return result.sort((a, b) => score(b, 'importance') - score(a, 'importance') || byName(a, b));
    case 'ai':
      return result.sort((a, b) => score(b, 'ai') - score(a, 'ai') || byName(a, b));
    case 'complexity':
      return result.sort((a, b) => score(a, 'complexity') - score(b, 'complexity') || byName(a, b));
    default:
      return result.sort(byName);
  }
}
