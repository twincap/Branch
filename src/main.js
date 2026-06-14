const app = document.querySelector('#app');

const operatorLabels = {
  '+': '+',
  '-': '−',
  '×': '×',
  '÷': '÷',
};

const state = {
  currentValue: '0',
  previousValue: null,
  operator: null,
  resetNext: false,
  error: false,
};

app.innerHTML = `
  <main class="shell" aria-label="Calculator app">
    <section class="hero">
      <p class="eyebrow">FUNC branch</p>
      <h1>Calculator Web</h1>
      <p class="description">
        기본 계산 기능을 제공하는 인터랙티브 계산기입니다. 숫자 입력, 사칙연산, 소수점,
        지우기와 초기화를 지원합니다.
      </p>
    </section>

    <section class="calculator" aria-label="Calculator">
      <div class="calculator__screen" aria-live="polite">
        <div class="calculator__expression" id="expression"></div>
        <div class="calculator__value" id="display">0</div>
      </div>

      <div class="calculator__keys" role="group" aria-label="Calculator controls">
        <button class="key key--ghost" data-action="clear">AC</button>
        <button class="key key--ghost" data-action="delete">DEL</button>
        <button class="key key--ghost" data-action="operator" data-value="÷">÷</button>
        <button class="key key--accent" data-action="operator" data-value="×">×</button>

        <button class="key" data-action="digit" data-value="7">7</button>
        <button class="key" data-action="digit" data-value="8">8</button>
        <button class="key" data-action="digit" data-value="9">9</button>
        <button class="key key--accent" data-action="operator" data-value="-">−</button>

        <button class="key" data-action="digit" data-value="4">4</button>
        <button class="key" data-action="digit" data-value="5">5</button>
        <button class="key" data-action="digit" data-value="6">6</button>
        <button class="key key--accent" data-action="operator" data-value="+">+</button>

        <button class="key" data-action="digit" data-value="1">1</button>
        <button class="key" data-action="digit" data-value="2">2</button>
        <button class="key" data-action="digit" data-value="3">3</button>
        <button class="key key--equal" data-action="equals">=</button>

        <button class="key key--wide" data-action="digit" data-value="0">0</button>
        <button class="key" data-action="decimal">.</button>
      </div>
    </section>
  </main>
`;

const display = document.querySelector('#display');
const expression = document.querySelector('#expression');
const calculator = document.querySelector('.calculator');

function formatNumber(value) {
  if (value === 'Error') {
    return value;
  }

  const [integerPart, decimalPart] = value.split('.');
  const formattedInteger = Number(integerPart).toLocaleString('en-US');

  if (decimalPart === undefined) {
    return formattedInteger;
  }

  return `${formattedInteger}.${decimalPart}`;
}

function updateDisplay() {
  display.textContent = formatNumber(state.currentValue);

  if (!state.previousValue || !state.operator) {
    expression.textContent = '';
    return;
  }

  expression.textContent = `${formatNumber(state.previousValue)} ${operatorLabels[state.operator]} `;
}

function resetAll() {
  state.currentValue = '0';
  state.previousValue = null;
  state.operator = null;
  state.resetNext = false;
  state.error = false;
  updateDisplay();
}

function applyOperation(previousValue, currentValue, operator) {
  const previousNumber = Number(previousValue);
  const currentNumber = Number(currentValue);

  if (Number.isNaN(previousNumber) || Number.isNaN(currentNumber)) {
    return 'Error';
  }

  switch (operator) {
    case '+':
      return String(previousNumber + currentNumber);
    case '-':
      return String(previousNumber - currentNumber);
    case '×':
      return String(previousNumber * currentNumber);
    case '÷':
      if (currentNumber === 0) {
        return 'Error';
      }
      return String(previousNumber / currentNumber);
    default:
      return currentValue;
  }
}

function commitCalculation(nextValue = state.currentValue) {
  if (!state.previousValue || !state.operator) {
    state.currentValue = nextValue;
    state.resetNext = true;
    updateDisplay();
    return;
  }

  const result = applyOperation(state.previousValue, nextValue, state.operator);
  state.currentValue = result;
  state.previousValue = result === 'Error' ? null : result;
  state.operator = null;
  state.resetNext = true;
  state.error = result === 'Error';
  updateDisplay();
}

function inputDigit(digit) {
  if (state.error) {
    resetAll();
  }

  if (state.resetNext) {
    state.currentValue = digit;
    state.resetNext = false;
    updateDisplay();
    return;
  }

  state.currentValue = state.currentValue === '0' ? digit : `${state.currentValue}${digit}`;
  updateDisplay();
}

function inputDecimal() {
  if (state.error) {
    resetAll();
  }

  if (state.resetNext) {
    state.currentValue = '0.';
    state.resetNext = false;
    updateDisplay();
    return;
  }

  if (!state.currentValue.includes('.')) {
    state.currentValue = `${state.currentValue}.`;
    updateDisplay();
  }
}

function chooseOperator(operator) {
  if (state.error) {
    resetAll();
  }

  if (state.previousValue !== null && state.operator && !state.resetNext) {
    commitCalculation();
  }

  state.previousValue = state.currentValue;
  state.operator = operator;
  state.resetNext = true;
  updateDisplay();
}

function deleteLast() {
  if (state.error) {
    resetAll();
    return;
  }

  if (state.resetNext) {
    return;
  }

  if (state.currentValue.length === 1 || (state.currentValue.length === 2 && state.currentValue.startsWith('-'))) {
    state.currentValue = '0';
  } else {
    state.currentValue = state.currentValue.slice(0, -1);
  }

  updateDisplay();
}

calculator.addEventListener('click', (event) => {
  const button = event.target.closest('button');

  if (!button) {
    return;
  }

  const { action, value } = button.dataset;

  switch (action) {
    case 'digit':
      inputDigit(value);
      break;
    case 'decimal':
      inputDecimal();
      break;
    case 'operator':
      chooseOperator(value);
      break;
    case 'equals':
      commitCalculation();
      break;
    case 'clear':
      resetAll();
      break;
    case 'delete':
      deleteLast();
      break;
    default:
      break;
  }
});

document.addEventListener('keydown', (event) => {
  const { key } = event;

  if (/^[0-9]$/.test(key)) {
    inputDigit(key);
    return;
  }

  if (key === '.') {
    inputDecimal();
    return;
  }

  if (key === '+' || key === '-') {
    chooseOperator(key);
    return;
  }

  if (key === '*' || key === '/') {
    chooseOperator(key === '*' ? '×' : '÷');
    return;
  }

  if (key === 'Enter' || key === '=') {
    event.preventDefault();
    commitCalculation();
    return;
  }

  if (key === 'Backspace') {
    deleteLast();
    return;
  }

  if (key === 'Escape') {
    resetAll();
  }
});

updateDisplay();
