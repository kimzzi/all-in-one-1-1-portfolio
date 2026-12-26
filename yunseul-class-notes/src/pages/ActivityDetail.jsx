import { useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router';
import { deleteActivity, formatDate } from '../lib/activities';
import ActivityLoader from '../components/ActivityLoader';
import Button from '../components/Button';
import CategoryBadge from '../components/CategoryBadge';
import Flash from '../components/Flash';
import PageHeader from '../components/PageHeader';

function ActivityRecord({ activity, notice }) {
  const navigate = useNavigate();
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  async function remove() {
    if (deleting) return;
    setDeleting(true);
    setErrorMessage('');
    try {
      await deleteActivity(activity.id);
      navigate('/activities', { replace: true, state: { notice: '활동을 삭제했어요.' } });
    } catch {
      setErrorMessage('활동을 삭제하지 못했어요. 연결을 확인하고 다시 시도해 주세요.');
    } finally {
      setDeleting(false);
    }
  }

  return (
    <>
      <PageHeader title={activity.title}
        action={<Button to={'/activities/' + activity.id + '/edit'} variant="secondary">활동 수정</Button>} />
      <Flash message={notice} />
      <article className="panel record">
        <div className="record-meta">
          <CategoryBadge value={activity.category} />
          <span>{activity.duration_minutes}분</span>
          <time dateTime={activity.created_at}>{formatDate(activity.created_at)} 기록</time>
        </div>
        <h2>준비물</h2>
        <p>{activity.materials || '기록된 준비물이 없어요.'}</p>
        <h2>진행 방법</h2>
        <p className="preserve-lines">{activity.description}</p>
      </article>
      <div className="record-actions">
        {confirming ? (
          <section className="delete-panel" aria-labelledby="delete-title" aria-busy={deleting}>
            <h2 id="delete-title">이 활동을 삭제할까요?</h2>
            <Flash message={errorMessage} error />
            <div className="form-actions">
              <Button variant="danger" disabled={deleting} onClick={remove}>
                {deleting ? '삭제 중…' : '삭제 확인'}
              </Button>
              <Button variant="secondary" disabled={deleting} onClick={() => setConfirming(false)}>취소</Button>
            </div>
          </section>
        ) : <Button variant="quiet" onClick={() => { setErrorMessage(''); setConfirming(true); }}>활동 삭제</Button>}
      </div>
    </>
  );
}

export default function ActivityDetail() {
  const { activityId } = useParams();
  const { state } = useLocation();
  return (
    <>
      <Link className="back-link" to="/activities">← 활동 목록</Link>
      <ActivityLoader id={activityId}>
        {(activity) => <ActivityRecord key={activity.id} activity={activity} notice={state?.notice} />}
      </ActivityLoader>
    </>
  );
}
