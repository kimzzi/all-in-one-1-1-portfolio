import CategoryBadge from './CategoryBadge';

export default function NotePreview({ draft }) {
  return (
    <aside className="note-preview" aria-labelledby="preview-heading">
      <h2 id="preview-heading">미리보기</h2>
      <div className="activity-card-meta">
        <CategoryBadge value={draft.category} />
        {draft.duration_minutes && <span>{draft.duration_minutes}분</span>}
      </div>
      <h3>{draft.title.trim() || '활동 이름'}</h3>
      <p>{draft.description.trim() || '진행 방법을 입력하면 여기에 표시돼요.'}</p>
      {draft.materials.trim() && <small>준비물 · {draft.materials.trim()}</small>}
    </aside>
  );
}
