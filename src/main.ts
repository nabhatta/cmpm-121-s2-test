import exampleIconUrl from "./noun-paperclip-7598668-00449F.png";
import "./style.css";

document.body.innerHTML = `
  <p>Example image asset: <img src="${exampleIconUrl}" class="icon" /></p>
`;
console.log("hello!");

const counterDiv = document.createElement("div");
const rateDiv = document.createElement("div");
const itemDiv = document.createElement("div");

let counter: number = 0;
let growthRate: number = 0;
let countA = 0, countB = 0, countC = 0;

counterDiv.textContent = `0 cookies`;
rateDiv.textContent = `0 cookies/sec`;
itemDiv.textContent = `A: 0 | B: 0 | C: 0`;
document.body.append(counterDiv, rateDiv, itemDiv);

const button = document.createElement("button");
button.textContent = "💜";
button.id = "clicker";
document.body.append(button);

const buyButtonA = document.createElement("button");
buyButtonA.textContent = "Buy A (10 cookies, +0.1/sec)";
buyButtonA.disabled = true;
document.body.append(buyButtonA);

const buyButtonB = document.createElement("button");
buyButtonB.textContent = "Buy B (100 cookies, +2/sec)";
buyButtonB.disabled = true;
document.body.append(buyButtonB);

const buyButtonC = document.createElement("button");
buyButtonC.textContent = "Buy C (1000 cookies, +50/sec)";
buyButtonC.disabled = true;
document.body.append(buyButtonC);

addEventListener("click", (e) => {
  const target = e.target as HTMLElement | null;
  if (target?.id == "clicker") {
    counter += 1;
  }
  if (target?.id === "clicker") {
    counter += 1;
  }
  if (target === buyButtonA && counter >= 10) {
    counter -= 10;
    growthRate += 0.1;
    countA++;
  }
  if (target === buyButtonB && counter >= 100) {
    counter -= 100;
    growthRate += 2.0;
    countB++;
  }
  if (target === buyButtonC && counter >= 1000) {
    counter -= 1000;
    growthRate += 50;
    countC++;
  }

  counterDiv.textContent = `${counter.toFixed(2)} cookies`;
  rateDiv.textContent = `${growthRate.toFixed(2)} cookies/sec`;
  itemDiv.textContent = `A: ${countA} | B: ${countB} | C: ${countC}`;

  buyButtonA.disabled = counter < 10;
  buyButtonA.disabled = counter < 100;
  buyButtonC.disabled = counter < 1000;
});

let lastTime: number | null = null;

function animate(now: number) {
  if (lastTime !== null) {
    const dt = (now - lastTime) / 1000;
    counter += growthRate * dt;
    counterDiv.textContent = `${counter.toFixed(2)} cookies`;
    rateDiv.textContent = `${growthRate.toFixed(2)} cookies/sec`;
    itemDiv.textContent = `A: ${countA} | B: ${countB} | C: ${countC}`;
    buyButtonA.disabled = counter < 10;
    buyButtonB.disabled = counter < 100;
    buyButtonC.disabled = counter < 1000;
  }
  lastTime = now;
  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
