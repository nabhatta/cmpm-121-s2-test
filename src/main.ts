import exampleIconUrl from "./noun-paperclip-7598668-00449F.png";
import "./style.css";

document.body.innerHTML = `
  <p>Example image asset: <img src="${exampleIconUrl}" class="icon" /></p>
`;
console.log("hello!");

const NAME_A = "Tulips 🌷";
const NAME_B = "Roses 🌹";
const NAME_C = "Sunflowers 🌻";
const UNIT = "Blooms";

const counterDiv = document.createElement("div");
const rateDiv = document.createElement("div");
const itemDiv = document.createElement("div");

let counter: number = 0;
let growthRate: number = 0;
let countA = 0, countB = 0, countC = 0;

let costA = 10;
let costB = 100;
let costC = 1000;

counterDiv.textContent = `0 ${UNIT}`;
rateDiv.textContent = `0 ${UNIT}/sec`;
itemDiv.textContent = `${NAME_A}: 0 | ${NAME_B}: 0 | ${NAME_C}: 0`;
document.body.append(counterDiv, rateDiv, itemDiv);

const button = document.createElement("button");
button.textContent = "🌸";
button.id = "clicker";
button.classList.add("big-clicker");
document.body.append(button);

const buyButtonA = document.createElement("button");
// buyButtonA.textContent = "Buy A (10 cookies, +0.1/sec)";
buyButtonA.disabled = true;
document.body.append(buyButtonA);

const buyButtonB = document.createElement("button");
// buyButtonB.textContent = "Buy B (100 cookies, +2/sec)";
buyButtonB.disabled = true;
document.body.append(buyButtonB);

const buyButtonC = document.createElement("button");
// buyButtonC.textContent = "Buy C (1000 cookies, +50/sec)";
buyButtonC.disabled = true;
document.body.append(buyButtonC);

function updateButtonLabels() {
  buyButtonA.textContent = `Buy ${NAME_A} (${
    costA.toFixed(2)
  } ${UNIT}, +0.1 ${UNIT}/sec)`;
  buyButtonB.textContent = `Buy ${NAME_B} (${
    costB.toFixed(2)
  } ${UNIT}, +2 ${UNIT}/sec)`;
  buyButtonC.textContent = `Buy ${NAME_C} (${
    costC.toFixed(2)
  } ${UNIT}, +50 ${UNIT}/sec)`;
}

updateButtonLabels();

addEventListener("click", (e) => {
  const target = e.target as HTMLElement | null;
  if (target?.id === "clicker") {
    counter += 1;
  }
  if (target === buyButtonA && counter >= costA) {
    counter -= costA;
    growthRate += 0.1;
    countA++;
    costA *= 1.15;
  }
  if (target === buyButtonB && counter >= costB) {
    counter -= costB;
    growthRate += 2.0;
    countB++;
    costB *= 1.15;
  }
  if (target === buyButtonC && counter >= costC) {
    counter -= costC;
    growthRate += 50;
    countC++;
    costC *= 1.15;
  }

  counterDiv.textContent = `${counter.toFixed(2)} ${UNIT}`;
  rateDiv.textContent = `${growthRate.toFixed(2)} ${UNIT}/sec`;
  itemDiv.textContent =
    `${NAME_A}: ${countA} | ${NAME_B}: ${countB} | ${NAME_C}: ${countC}`;
  updateButtonLabels();

  buyButtonA.disabled = counter < costA;
  buyButtonB.disabled = counter < costB;
  buyButtonC.disabled = counter < costC;
});

let lastTime: number | null = null;

function animate(now: number) {
  if (lastTime !== null) {
    const dt = (now - lastTime) / 1000;
    counter += growthRate * dt;

    counterDiv.textContent = `${counter.toFixed(2)} ${UNIT}`;
    rateDiv.textContent = `${growthRate.toFixed(2)} ${UNIT}/sec`;
    itemDiv.textContent =
      `${NAME_A}: ${countA} | ${NAME_B}: ${countB} | ${NAME_C}: ${countC}`;
    updateButtonLabels();

    buyButtonA.disabled = counter < costA;
    buyButtonB.disabled = counter < costB;
    buyButtonC.disabled = counter < costC;
  }
  lastTime = now;
  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
