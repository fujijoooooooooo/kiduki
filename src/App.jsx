import { useEffect, useState } from 'react';
import Header from './components/Header';
import Timeline from './components/Timeline';
import PostForm from './components/PostForm';
import RoleSelect from './components/RoleSelect';
import BottomNav from './components/BottomNav';
import Profile from './components/Profile';
import ChildrenAnalysis from './components/ChildrenAnalysis';
import { initialPosts } from './data/mockPosts';
import './App.css';

const ROLE_STORAGE_KEY = 'kiduki_role';

function todayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [currentRole, setCurrentRole] = useState(() => {
    try {
      return localStorage.getItem(ROLE_STORAGE_KEY) || null;
    } catch {
      return null;
    }
  });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [view, setView] = useState('timeline');

  useEffect(() => {
    if (currentRole) {
      try {
        localStorage.setItem(ROLE_STORAGE_KEY, currentRole);
      } catch {
        /* ignore */
      }
    }
  }, [currentRole]);

  const handleSubmit = ({ type, text, broadcast, photo }) => {
    const newPost = {
      id: `p-${Date.now()}`,
      role: currentRole,
      type,
      text,
      date: todayISO(),
      broadcast: !!broadcast,
      photo: photo || null,
    };
    setPosts((prev) => [newPost, ...prev]);
    setIsFormOpen(false);
  };

  const handleResetRole = () => {
    try {
      localStorage.removeItem(ROLE_STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setCurrentRole(null);
    setView('timeline');
  };

  if (!currentRole) {
    return <RoleSelect onSelect={setCurrentRole} />;
  }

  return (
    <div className="app">
      <Header
        currentRole={currentRole}
        onResetRole={handleResetRole}
      />

      {view === 'timeline' && (
        <Timeline posts={posts} currentRole={currentRole} />
      )}
      {view === 'analysis' && currentRole === 'teacher' && (
        <ChildrenAnalysis />
      )}
      {view === 'profile' && (
        <Profile
          posts={posts}
          currentRole={currentRole}
          onResetRole={handleResetRole}
        />
      )}

      {view === 'timeline' && (
        <button
          type="button"
          className="fab"
          onClick={() => setIsFormOpen(true)}
          aria-label="気づきを投稿する"
        >
          ＋
        </button>
      )}

      <BottomNav view={view} onChange={setView} currentRole={currentRole} />

      {isFormOpen && (
        <PostForm
          currentRole={currentRole}
          onClose={() => setIsFormOpen(false)}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}

export default App;
