import { CodeBlock } from '@filipgutica/react-ui';
import { createElement } from 'react';
import { hydrateRoot } from 'react-dom/client';

// The build renders Markdown code blocks from CodeBlock. Hydrating them makes Copy and
// Wrap lines work and adds syntax colours, and keeps the build's marks on continued lines.
const hydrateCodeBlocks = () => {
  for (const container of document.querySelectorAll<HTMLElement>('[data-code-language]')) {
    const code = container.querySelector('code')?.textContent ?? '';
    hydrateRoot(container, createElement(CodeBlock, { code, language: container.dataset.codeLanguage }));
  }
};

// Code and tables render as Tab stops so they scroll by keyboard without scripts;
// once scripts run, only the ones that overflow stay in the Tab order.
const updateTabStop = (element: HTMLElement) => {
  const scrolls = element.scrollWidth > element.clientWidth || element.scrollHeight > element.clientHeight;
  if (scrolls) element.tabIndex = 0;
  else element.removeAttribute('tabindex');
};

const trackScrollContainers = () => {
  const elements = [...document.querySelectorAll<HTMLElement>('main :is(.fg-code-block__pre, .table-scroll)')];
  const observer = new ResizeObserver((entries) => entries.forEach(({ target }) => updateTabStop(target as HTMLElement)));
  elements.forEach((element) => observer.observe(element));
  // Web fonts change how wide code is without resizing its box.
  void document.fonts.ready.then(() => elements.forEach(updateTabStop));
};

const enhance = () => {
  hydrateCodeBlocks();
  trackScrollContainers();
};

// The frame island reads its slot's HTML when it hydrates, so enhance the content after that.
const frame = document.querySelector('main')?.closest('astro-island[ssr]');
if (frame) frame.addEventListener('astro:hydrate', enhance, { once: true });
else enhance();
