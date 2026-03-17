function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const body = document.querySelector('body');
const changer = document.querySelector('.change-color');
const colorSpan = document.querySelector('.color');
const bgColor = document.querySelector('.widget p');

changer.addEventListener('click', handleColorChanger);

function handleColorChanger(e) {
  e.preventDefault();
  const color = getRandomHexColor();
  colorSpan.textContent = color;
  body.style.backgroundColor = color;
  bgColor.style.color = color;
}
