import { ROLES } from '../data/mockPosts';

function formatDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  const weekdays = ['日', '月', '火', '水', '木', '金', '土'];
  return `${d.getMonth() + 1}月${d.getDate()}日（${weekdays[d.getDay()]}）`;
}

function countUniqueDates(posts) {
  return new Set(posts.map((p) => p.date)).size;
}

export default function Profile({ posts, currentRole, onResetRole }) {
  const role = ROLES[currentRole];
  const myPosts = posts.filter((p) => p.role === currentRole);
  const total = myPosts.length;
  const selfCount = myPosts.filter((p) => p.type === 'self').length;
  const otherCount = myPosts.filter((p) => p.type === 'other').length;
  const days = countUniqueDates(myPosts);

  const sorted = [...myPosts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="profile">
      <section className="profile__header">
        <div className="profile__avatar">{role.label}</div>
        <h2 className="profile__name">{role.name}</h2>
        <p className="profile__role">{role.label} として参加中</p>
        <p className="profile__group">
          グループ <span className="role-select__code">HANA-2026</span>
        </p>
      </section>

      <section className="profile__stats" aria-label="気づきの蓄積">
        <div className="stat">
          <span className="stat__value">{total}</span>
          <span className="stat__label">気づき</span>
        </div>
        <div className="stat__divider" />
        <div className="stat">
          <span className="stat__value">{days}</span>
          <span className="stat__label">書いた日</span>
        </div>
        <div className="stat__divider" />
        <div className="stat">
          <span className="stat__value">
            {selfCount}
            <span className="stat__sub"> / {otherCount}</span>
          </span>
          <span className="stat__label">じぶん / 誰かに</span>
        </div>
      </section>

      <section className="profile__history">
        <h3 className="profile__section-title">あなたの気づき</h3>
        {sorted.length === 0 ? (
          <p className="profile__empty">
            まだ気づきがありません。
            <br />
            タイムラインから書いてみましょう。
          </p>
        ) : (
          <ul className="history">
            {sorted.map((p) => (
              <li key={p.id} className="history__item">
                <div className="history__meta">
                  <span className="history__date">{formatDate(p.date)}</span>
                  <span className="history__type">
                    {p.type === 'self' ? 'じぶん' : '誰かに'}
                  </span>
                  {p.broadcast && (
                    <span className="post-card__badge">配信</span>
                  )}
                </div>
                {p.text && <p className="history__text">{p.text}</p>}
                {p.photo && (
                  <img
                    src={p.photo}
                    alt="気づきの写真"
                    className="history__photo"
                    loading="lazy"
                  />
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="profile__settings">
        <button
          type="button"
          className="profile__settings-link"
          onClick={onResetRole}
        >
          役割を変更する
        </button>
      </section>
    </div>
  );
}
