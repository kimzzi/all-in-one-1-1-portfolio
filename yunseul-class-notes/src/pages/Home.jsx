import Button from '../components/Button';

const moments = [
  { title: '수업 전에 찾기', text: '인지교구나 실버음악처럼 필요한 과목만 골라 이전 활동을 살펴보세요.' },
  { title: '진행 방법 남기기', text: '준비물과 활동 순서를 기록해 다음 수업을 준비할 때 다시 꺼내 보세요.' },
  { title: '현장에 맞춰 다듬기', text: '어르신의 반응을 반영해 활동 시간과 진행 규칙을 수정해 보세요.' },
];

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-copy">
          <p className="overline">윤슬교육개발원의 수업 기록</p>
          <h1>오늘의 활동을<br />다음 수업에.</h1>
          <p>시니어 수업에서 쓴 교구와 놀이를 기록하고, 과목별로 모아 필요할 때 다시 찾아보세요.</p>
          <div className="hero-actions">
            <Button to="/activities" variant="light">활동 목록 보기 <span aria-hidden="true">↗</span></Button>
            <Button to="/activities/new" variant="hero-outline">새 활동 기록</Button>
          </div>
        </div>
        <article className="sample-note">
          <div className="sample-top"><span>작성 예시</span><span>인지교구 · 20분</span></div>
          <h2>칠교 조각으로<br />모양 맞추기</h2>
          <dl>
            <div><dt>준비물</dt><dd>나무 칠교와 모양 카드</dd></div>
            <div><dt>진행 방법</dt><dd>색과 모양을 함께 살핀 뒤, 그림을 보고 조각을 맞춥니다.</dd></div>
          </dl>
        </article>
      </section>
      <section className="moments" aria-label="수업 활동 노트 활용법">
        {moments.map(({ title, text }) => (
          <article key={title}><h2>{title}</h2><p>{text}</p></article>
        ))}
      </section>
    </>
  );
}
