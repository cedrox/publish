import { loadTools } from './data-loader.js';
import { applyStateToControls, bindControls, populateOptions, sanitiseState } from './filter-controls.js';
import { applyFilters } from './filter-logic.js';
import { renderTools, updateCount } from './ui-renderer.js';
import { readState, writeState } from './url-state.js';
import type { FilterState, Tool } from './types.js';

async function init(): Promise<void> {
  const container = document.getElementById('tools-container');
  const loading = document.getElementById('loading-indicator');
  const errorBox = document.getElementById('error-message');
  const count = document.getElementById('result-count');
  if (!container) return;

  loading?.classList.remove('hidden');
  let tools: Tool[];
  try {
    tools = await loadTools();
  } catch (error) {
    loading?.classList.add('hidden');
    if (errorBox) {
      errorBox.textContent = error instanceof Error ? error.message : 'Something went wrong loading the tools.';
      errorBox.classList.remove('hidden');
    }
    return;
  }
  loading?.classList.add('hidden');

  const options = populateOptions(tools);
  const initial = sanitiseState(readState(window.location.search), options);
  applyStateToControls(initial);

  const render = (state: FilterState) => {
    const results = applyFilters(tools, state);
    renderTools(container, results);
    updateCount(count, results.length, tools.length);
    writeState(state);
  };

  bindControls(render);
  render(initial);
}

void init();
