import type { CSSProperties } from 'react';

type AppToolCardProps = {
  title: string;
  description: string;
  glyph: string;
  accent: string;
  disabled?: boolean;
};

export function AppToolCard({
  title,
  description,
  glyph,
  accent,
  disabled = false,
}: AppToolCardProps) {
  return (
    <button
      className="app-tool"
      style={{ '--tool-accent': accent } as CSSProperties}
      disabled={disabled}
    >
      <div className="app-tool__art">
        <span>{glyph}</span>
      </div>
      <div>
        <strong>{title}</strong>
        <span>{description}</span>
      </div>
      <b>{disabled ? 'Soon' : 'Open →'}</b>
    </button>
  );
}
