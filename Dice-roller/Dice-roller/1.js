
const buttonEL = document.getElementById("roll-button");
const diceEL = document.getElementById("dice");
const RollHistoryEl = document.getElementById("history"); // Make sure ID is lowercase in HTML

let HistoryList = [];

function rollDice() {
    const rollResult = Math.floor(Math.random() * 6) + 1;
    const diceFace = getDiceFace(rollResult);
    diceEL.innerHTML = diceFace;
    HistoryList.push(rollResult);
    updateRollHistory();
}

function updateRollHistory() {
    RollHistoryEl.innerHTML = "";
    for (let i = 0; i < HistoryList.length; i++) {
        const listItem = document.createElement("li");
        listItem.innerHTML = `Roll ${i + 1}: <span>${getDiceFace(HistoryList[i])}</span>`;
        RollHistoryEl.appendChild(listItem);
    }
}

function getDiceFace(rollResult) {
    switch (rollResult) {
        case 1: return "&#9856;";
        case 2: return "&#9857;";
        case 3: return "&#9858;";
        case 4: return "&#9859;";
        case 5: return "&#9860;";
        case 6: return "&#9861;";
        default: return "";
    }
}

buttonEL.addEventListener("click", () => {
    // Reset animation
    diceEL.classList.remove("roll-animation");
    void diceEL.offsetWidth; // Force reflow
    diceEL.classList.add("roll-animation");

    // Roll dice after animation
    setTimeout(() => {
        rollDice();
    }, 1000);
});
