export type AppTab = 'home' | 'sow' | 'assessment' | 'apps' | 'more';

type Props = { activeTab: AppTab; onChange: (tab: AppTab) => void };

const items: Array<{ tab: AppTab; label: string; glyph: string }> = [
  { tab: 'home', label: 'Home', glyph: '⌂' },
  { tab: 'sow', label: 'SOW', glyph: '▤' },
  { tab: 'assessment', label: 'Assessment', glyph: '✓' },
  { tab: 'apps', label: 'Apps', glyph: '◈' },
  { tab: 'more', label: 'More', glyph: '•••' },
];

export function BottomNav({ activeTab, onChange }: Props) {
  return <nav className="bottom-nav" aria-label="Primary navigation">
    {items.map(({ tab, label, glyph }) => <button
      key={tab}
      type="button"
      className={activeTab === tab ? 'bottom-nav__item is-active' : 'bottom-nav__item'}
      aria-label={label}
      aria-current={activeTab === tab ? 'page' : undefined}
      onClick={() => onChange(tab)}
    ><span className="bottom-nav__glyph" aria-hidden="true">{glyph}</span><span>{label}</span></button>)}
  </nav>;
}
