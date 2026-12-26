import { useMemo, useState } from 'react';
import { useLocation } from 'react-router';
import { categories } from '../lib/activities';
import { useActivities } from '../hooks/useActivities';
import ActivityCard from '../components/ActivityCard';
import Button from '../components/Button';
import Flash from '../components/Flash';
import PageHeader from '../components/PageHeader';
import StatusPanel from '../components/StatusPanel';

export default function ActivityList() {
  const { data, status, retry } = useActivities();
  const { state } = useLocation();
  const [category, setCategory] = useState('');

  const filtered = useMemo(() => {
    if (!data) return [];
    return category ? data.filter((activity) => activity.category === category) : data;
  }, [data, category]);

  return (
    <>
      <PageHeader title="활동 목록" description="기록한 활동을 찾아보고 과목별로 모아보세요."
        action={<Button to="/activities/new">+ 새 활동</Button>} />
      <Flash message={state?.notice} />
      {status === 'loading' && <StatusPanel kind="loading" title="활동 목록을 불러오는 중이에요" />}
      {status === 'error' && (
        <StatusPanel kind="error" title="활동 목록을 불러오지 못했어요"
          action={<Button onClick={retry}>다시 시도</Button>}>
          연결을 확인한 뒤 다시 시도해 주세요.
        </StatusPanel>
      )}
      {status === 'success' && !data.length && (
        <StatusPanel title="아직 기록한 활동이 없어요" action={<Button to="/activities/new">첫 활동 기록</Button>}>
          다음 수업에도 활용하고 싶은 활동부터 한 개 등록해 보세요.
        </StatusPanel>
      )}
      {status === 'success' && data.length > 0 && (
        <>
          <div className="filter-bar">
            <label>
              <span>과목</span>
              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                <option value="">전체 과목</option>
                {categories.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
            <span aria-live="polite">{filtered.length}개 활동</span>
          </div>
          {filtered.length > 0
            ? <div className="activity-grid">{filtered.map((activity) =>
                <ActivityCard activity={activity} key={activity.id} />)}</div>
            : <StatusPanel title="이 과목의 활동이 아직 없어요"
                action={<Button variant="secondary" onClick={() => setCategory('')}>전체 과목 보기</Button>}>
                다른 과목을 선택하거나 새 활동을 추가해 보세요.
              </StatusPanel>}
        </>
      )}
    </>
  );
}
