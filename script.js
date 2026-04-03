const hourHand = document.querySelector('.hour');
const minuteHand = document.querySelector('.minute');
const secondHand = document.querySelector('.second');

const redDot = document.querySelector('.dot.red');
const yellowDot = document.querySelector('.dot.yellow');
const greenDot = document.querySelector('.dot.green');

/* create numbers in circle */
const numbersContainer = document.querySelector('.numbers');

for (let i = 1; i <= 12; i++) {
  const num = document.createElement('span');
  num.innerText = i;

  const angle = (i * 30 - 90) * Math.PI / 180;
  const x = 150 + 120 * Math.cos(angle);
  const y = 150 + 120 * Math.sin(angle);

  num.style.left = x + "px";
  num.style.top = y + "px";

  numbersContainer.appendChild(num);
}

/* smooth animation */
function updateClock() {
  const now = new Date();

  const sec = now.getSeconds() + now.getMilliseconds()/1000;
  const min = now.getMinutes() + sec/60;
  const hr = now.getHours() % 12 + min/60;

  const secDeg = sec * 6;
  const minDeg = min * 6;
  const hrDeg = hr * 30;

  secondHand.style.transform = `translateX(-50%) rotate(${secDeg}deg)`;
  minuteHand.style.transform = `translateX(-50%) rotate(${minDeg}deg)`;
  hourHand.style.transform = `translateX(-50%) rotate(${hrDeg}deg)`;

  moveDot(redDot, secDeg, 130);
  moveDot(yellowDot, minDeg, 115);
  moveDot(greenDot, hrDeg, 100);

  requestAnimationFrame(updateClock);
}

function moveDot(dot, deg, radius) {
  const rad = (deg - 90) * Math.PI / 180;
  const x = 150 + radius * Math.cos(rad);
  const y = 150 + radius * Math.sin(rad);

  dot.style.left = `${x}px`;
  dot.style.top = `${y}px`;
}

updateClock();