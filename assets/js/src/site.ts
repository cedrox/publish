/** Site-wide behaviour: theme, mobile menu, search, "on this page" TOC, heading anchors, table wrappers. */

const baseUrl = document.querySelector('meta[name="base-url"]')?.getAttribute('content') ?? '';

function initTheme(): void {
  const button = document.getElementById('theme-toggle');
  if (!button) return;
  const root = document.documentElement;
  const sync = () => button.setAttribute('aria-pressed', String(root.getAttribute('data-theme') === 'dark'));
  sync();
  button.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage can be unavailable (private mode); the theme still applies for this page */
    }
    sync();
  });
}

function initMenu(): void {
  const button = document.getElementById('menu-toggle');
  const nav = document.getElementById('site-nav');
  if (!button || !nav) return;
  const set = (open: boolean) => {
    nav.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
  };
  button.addEventListener('click', () => set(!nav.classList.contains('is-open')));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      set(false);
      button.focus();
    }
  });
  nav.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a')) set(false);
  });
}

/* ---------- Search ---------- */

interface SearchEntry {
  title: string;
  url: string;
  type: string;
  text: string;
}

function initSearch(): void {
  const dialog = document.getElementById('search-dialog');
  const input = document.getElementById('search-input') as HTMLInputElement | null;
  const list = document.getElementById('search-results');
  const empty = document.getElementById('search-empty');
  const openButton = document.getElementById('search-open');
  const closeButton = document.getElementById('search-close');
  if (!dialog || !input || !list || !empty || !openButton) return;

  let entries: SearchEntry[] | null = null;
  let loading: Promise<void> | null = null;
  let lastFocus: HTMLElement | null = null;
  let active = -1;

  const load = (): Promise<void> => {
    loading ??= fetch(`${baseUrl}/search.json`)
      .then((response) => (response.ok ? response.json() : []))
      .then((data: SearchEntry[]) => {
        entries = data;
      })
      .catch(() => {
        entries = [];
      });
    return loading;
  };

  const snippet = (text: string, tokens: string[]): string => {
    const lower = text.toLowerCase();
    const index = Math.max(0, Math.min(...tokens.map((t) => lower.indexOf(t)).filter((i) => i >= 0)));
    const start = Math.max(0, index - 40);
    return `${start > 0 ? '…' : ''}${text.slice(start, start + 150).trim()}${text.length > start + 150 ? '…' : ''}`;
  };

  const run = () => {
    const tokens = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    list.replaceChildren();
    active = -1;
    if (!entries || tokens.length === 0) {
      empty.hidden = true;
      return;
    }

    const scored = entries
      .map((entry) => {
        const title = entry.title.toLowerCase();
        const text = entry.text.toLowerCase();
        let score = 0;
        for (const token of tokens) {
          if (title.includes(token)) score += 10;
          else if (text.includes(token)) score += 1;
          else return { entry, score: 0 };
        }
        return { entry, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12);

    empty.hidden = scored.length > 0;
    for (const { entry } of scored) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = `${baseUrl}${entry.url}`;
      const kind = document.createElement('span');
      kind.className = 'sr-type';
      kind.textContent = entry.type;
      const title = document.createElement('span');
      title.className = 'sr-title';
      title.textContent = entry.title;
      const excerpt = document.createElement('span');
      excerpt.className = 'sr-snippet';
      excerpt.textContent = snippet(entry.text, tokens);
      link.append(kind, title, excerpt);
      item.append(link);
      list.append(item);
    }
  };

  const setActive = (next: number) => {
    const links = Array.from(list.querySelectorAll<HTMLAnchorElement>('a'));
    if (links.length === 0) return;
    active = (next + links.length) % links.length;
    links.forEach((link, i) => link.classList.toggle('is-active', i === active));
    links[active].scrollIntoView({ block: 'nearest' });
  };

  const open = () => {
    lastFocus = document.activeElement as HTMLElement | null;
    dialog.hidden = false;
    input.focus();
    input.select();
    void load().then(run);
  };
  const close = () => {
    dialog.hidden = true;
    lastFocus?.focus();
  };

  openButton.addEventListener('click', open);
  closeButton?.addEventListener('click', close);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });
  input.addEventListener('input', run);

  document.addEventListener('keydown', (event) => {
    const target = event.target as HTMLElement;
    const typing = target.matches('input, textarea, select, [contenteditable="true"]');
    if (event.key === '/' && !typing && dialog.hidden && !event.metaKey && !event.ctrlKey) {
      event.preventDefault();
      open();
    } else if (event.key === 'Escape' && !dialog.hidden) {
      close();
    } else if (!dialog.hidden && event.key === 'ArrowDown') {
      event.preventDefault();
      setActive(active + 1);
    } else if (!dialog.hidden && event.key === 'ArrowUp') {
      event.preventDefault();
      setActive(active - 1);
    } else if (!dialog.hidden && event.key === 'Enter') {
      const links = list.querySelectorAll<HTMLAnchorElement>('a');
      const chosen = links[active >= 0 ? active : 0];
      if (chosen) window.location.href = chosen.href;
    } else if (!dialog.hidden && event.key === 'Tab') {
      // keep focus inside the dialog
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('input, button, a[href]'));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

/* ---------- Content enhancements ---------- */

function enhanceProse(): void {
  document.querySelectorAll<HTMLElement>('.prose table').forEach((table) => {
    if (table.parentElement?.classList.contains('table-wrap')) return;
    const wrap = document.createElement('div');
    wrap.className = 'table-wrap';
    wrap.tabIndex = 0;
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-label', 'Scrollable table');
    table.replaceWith(wrap);
    wrap.append(table);
  });

  document.querySelectorAll<HTMLElement>('.prose h2[id], .prose h3[id]').forEach((heading) => {
    if (heading.closest('.calc-result')) return;
    const anchor = document.createElement('a');
    anchor.className = 'anchor';
    anchor.href = `#${heading.id}`;
    anchor.textContent = '#';
    anchor.setAttribute('aria-label', `Link to section: ${heading.textContent}`);
    heading.append(anchor);
  });
}

function initToc(): void {
  const source = document.querySelector<HTMLElement>('[data-toc-target]');
  const toc = document.getElementById('page-toc');
  const list = document.getElementById('page-toc-list');
  if (!source || !toc || !list) return;

  const headings = Array.from(source.querySelectorAll<HTMLElement>('h2[id], h3[id]'));
  if (headings.length < 3) return;

  const links = new Map<string, HTMLAnchorElement>();
  for (const heading of headings) {
    const item = document.createElement('li');
    if (heading.tagName === 'H3') item.className = 'toc-h3';
    const link = document.createElement('a');
    link.href = `#${heading.id}`;
    link.textContent = (heading.textContent ?? '').replace(/#$/, '').trim();
    item.append(link);
    list.append(item);
    links.set(heading.id, link);
  }
  toc.hidden = false;

  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(
    (changes) => {
      for (const change of changes) {
        if (!change.isIntersecting) continue;
        links.forEach((link) => link.classList.remove('is-active'));
        links.get((change.target as HTMLElement).id)?.classList.add('is-active');
      }
    },
    { rootMargin: '-80px 0px -70% 0px' },
  );
  headings.forEach((heading) => observer.observe(heading));
}

initTheme();
initMenu();
initSearch();
enhanceProse();
initToc();
