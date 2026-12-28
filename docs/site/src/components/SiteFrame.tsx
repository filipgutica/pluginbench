import { SiteHeader, SiteNav } from '@filipgutica/react-ui/site';
import type { SiteNavGroup } from '@filipgutica/react-ui/site';
import type { ReactNode } from 'react';

const headerLinks = [
  { label: 'GitHub', href: 'https://github.com/filipgutica/pluginbench' },
  { label: 'Releases', href: 'https://github.com/filipgutica/pluginbench/releases' },
];

interface SiteFrameProps {
  groups: SiteNavGroup[];
  contents?: SiteNavGroup[];
  children: ReactNode;
}

export default function SiteFrame({ groups, contents, children }: SiteFrameProps) {
  return (
    <>
      {/* A plain link, so the page also scrolls back to the start of the content. */}
      <a className="fg-site-skip" href="#main">Skip to content</a>
      <div className="fg-site-docs">
        <SiteHeader project="pluginbench" links={headerLinks} />
        <SiteNav label="Documentation" groups={groups} contents={contents} />
        <main id="main" className="fg-site-prose doc-content">{children}</main>
        <footer className="fg-site-footer">
          <a href="https://github.com/filipgutica">Built by Filip Gutica</a>
          <nav aria-label="Project links">
            <a href="https://github.com/filipgutica/pluginbench/issues">Report an issue</a>
            <a href="https://github.com/filipgutica/pluginbench/releases">Releases</a>
          </nav>
        </footer>
      </div>
    </>
  );
}
