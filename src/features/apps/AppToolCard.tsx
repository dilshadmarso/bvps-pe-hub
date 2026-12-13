import type { CSSProperties } from 'react';

type AppToolCardProps = {
  title: string;
  description: string;
  glyph: string;
  accent: string;
  disabled?: boolean;
  url?: string;
};

export function AppToolCard({
  title,
  description,
  glyph,
  accent,
  disabled = false,
  url,
}: AppToolCardProps) {
  return (
    <button
      className="app-tool"
      style={{ '--tool-accent': accent } as CSSProperties}
      disabled={disabled || !url}
      onClick={()=>{if(url)window.open(url,'_blank','noopener,noreferrer')}}
    >
      <div className="app-tool__art">
        <span>{glyph}</span>
      </div>
      <div>
        <strong>{title}</strong>
        <span>{description}</span>
      </div>
      <b>{disabled || !url ? 'Link not set' : 'Open →'}</b>
    </button>
  );
}
