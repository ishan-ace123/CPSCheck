let clicks = 0;
let timeLeft = 10;
let timerActive = false;
let interval;

const clickArea = document.getElementById('click-area');
const timerDisplay = document.getElementById('timer');
const scoreDisplay = document.getElementById('score');
const resultDisplay = document.getElementById('result');
const resetBtn = document.getElementById('reset-btn');

clickArea.addEventListener('click', () => {
    if (timeLeft <= 0) return;

    // Start timer on first click
    if (!timerActive) {
        startTimer();
        timerActive = true;
        clickArea.innerText = "KEEP CLICKING!";
    }

    clicks++;
    scoreDisplay.innerText = clicks;
});

function startTimer() {
    interval = setInterval(() => {
        timeLeft--;
        timerDisplay.innerText = timeLeft;

        if (timeLeft === 0) {
            clearInterval(interval);
            endGame();
        }
    }, 1000);
}

function endGame() {
    const cps = (clicks / 10).toFixed(2);
    clickArea.innerText = "TIME'S UP!";
    resultDisplay.innerText = `Your Score: ${cps} CPS`;
}

resetBtn.addEventListener('click', () => {
    // Reset all variables and UI
    clearInterval(interval);
    clicks = 0;
    timeLeft = 10;
    timerActive = false;
    scoreDisplay.innerText = "0";
    timerDisplay.innerText = "10";
    resultDisplay.innerText = "";
    clickArea.innerText = "CLICK HERE TO START";
});