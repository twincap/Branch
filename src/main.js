const app = document.querySelector('#app');

app.innerHTML = `
  <main class="shell" aria-label="Calculator web base">
    <section class="hero">
      <p class="eyebrow">Shared base</p>
      <h1>Calculator Web</h1>
      <p class="description">
        공동 작업용 공통 베이스입니다. 기능 구현은 각 브랜치에서 분리해서 진행할 수 있도록
        최소 구조만 준비해 둡니다.
      </p>
    </section>

    <section class="panel" aria-label="Placeholder panel">
      <div class="panel__card">
        <span class="panel__label">Base file</span>
        <strong>Common layout ready</strong>
        <p>이 영역부터 버튼, 상태, 계산 로직을 나눠서 확장하면 됩니다.</p>
      </div>
    </section>
  </main>
`;
