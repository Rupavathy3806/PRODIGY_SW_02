let timer;
let isRunning = false;
let [hours, minutes, seconds] = [0, 0, 0];

const timeDisplay = document.getElementById('time');
const startStopBtn = document.getElementById('startStop');
const resetBtn = document.getElementById('reset');
const lapBtn = document.getElementById('lap');
const lapsList = document.getElementById('laps');

function updateTime() {
    seconds++;
    if (seconds === 60) {
        seconds = 0;
        minutes++;
    }
    if (minutes === 60) {
        minutes = 0;
        hours++;
    }
    timeDisplay.textContent = 
        `${hours.toString().padStart(2,'0')}:${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`;
}

startStopBtn.addEventListener('click', () => {
    if (!isRunning) {
        timer = setInterval(updateTime, 1000);
        startStopBtn.textContent = 'Pause';
        isRunning = true;
    } else {
        clearInterval(timer);
        startStopBtn.textContent = 'Start';
        isRunning = false;
    }
});

resetBtn.addEventListener('click', () => {
    clearInterval(timer);
    [hours, minutes, seconds] = [0, 0, 0];
    timeDisplay.textContent = '00:00:00';
    lapsList.innerHTML = '';
    startStopBtn.textContent = 'Start';
    isRunning = false;
});

lapBtn.addEventListener('click', () => {
    if (hours !== 0 || minutes !== 0 || seconds !== 0) {
        const lapTime = `${hours.toString().padStart(2,'0')}:${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`;
        const li = document.createElement('li');
        li.textContent = lapTime;
        lapsList.appendChild(li);
    }
});
