let hour = 0, miniute = 0, seconds = 0;
let counting = false;
let timer;

const display = document.getElementById("display");
const startButn = document.getElementById("startbutton");
const stopButn = document.getElementById("stopbutton");
const resetBtn  =   document.getElementById("resetbutton");

function updateDisplay(){
    const h = hour < 10? '0'+ hour: hour;
    const m = miniute < 10? '0' + miniute:miniute;
    const s = seconds < 10? '0'+ seconds: seconds;
    display.textContent = `${h}:${m}:${s}`;
}

function startTimer(){
    if(counting === false){
      timer = setInterval(()=>{
        seconds++;
        if(seconds === 60){
            seconds = 0;
            miniute = miniute + 1;
        }
        if(miniute === 60){
            miniute = 0;
            hour = hour + 1;
}
updateDisplay()

        }, 1000)
        counting = true;

    }
}

function stopTimer() {
    clearInterval(timer);
    counting = false;
}

function resetTimer(){
    stopTimer();
    hour = 0;
    miniute = 0;
    seconds = 0;
    updateDisplay();
}

startButn.addEventListener('click', startTimer);
stopButn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);

//.updateDisplay();