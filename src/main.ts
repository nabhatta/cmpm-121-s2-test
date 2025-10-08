import exampleIconUrl from "./noun-paperclip-7598668-00449F.png";
import "./style.css";

document.body.innerHTML = `
  <p>Example image asset: <img src="${exampleIconUrl}" class="icon" /></p>
`;
console.log("hello!");
const button = document.createElement("button");
// let counter = 0;
button.textContent = "💜";
button.id = "clicker";
document.body.append(button);

// addEventListener("click", () => {
//   counter++;
//   document.getElementById("counter")!.textContent = counter.toString();
//   console.log("Button clicked", counter);
// });
