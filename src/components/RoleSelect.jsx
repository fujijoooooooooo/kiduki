import { ROLES, ROLE_ORDER } from '../data/mockPosts';

const DESCRIPTIONS = {
  parent: 'お子さんの日々の気づきに、そっと寄り添う立場で。',
  child: '自分の気づきを、家族や先生と分け合う立場で。',
  teacher: '複数のご家庭の学びを見守る立場で。',
};

export default function RoleSelect({ onSelect }) {
  return (
    <div className="role-select">
      <div className="role-select__inner">
        <h1 className="role-select__title">
          <span className="role-select__mark">●</span> KIDuki
        </h1>
        <p className="role-select__lead">
          勉強じゃない宿題。
          <br />
          ふと気づいたことを、3人で持ち寄る場所です。
        </p>

        <p className="role-select__question">あなたは、どの立場ですか？</p>

        <div className="role-select__list">
          {ROLE_ORDER.map((key) => {
            const r = ROLES[key];
            return (
              <button
                key={key}
                type="button"
                className="role-select__card"
                onClick={() => onSelect(key)}
              >
                <span className="role-select__card-mark">{r.label}</span>
                <span className="role-select__card-body">
                  <span className="role-select__card-name">{r.name}</span>
                  <span className="role-select__card-desc">
                    {DESCRIPTIONS[key]}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <p className="role-select__footnote">
          グループコード <span className="role-select__code">HANA-2026</span>{' '}
          に参加します
        </p>
      </div>
    </div>
  );
}
