import type { Tool } from './types.js';

function baseUrl(): string {
  return document.querySelector('meta[name="base-url"]')?.getAttribute('content') ?? '';
}

/** Loads the tool catalogue (data/tools.json, generated from QA.xlsx). */
export async function loadTools(): Promise<Tool[]> {
  let response: Response;
  try {
    response = await fetch(`${baseUrl()}/data/tools.json`);
  } catch {
    throw new Error('Unable to reach the tools data. Check your connection and try again.');
  }
  if (!response.ok) {
    throw new Error(`The tools data could not be loaded (HTTP ${response.status}).`);
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw new Error('The tools data is not valid JSON.');
  }
  if (!Array.isArray(data) || data.length === 0) {
    throw new Error('The tools data is empty.');
  }
  return (data as Tool[]).filter((tool) => typeof tool.Tools === 'string' && tool.Tools.trim() !== '');
}
