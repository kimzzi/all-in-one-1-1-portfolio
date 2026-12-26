import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../lib/supabase';
import Button from './Button';
import Flash from './Flash';
import logo from '../assets/yunseul-logo.webp';

export default function Layout() {
  const { pathname } = useLocation();
  const { user, loading } = useAuth();
  const [signingOut, setSigningOut] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    document.getElementById('main-content')?.focus({ preventScroll: true });
  }, [pathname]);

  async function signOut() {
    setSigningOut(true);
    setErrorMessage('');
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    } catch {
      setErrorMessage('로그아웃에 실패했어요. 잠시 뒤 다시 시도해 주세요.');
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <>
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault();
        document.getElementById('main-content')?.focus();
      }}>본문으로 이동</a>
      <header className="site-header">
        <div className="shell topbar">
          <Link className="brand" to="/">
            <img className="brand-logo" src={logo} alt="" width="46" height="39" />
            <span>윤슬 수업 활동 노트</span>
          </Link>
          <nav aria-label="주 메뉴">
            <NavLink end to="/">홈</NavLink>
            <NavLink end to="/activities">활동 목록</NavLink>
            <NavLink to="/activities/new">새 활동</NavLink>
            <NavLink to="/guide">사용 안내</NavLink>
          </nav>
          <div className="session-actions">
            {user && <Button variant="quiet" onClick={signOut} disabled={signingOut}>
              {signingOut ? '로그아웃 중…' : '로그아웃'}
            </Button>}
            {!user && !loading && <Button to="/login" variant="quiet">로그인</Button>}
          </div>
        </div>
      </header>
      <main className="shell main" id="main-content" tabIndex={-1}>
        <Flash message={errorMessage} error />
        <div key={pathname} className="route-view"><Outlet /></div>
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <a href={import.meta.env.DEV ? "https://kimzzi.github.io/all-in-one-1-1-portfolio/" : "../index.html"}>← 윤슬교육개발원 홈페이지</a>
          <span>React 추가 미션</span>
        </div>
      </footer>
    </>
  );
}
