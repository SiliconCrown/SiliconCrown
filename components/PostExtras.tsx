import type { ReactNode } from 'react';

export function KeyTakeaways({ children }: { children: ReactNode }) {
  return (
    <section className="key-takeaways" aria-label="Key takeaways">
      <strong className="key-takeaways-title">Key takeaways</strong>
      <div>{children}</div>
    </section>
  );
}

export type ToolLink = { name: string; href: string; benefit: string };

export function ToolBox({ tools }: { tools: ToolLink[] }) {
  return (
    <section className="tool-box" aria-label="Try these free tools">
      <h2 className="tool-box-title">Try These Free Tools</h2>
      <p className="tool-box-intro">
        Put this article into practice with free tools from{' '}
        <a href="https://meridianparagon.com" target="_blank" rel="noopener noreferrer">MeridianParagon</a> — no sign-up needed.
      </p>
      <ul className="tool-box-list">
        {tools.map((tool) => (
          <li key={tool.href}>
            <a href={tool.href} target="_blank" rel="noopener noreferrer">{tool.name} ↗</a>
            <span>{tool.benefit}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
