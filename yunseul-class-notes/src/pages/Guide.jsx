import Button from '../components/Button';
import PageHeader from '../components/PageHeader';

export default function Guide() {
  return (
    <>
      <PageHeader title="사용 안내" description="활동을 기록하고 다음 수업에 다시 활용하는 방법이에요." />
      <div className="guide-grid">
        <section className="panel guide-card">
          <h2>활동 기록 시작하기</h2>
          <ol>
            <li>관리자에게 받은 이메일과 비밀번호로 로그인해요.</li>
            <li><strong>새 활동</strong>에서 활동 이름, 과목, 시간, 진행 방법을 입력해요.</li>
            <li>저장하면 활동 상세 화면으로 이동해요.</li>
            <li>상세 화면에서 내용을 수정하거나 삭제할 수 있어요.</li>
          </ol>
          <Button to="/activities">활동 목록 보기</Button>
        </section>
        <section className="panel guide-card">
          <h2>처음 실행하는 분께</h2>
          <p>저장소의 <code>README.md</code>에 Supabase 연결, 로그인 계정 생성, 로컬 실행 순서를 적어 두었어요.</p>
          <p>활동에는 교구, 준비물, 진행 방법처럼 다음 수업 준비에 필요한 내용만 기록해 주세요.</p>
        </section>
      </div>
    </>
  );
}
