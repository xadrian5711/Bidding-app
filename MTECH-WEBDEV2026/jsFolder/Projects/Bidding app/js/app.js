// 1.select elementS
const inputBid1 = document.getElementById('bid1');
const inputBid2 = document.getElementById('bid2');

const displayBid1 = document.getElementById('display-bid1');
const displayBid2 = document.getElementById('display-bid2');
const winnerText = document.getElementById('winner-text');
const historyLog = document.getElementById('history-log');

const btnBid1 = document.querySelectorAll('button')[0]; // First "Place Bid"
const btnBid2 = document.querySelectorAll('button')[1]; // Second "Place Bid"
const btnClear = document.querySelector('.clear-btn');

// 2. Load data on startup
window.onload =() => {
    const savedBids = JSON.parse(localStorage.getItem('bidHistory'));
    const savedHistory = JSON.parse(localStorage.getItem('fullHistory')) || [];

    if (savedBids) {
        displayBid1.innerText = savedBids.bid1;
        displayBid2.innerText = savedBids.bid2;
        updateWinner();
    }

    renderHistory(savedHistory);
};

function renderHistory(historyArray){
    historyLog.innerHTML = "";
    historyArray.forEach(entry => {
        const p = document.createElement('p');
        p.innerText = entry;
        historyLog.prepend(p);
    });
}

function addToHistory (bidderName, amount) {
    const history = JSON.parse(localStorage.getItem('fullHistory')) || [];
    const entry = `${bidderName} bid $${amount}`;
    history.push(entry);

    localStorage.setItem(`fullHistory`, JSON.stringify(history));
    renderHistory(history);

}

// save data
function saveBids() {
    const bidsToSave = {
        bid1: displayBid1.innerText,
        bid2: displayBid2.innerText
    };
    localStorage.setItem('bidHistory', JSON.stringify(bidsToSave));
}

// place bid logic and saves it
function handleBid(bidderNum) {
    const input = document.getElementById(`bid${bidderNum}`);
    const display = document.getElementById(`display-bid${bidderNum}`);

    if (input.value !== "") {
        display.innerText = input.value;
        input.value = "";
        updateWinner();
        saveBids();
    }
}

// clear bids wipes storage 
document.querySelector('.clear-btn').addEventListener('click', () => {
    localStorage.removeItem('bidHistory');
    displayBid1.innerText = "0";
    displayBid2.innerText = "0";
    winnerText.innerText = "No Bids Yet"
})

// decides who wins comparison
function updateWinner() {
    const val1 = parseFloat(displayBid1.innerText) || 0;
    const val2 = parseFloat(displayBid2.innerText) || 0;

    if (val1 > val2) {
        winnerText.innerText = `bidder1 - $${val1}`;
    } else if (val2 > val1) {
        winnerText.innerText = `bidder2 - $${val2}`;
    } else {
        winnerText.innerText = "It's a tie! - $" + val1;
    }
}

// 3. Event Listeners for buttons
btnBid1.addEventListener('click', () => {
    if (inputBid1.value !== "") {
        const amount = inputBid1.value;
        displayBid1.innerText = amount;

        addToHistory("Bidder 1", amount);
        inputBid1.value = ""; // Clear input after submittng
        updateWinner();
        saveBids();
    }
});

btnBid2.addEventListener('click', () => {
    if (inputBid2.value !== "") {
        const amount = inputBid2.value;
        displayBid2.innerText = amount;


        addToHistory("Bidder 2", amount);
        inputBid2.value = ""; // Clear input after submitting
        updateWinner();
        saveBids();
    }
});

btnClear.addEventListener('click', () => {
    localStorage.removeItem('bidHistory');
    localStorage.removeItem('fullHistory'); // <--- Clear history too
    displayBid1.innerText = "0";
    displayBid2.innerText = "0";
    historyLog.innerHTML = "";
    winnerText.innerText = "No bids yet";
});