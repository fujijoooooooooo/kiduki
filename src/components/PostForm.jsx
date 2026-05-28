import { useState, useEffect, useRef } from 'react';
import { ROLES } from '../data/mockPosts';

const SAMPLE_GROUPS = ['HANA-2026', 'TARO-2026', 'MEI-2026'];
const MAX_PHOTO_BYTES = 8 * 1024 * 1024; // 8MB

export default function PostForm({ currentRole, onClose, onSubmit }) {
  const [type, setType] = useState('self');
  const [text, setText] = useState('');
  const [broadcast, setBroadcast] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [photoError, setPhotoError] = useState('');
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handlePhotoSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setPhotoError('画像ファイルを選んでください。');
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setPhotoError('画像が大きすぎます（8MBまで）。');
      return;
    }
    setPhotoError('');
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result);
    reader.onerror = () => setPhotoError('画像を読み込めませんでした。');
    reader.readAsDataURL(file);
  };

  const handlePhotoRemove = () => {
    setPhoto(null);
    setPhotoError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = () => {
    const trimmed = text.trim();
    if (!trimmed && !photo) return;
    onSubmit({ type, text: trimmed, broadcast, photo });
  };

  const role = ROLES[currentRole];
  const isTeacher = currentRole === 'teacher';
  const canSubmit = !!text.trim() || !!photo;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal__header">
          <h2 className="modal__title">今日の気づき · {role.name}</h2>
          <button
            type="button"
            className="modal__close"
            onClick={onClose}
            aria-label="閉じる"
          >
            ×
          </button>
        </div>

        <span className="post-form__label">どんな気づき？</span>
        <div className="post-form__type">
          <button
            type="button"
            className={`post-form__type-option ${
              type === 'self' ? 'post-form__type-option--active' : ''
            }`}
            onClick={() => setType('self')}
          >
            自分の気づき
          </button>
          <button
            type="button"
            className={`post-form__type-option ${
              type === 'other' ? 'post-form__type-option--active' : ''
            }`}
            onClick={() => setType('other')}
          >
            誰かの中に見つけた気づき
          </button>
        </div>

        <span className="post-form__label">気づいたこと</span>
        <textarea
          ref={textareaRef}
          className="post-form__textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={
            type === 'self'
              ? '今日、ふと気づいたこと。短くてOK。'
              : 'ほかの人を見ていて、気づいたこと。'
          }
          maxLength={500}
        />
        <p className="post-form__hint">
          {text.length}/500 · 評価されないので、気軽に。
        </p>

        <span className="post-form__label">写真（任意）</span>
        {photo ? (
          <div className="photo-preview">
            <img
              src={photo}
              alt="添付した写真のプレビュー"
              className="photo-preview__img"
            />
            <button
              type="button"
              className="photo-preview__remove"
              onClick={handlePhotoRemove}
              aria-label="写真を削除"
            >
              ×
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="photo-picker"
            onClick={() => fileInputRef.current?.click()}
          >
            <span className="photo-picker__icon" aria-hidden="true">＋</span>
            <span className="photo-picker__label">
              写真を添える
              <span className="photo-picker__sub">タップして選択</span>
            </span>
          </button>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handlePhotoSelect}
          style={{ display: 'none' }}
        />
        {photoError && <p className="photo-error">{photoError}</p>}

        {isTeacher && (
          <div className="broadcast">
            <label className="broadcast__row">
              <span className="broadcast__label">
                <span className="broadcast__title">複数のご家庭に送る</span>
                <span className="broadcast__desc">
                  担当している全グループのタイムラインに、同じ気づきを投稿します。
                </span>
              </span>
              <span
                className={`switch ${broadcast ? 'switch--on' : ''}`}
                onClick={() => setBroadcast((v) => !v)}
                role="switch"
                aria-checked={broadcast}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === ' ' || e.key === 'Enter') {
                    e.preventDefault();
                    setBroadcast((v) => !v);
                  }
                }}
              >
                <span className="switch__knob" />
              </span>
            </label>
            {broadcast && (
              <ul className="broadcast__groups">
                {SAMPLE_GROUPS.map((g) => (
                  <li key={g} className="broadcast__chip">
                    {g}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="post-form__actions">
          <button
            type="button"
            className="btn btn--ghost"
            onClick={onClose}
          >
            キャンセル
          </button>
          <button
            type="button"
            className="btn btn--primary"
            onClick={handleSubmit}
            disabled={!canSubmit}
          >
            {broadcast ? '3グループに投稿' : '投稿する'}
          </button>
        </div>
      </div>
    </div>
  );
}
