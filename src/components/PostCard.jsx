import { ROLES } from '../data/mockPosts';

export default function PostCard({ post, isOwn }) {
  const role = ROLES[post.role];
  return (
    <article className={`post-card ${isOwn ? 'post-card--own' : ''}`}>
      <div className="post-card__avatar">{role.label}</div>
      <div className="post-card__body">
        <div className="post-card__meta">
          <span className="post-card__name">{role.name}</span>
          <span className="post-card__role">
            {post.type === 'self' ? '自分の気づき' : '誰かの中に見つけた気づき'}
          </span>
          {post.broadcast && (
            <span className="post-card__badge">全グループ配信</span>
          )}
        </div>
        {post.text && <p className="post-card__text">{post.text}</p>}
        {post.photo && (
          <img
            src={post.photo}
            alt="気づきの写真"
            className="post-card__photo"
            loading="lazy"
          />
        )}
      </div>
    </article>
  );
}

export function EmptyPostCard({ role, nudge }) {
  const r = ROLES[role];
  return (
    <div className="post-card post-card--empty">
      <span className="post-card__nudge">
        {r.name}（{r.label}）{nudge ? ' — そっと、まだ' : ' は今日まだ書いていません'}
      </span>
    </div>
  );
}
