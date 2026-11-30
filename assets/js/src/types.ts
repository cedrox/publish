/** Shapes shared by the QA tools modules. */

export const SCORE_KEYS = {
  output: 'Security Level (1 = very light output, 5 = rich output)',
  importance: 'Importance (1 = specific, 5 = important)',
  complexity: 'Implementation complexity  (1 = easy, 5 = complex)',
  ai: 'Use AI  (1 = not at all, 5 = built on AI)',
} as const;

export interface Tool {
  Tools: string;
  Description: string;
  Familly: string;
  Type: string;
  [SCORE_KEYS.output]: number | null;
  [SCORE_KEYS.importance]: number | null;
  [SCORE_KEYS.complexity]: number | null;
  [SCORE_KEYS.ai]: number | null;
  Maturity: string;
  'Type of deployment needed': string;
  'Is Local': boolean | null;
  'Is Microsoft': boolean | null;
  API: boolean | null;
  'Available as quality gate': boolean | null;
  Owner: string;
  'Product Link': string;
  'Logo URL': string;
  Code: boolean | null;
  Build: boolean | null;
  Test: boolean | null;
  release: boolean | null;
  deploy: boolean | null;
  operate: boolean | null;
  monitor: boolean | null;
  plan: boolean | null;
  Demo: string | null;
}

export type SortKey = 'name' | 'importance' | 'ai' | 'complexity';

export interface FilterState {
  query: string;
  family: string;
  type: string;
  maturity: string;
  phase: string;
  microsoft: boolean;
  local: boolean;
  api: boolean;
  gate: boolean;
  sort: SortKey;
}

export interface Phase {
  id: string;
  label: string;
  field: keyof Tool;
}

/** Software lifecycle phases, in delivery order. */
export const PHASES: Phase[] = [
  { id: 'plan', label: 'Plan', field: 'plan' },
  { id: 'code', label: 'Code', field: 'Code' },
  { id: 'build', label: 'Build', field: 'Build' },
  { id: 'test', label: 'Test', field: 'Test' },
  { id: 'release', label: 'Release', field: 'release' },
  { id: 'deploy', label: 'Deploy', field: 'deploy' },
  { id: 'operate', label: 'Operate', field: 'operate' },
  { id: 'monitor', label: 'Monitor', field: 'monitor' },
];

export const EMPTY_STATE: FilterState = {
  query: '',
  family: '',
  type: '',
  maturity: '',
  phase: '',
  microsoft: false,
  local: false,
  api: false,
  gate: false,
  sort: 'name',
};
