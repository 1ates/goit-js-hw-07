function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const input = document.querySelector('input');
const createBtn = document.querySelector('[data-create]');
const destroyBtn = document.querySelector('[data-destroy]');
const boxes = document.querySelector('#boxes');

createBtn.addEventListener('click', () => {
  const amount = parseInt(input.value);

  if (input.value > 0 && input.value < 101) {
    createBoxes(amount);
  } else {
    console.log('Wrong input!');
    alert('Please enter a number between 1 and 100.');
    input.focus();
  }
  input.value = '';
});

destroyBtn.addEventListener('click', destroyBoxes);

function createBoxes(amount) {
  boxes.innerHTML = '';

  const divs = [];
  let startSize = 30;

  for (let i = 0; i < amount; i++) {
    const div = document.createElement('div');
    div.style.width = `${startSize}px`;
    div.style.height = `${startSize}px`;
    div.style.backgroundColor = getRandomHexColor();

    divs.push(div);
    startSize += 10;
  }
  boxes.append(...divs);
  input.value = '';
}

function destroyBoxes() {
  input.value = '';
  boxes.innerHTML = '';
  input.focus();
}
