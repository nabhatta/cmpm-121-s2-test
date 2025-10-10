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

setInterval(() => {
  counter++;
  counterDiv.textContent = `${counter} cookies`;
  console.log("Auto increment", counter);
}, 1000);
