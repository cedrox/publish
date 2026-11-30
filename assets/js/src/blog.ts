/** Blog tag filter. Reads/writes ?tag= so a filtered list can be shared. */

const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('.chip-toggle[data-tag]'));
const cards = Array.from(document.querySelectorAll<HTMLElement>('#blog-list [data-tags]'));
const groups = Array.from(document.querySelectorAll<HTMLElement>('#blog-list .year-group'));
const empty = document.getElementById('blog-empty');

function apply(tag: string, updateUrl: boolean): void {
  buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.tag === tag)));

  let visible = 0;
  for (const card of cards) {
    const tags = (card.dataset.tags ?? '').split(',').filter(Boolean);
    const show = tag === '' || tags.includes(tag);
    card.hidden = !show;
    if (show) visible += 1;
  }
  for (const group of groups) {
    group.hidden = !group.querySelector('[data-tags]:not([hidden])');
  }
  if (empty) empty.hidden = visible > 0;

  if (updateUrl) {
    const url = `${window.location.pathname}${tag ? `?tag=${encodeURIComponent(tag)}` : ''}`;
    window.history.replaceState(null, '', url);
  }
}

if (buttons.length > 0) {
  buttons.forEach((button) => button.addEventListener('click', () => apply(button.dataset.tag ?? '', true)));

  const requested = (new URLSearchParams(window.location.search).get('tag') ?? '').toLowerCase();
  apply(buttons.some((b) => b.dataset.tag === requested) ? requested : '', false);
}
