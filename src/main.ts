import exampleIconUrl from "./noun-paperclip-7598668-00449F.png";
import "./style.css";

document.body.innerHTML = `
  <p>Example image asset: <img src="${exampleIconUrl}" class="icon" /></p>
`;
console.log("hello!");

const counterDiv: HTMLDivElement = document.createElement("div");
let counter: number = 0;
counterDiv.textContent = `${counter} cookies`;
document.body.append(counterDiv);

const button = document.createElement("button");
button.textContent = "💜";
button.id = "clicker";
document.body.append(button);

addEventListener("click", () => {
  counter++;
  counterDiv.textContent = `${counter} cookies`;
  console.log("Button clicked", counter);
});

let lastTime: number | null = null;

function animate(now: number) {
  if (lastTime !== null) {
    const dt = (now - lastTime) / 1000; // seconds since last frame
    counter += dt; // grows by 1 per second
    counterDiv.textContent = `${counter.toFixed(2)} cookies`;
  }
  lastTime = now;
  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
