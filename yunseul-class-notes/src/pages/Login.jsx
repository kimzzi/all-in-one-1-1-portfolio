import { useState } from 'react';
import { Navigate, useLocation } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../lib/supabase';
import Button from '../components/Button';
import Field from '../components/Field';
import Flash from '../components/Flash';
import PageHeader from '../components/PageHeader';
import StatusPanel from '../components/StatusPanel';

export default function Login() {
  const { configured, loading, user } = useAuth();
  const { state } = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState('');

  const returnTo = state?.returnTo;
  const destination = typeof returnTo === 'string' && /^\/activities(?:\/|$)/.test(returnTo)
    ? returnTo : '/activities';
  if (user) return <Navigate to={destination} replace />;

  async function signIn(event) {
    event.preventDefault();
    if (pending) return;
    setMessage('');
    setPending(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error) throw error;
    } catch {
      setMessage('로그인에 실패했어요. 이메일, 비밀번호와 인터넷 연결을 확인해 주세요.');
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="narrow">
      <PageHeader title="로그인" description="내 계정으로 수업 활동을 기록하고 관리하세요." />
      {!configured ? (
        <StatusPanel title="Supabase 연결이 필요해요" action={<Button to="/guide">연결 안내</Button>}>
          프로젝트를 연결한 뒤 생성한 이메일과 비밀번호로 로그인해 주세요.
        </StatusPanel>
      ) : loading ? (
        <StatusPanel kind="loading" title="로그인 상태를 확인 중이에요" />
      ) : (
        <form className="panel login-form" onSubmit={signIn} aria-busy={pending}>
          <Flash error message={message} />
          <fieldset disabled={pending}>
            <Field label="이메일" name="email" type="email" value={email} autoComplete="username"
              onChange={(event) => setEmail(event.target.value)} required />
            <Field label="비밀번호" name="password" type="password" value={password}
              autoComplete="current-password" onChange={(event) => setPassword(event.target.value)} required />
            <Button type="submit" disabled={pending}>{pending ? '로그인 중…' : '로그인'}</Button>
          </fieldset>
        </form>
      )}
    </div>
  );
}
