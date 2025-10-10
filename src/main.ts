import exampleIconUrl from "./noun-paperclip-7598668-00449F.png";
import "./style.css";

document.body.innerHTML = `
  <p>Example image asset: <img src="${exampleIconUrl}" class="icon" /></p>
`;
console.log("hello!");

const counterDiv: HTMLDivElement = document.createElement("div");
let counter: number = 0;
let growthRate: number = 0;
counterDiv.textContent = `${counter} cookies`;
document.body.append(counterDiv);

const button = document.createElement("button");
button.textContent = "💜";
button.id = "clicker";
document.body.append(button);

const buyButton = document.createElement("button");
buyButton.textContent = "Buy +1/sec (10 cookies)";
buyButton.id = "buy";
buyButton.disabled = true;
document.body.append(buyButton);

addEventListener("click", (e) => {
  const target = e.target as HTMLElement | null;
  if (target?.id == "clicker") {
    counter += 1;
    counterDiv.textContent = `${counter.toFixed(2)} cookies`;
    buyButton.disabled = counter < 10;
    console.log("Button clicked", counter);
  }

  if (target?.id === "buy") {
    // prevent the global click from also counting as a main click
    e.stopPropagation();

    if (counter >= 10) {
      counter -= 10;
      growthRate += 1; // each purchase adds +1 unit/second
      counterDiv.textContent = `${counter.toFixed(2)} cookies`;
      buyButton.disabled = counter < 10;
      console.log("Purchased! New growthRate:", growthRate);
    }
  }
});

let lastTime: number | null = null;

function animate(now: number) {
  if (lastTime !== null) {
    const dt = (now - lastTime) / 1000; // seconds since last frame

    if (growthRate > 0) {
      counter += growthRate * dt; // grows by 1 per second
    }
    counterDiv.textContent = `${counter.toFixed(2)} cookies`;
    buyButton.disabled = counter < 10;
  }
  lastTime = now;
  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
