const display = document.getElementById('display');
const buttons = document.querySelectorAll('.buttons button');
const clearBtn = document.getElementById('clear');
const darkModeToggle = document.getElementById('darkModeToggle');
let input = '';

buttons.forEach(button => {
  button.addEventListener('click', () => handleInput(button.textContent));
});

document.addEventListener('keydown', (e) => {
  if (/[0-9+\-*/.]/.test(e.key)) handleInput(e.key);
  if (e.key === 'Enter') handleInput('=');
  if (e.key === 'Escape') handleInput('C');
});

clearBtn.addEventListener('click', () => {
  input = '';
  display.value = '';
});

function handleInput(value) {
  if (value === '=')
    try {
      if (!input || /[^0-9+\-*/.]/.test(input)) throw 'Invalid input';
      let result = eval(input);
      if (!isFinite(result)) throw 'Error';
      input = result.toString();
    } catch {
      input = 'Error';
    }
  else if (value === 'C') input = '';
  else input += value;
  display.value = input;
}

darkModeToggle.addEventListener('change', e => {
  document.body.classList.toggle('dark-mode', e.target.checked);
});
