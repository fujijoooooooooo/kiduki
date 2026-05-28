const TABS = [
  { key: 'timeline', label: 'タイムライン', icon: '◐' },
  { key: 'profile', label: 'じぶん', icon: '○' },
];

export default function BottomNav({ view, onChange }) {
  return (
    <nav className="bottom-nav" aria-label="メインナビ">
      {TABS.map((t) => (
        <button
          key={t.key}
          type="button"
          className={`bottom-nav__item ${
            view === t.key ? 'bottom-nav__item--active' : ''
          }`}
          onClick={() => onChange(t.key)}
          aria-current={view === t.key ? 'page' : undefined}
        >
          <span className="bottom-nav__icon" aria-hidden="true">
            {t.icon}
          </span>
          <span className="bottom-nav__label">{t.label}</span>
        </button>
      ))}
    </nav>
  );
}
