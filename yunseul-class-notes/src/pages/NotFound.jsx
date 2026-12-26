import Button from '../components/Button';
import StatusPanel from '../components/StatusPanel';

export default function NotFound() {
  return <StatusPanel title="페이지를 찾을 수 없어요" action={<Button to="/">홈으로 돌아가기</Button>}>
    주소를 확인하거나 위 메뉴에서 원하는 화면을 선택해 주세요.
  </StatusPanel>;
}
