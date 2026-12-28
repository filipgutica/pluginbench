import { CodeBlock } from '@filipgutica/react-ui';
import { createElement } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { continuesCommand } from './code-blocks';

const markContinuations = ({ container, code }: { container: Element; code: string }) => {
  const continued = continuesCommand(code);
  container.querySelectorAll('.fg-code-block__line').forEach((line, index) => line.toggleAttribute('data-continuation', continued[index]));
};

// The build renders Markdown code blocks from CodeBlock. Rendering them again makes Copy and Wrap
// lines work and adds syntax colours. This is not hydration, because the marks on continued lines
// are not part of the component. It is synchronous, so the marks are back before the next paint.
const mountCodeBlocks = () => {
  for (const container of document.querySelectorAll<HTMLElement>('[data-code-language]')) {
    const code = container.querySelector('code')?.textContent ?? '';
    flushSync(() => createRoot(container).render(createElement(CodeBlock, { code, language: container.dataset.codeLanguage })));
    markContinuations({ container, code });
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
  mountCodeBlocks();
  trackScrollContainers();
};

// The frame island reads its slot's HTML when it hydrates, so enhance the content after that.
const frame = document.querySelector('main')?.closest('astro-island[ssr]');
if (frame) frame.addEventListener('astro:hydrate', enhance, { once: true });
else enhance();
