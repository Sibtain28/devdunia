const input = document.getElementById('input');
const result = document.getElementById('result');
const validateBtn = document.getElementById('validateBtn');
const minifyBtn = document.getElementById('minifyBtn');
const copyBtn = document.getElementById('copyBtn');
const clearBtn = document.getElementById('clearBtn');

function showResult(text, ok = true) {
  result.textContent = text;
  result.style.borderColor = ok ? 'rgba(6,182,212,0.15)' : 'rgba(255,107,107,0.25)';
}

validateBtn.addEventListener('click', () => {
  const txt = input.value.trim();
  if (!txt) {
    showResult('Please paste JSON into the input area.', false);
    return;
  }
  try {
    const parsed = JSON.parse(txt);
    const pretty = JSON.stringify(parsed, null, 2);
    showResult(pretty, true);
  } catch (err) {
    showResult('❌ Invalid JSON: ' + err.message, false);
  }
});

minifyBtn.addEventListener('click', () => {
  const txt = input.value.trim();
  if (!txt) {
    showResult('Please paste JSON into the input area.', false);
    return;
  }
  try {
    const parsed = JSON.parse(txt);
    showResult(JSON.stringify(parsed), true);
  } catch (err) {
    showResult('❌ Invalid JSON: ' + err.message, false);
  }
});

copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(result.textContent);
    copyBtn.textContent = 'Copied ✔';
    setTimeout(() => (copyBtn.textContent = 'Copy Result'), 1400);
  } catch {
    showResult('Could not copy to clipboard.', false);
  }
});

clearBtn.addEventListener('click', () => {
  input.value = '';
  result.textContent = '';
});
