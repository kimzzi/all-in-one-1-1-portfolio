import { Link, useNavigate, useParams } from 'react-router';
import { saveActivity } from '../lib/activities';
import ActivityForm from '../components/ActivityForm';
import ActivityLoader from '../components/ActivityLoader';
import PageHeader from '../components/PageHeader';

export default function ActivityEditor({ mode }) {
  const navigate = useNavigate();
  const { activityId } = useParams();
  const editing = mode === 'edit';
  const cancelTo = editing ? '/activities/' + activityId : '/activities';

  async function save(draft) {
    const id = await saveActivity(draft, editing ? activityId : undefined);
    navigate('/activities/' + id, {
      replace: editing,
      state: { notice: editing ? '활동 내용을 수정했어요.' : '새 활동을 등록했어요.' },
    });
  }

  return (
    <>
      <Link className="back-link" to={cancelTo}>← {editing ? '활동 상세' : '활동 목록'}</Link>
      <PageHeader title={editing ? '활동 수정' : '새 활동'}
        description="수업에서 다시 활용할 수 있도록 준비물과 진행 방법을 남겨주세요." />
      {editing
        ? <ActivityLoader id={activityId}>{(activity) =>
            <ActivityForm key={activity.id} initialActivity={activity} cancelTo={cancelTo} onSave={save} />
          }</ActivityLoader>
        : <ActivityForm cancelTo={cancelTo} onSave={save} />}
    </>
  );
}
