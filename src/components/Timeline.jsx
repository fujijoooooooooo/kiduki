import { ROLE_ORDER } from '../data/mockPosts';
import PostCard, { EmptyPostCard } from './PostCard';

function formatDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  const weekdays = ['日', '月', '火', '水', '木', '金', '土'];
  return `${d.getMonth() + 1}月${d.getDate()}日（${weekdays[d.getDay()]}）`;
}

function todayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function Timeline({ posts, currentRole }) {
  if (posts.length === 0) {
    return (
      <div className="timeline">
        <p className="timeline__empty">
          まだ気づきが投稿されていません。
          <br />
          下の「＋」から、今日の気づきを書いてみましょう。
        </p>
      </div>
    );
  }

  const today = todayISO();
  const byDate = posts.reduce((acc, p) => {
    (acc[p.date] = acc[p.date] || []).push(p);
    return acc;
  }, {});
  const dates = Object.keys(byDate).sort((a, b) => b.localeCompare(a));

  return (
    <div className="timeline">
      {dates.map((date) => {
        const dayPosts = byDate[date];
        const isToday = date === today;
        const posted = new Set(dayPosts.map((p) => p.role));
        const missing = ROLE_ORDER.filter((r) => !posted.has(r));

        return (
          <section key={date} className="day-group">
            <header className="day-group__header">
              <span className="day-group__date">{formatDate(date)}</span>
              {isToday && <span className="day-group__sub">今日</span>}
            </header>
            <div className="day-group__grid">
              {ROLE_ORDER.flatMap((role) => {
                const rolePosts = dayPosts.filter((p) => p.role === role);
                if (rolePosts.length === 0) {
                  return isToday
                    ? [
                        <EmptyPostCard
                          key={`${date}-${role}-empty`}
                          role={role}
                          nudge
                        />,
                      ]
                    : [];
                }
                return rolePosts.map((p) => (
                  <PostCard key={p.id} post={p} isOwn={p.role === currentRole} />
                ));
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
