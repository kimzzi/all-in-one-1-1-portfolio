import { useActivity } from '../hooks/useActivities';
import Button from './Button';
import StatusPanel from './StatusPanel';

export default function ActivityLoader({ id, children }) {
  const result = useActivity(id);

  if (result.status === 'loading') {
    return <StatusPanel kind="loading" title="활동을 불러오는 중이에요" />;
  }
  if (result.status === 'error') {
    return <StatusPanel kind="error" title="활동을 불러오지 못했어요"
      action={<Button onClick={result.retry}>다시 시도</Button>}>
      연결을 확인한 뒤 다시 시도해 주세요.
    </StatusPanel>;
  }
  if (!result.data) {
    return <StatusPanel title="활동을 찾을 수 없어요" action={<Button to="/activities">활동 목록</Button>}>
      주소를 확인하거나 목록에서 활동을 선택해 주세요.
    </StatusPanel>;
  }
  return children(result.data);
}
