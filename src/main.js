const app = document.querySelector('#app');

app.innerHTML = `
  <main class="app-shell" aria-label="Calculator layout shell">
    <section class="hero hero--stacked">
      <p class="eyebrow">main branch shell</p>
      <h1>Calculator Web</h1>
      <p class="description">
        이 브랜치는 계산기의 틀, 타이포그래피, 색감, 버튼 배치만 담당합니다.
        실제 계산 로직과 상태 관리는 FUNC 브랜치에서 붙입니다.
      </p>
    </section>

    <section class="calculator" aria-label="Calculator preview">
      <header class="calculator__topbar">
        <span class="status-chip status-chip--live">design only</span>
        <span class="status-chip">FUNC branch ready</span>
      </header>

      <section class="display" aria-label="Display preview">
        <div class="display__meta">
          <span>0</span>
          <span>pending state</span>
        </div>
        <output class="display__value" aria-live="polite">42,000</output>
        <p class="display__hint">연산과 입력은 다음 브랜치에서 연결됩니다.</p>
      </section>

      <section class="keypad" aria-label="Button layout preview">
        <button type="button" class="keypad__key keypad__key--ghost">AC</button>
        <button type="button" class="keypad__key keypad__key--ghost">+/-</button>
        <button type="button" class="keypad__key keypad__key--ghost">%</button>
        <button type="button" class="keypad__key keypad__key--accent">÷</button>

        <button type="button" class="keypad__key">7</button>
        <button type="button" class="keypad__key">8</button>
        <button type="button" class="keypad__key">9</button>
        <button type="button" class="keypad__key keypad__key--accent">×</button>

        <button type="button" class="keypad__key">4</button>
        <button type="button" class="keypad__key">5</button>
        <button type="button" class="keypad__key">6</button>
        <button type="button" class="keypad__key keypad__key--accent">−</button>

        <button type="button" class="keypad__key">1</button>
        <button type="button" class="keypad__key">2</button>
        <button type="button" class="keypad__key">3</button>
        <button type="button" class="keypad__key keypad__key--accent">+</button>

        <button type="button" class="keypad__key keypad__key--wide">0</button>
        <button type="button" class="keypad__key">.</button>
        <button type="button" class="keypad__key keypad__key--equals">=</button>
      </section>
    </section>

    <section class="notes" aria-label="Branch split note">
      <div class="notes__card">
        <span class="panel__label">branch split</span>
        <strong>main = shell, FUNC = behavior</strong>
        <p>UI 뼈대와 스타일은 여기서 고정하고, 계산 규칙과 입력 처리는 FUNC 브랜치에서 구현하면 됩니다.</p>
      </div>
    </section>
  </main>
`;
