// CMPM 121 Smelly Code Activity

let counterValue = 0;

// These constants are for button IDs and heading text
const incrementID = "increment", counterID = "counter";
const headerText = "CMPM 121 Project";

document.body.innerHTML = `
    <h1>${headerText}</h1>
    <p>Counter: <span id="${counterID}">0</span></p>
    <button id="${incrementID}">Click Me!</button>
    <button id="dec">Decrement</button>
    <button id="reset">Reset</button>
  `;

const incrementButton = document.getElementById(incrementID);
const decrementButton = document.getElementById("dec");
const resetButton = document.getElementById("reset");
const counterElement = document.getElementById(counterID);

function setupButtons() {
  incrementButton!.addEventListener("click", () => {
    counterValue++;
    updateUI();
  });

  decrementButton!.addEventListener("click", () => {
    counterValue--;
    updateUI();
  });

  resetButton!.addEventListener("click", () => {
    counterValue = 0;
    updateUI();
  });
}

function updateUI() {
  counterElement!.innerHTML = `${counterValue}`;
  document.title = "Clicked " + counterValue;
  document.body.style.backgroundColor = counterValue % 2 ? "pink" : "lightblue";
}

setupButtons();
