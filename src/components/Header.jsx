import { ROLES } from '../data/mockPosts';

export default function Header({ currentRole, onResetRole }) {
  const role = ROLES[currentRole];
  return (
    <header className="header">
      <div className="header__brand">
        <span className="header__brand-mark">●</span> KIDuki
      </div>
      <div className="header__role">
        <span className="header__role-name">
          {role.name}（{role.label}）
        </span>
        <button
          type="button"
          className="header__role-switch"
          onClick={onResetRole}
          aria-label="役割を変更"
        >
          変更
        </button>
      </div>
    </header>
  );
}
