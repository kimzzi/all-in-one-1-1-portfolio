import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import Button from './Button';
import StatusPanel from './StatusPanel';

export default function AuthGate() {
  const { configured, loading, user } = useAuth();
  const { pathname } = useLocation();

  if (!configured) {
    return <StatusPanel title="Supabase 연결이 필요해요" action={<Button to="/guide">연결 안내</Button>}>
      프로젝트 URL과 공개용 키를 설정하면 수업 활동을 저장할 수 있어요.
    </StatusPanel>;
  }
  if (loading) return <StatusPanel kind="loading" title="로그인 상태를 확인 중이에요" />;
  if (!user) return <Navigate to="/login" state={{ returnTo: pathname }} replace />;
  return <Outlet key={user.id} />;
}
