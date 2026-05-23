// --- CALCULATOR FUNCTIONALITY ---
const calcDisplay = document.getElementById('calc-display');

function press(value) {
    calcDisplay.value += value;
}

function clearCalc() {
    calcDisplay.value = '';
}

function calculate() {
    try {
        // স্ক্রিনে থাকা হিসাবটি সম্পন্ন করবে
        if (calcDisplay.value !== '') {
            calcDisplay.value = eval(calcDisplay.value);
        }
    } catch (error) {
        calcDisplay.value = 'Error';
    }
}

// --- TIMER FUNCTIONALITY ---
let timerInterval;
let secondsLeft = 0;
const timerDisplay = document.getElementById('timer-display');
const timerInput = document.getElementById('timer-input');

function startTimer() {
    // আগের কোনো টাইমার চালু থাকলে বন্ধ করবে
    clearInterval(timerInterval);
    
    // যদি একদম নতুন করে শুরু হয় এবং ইনপুটে ভ্যালু থাকে
    if (secondsLeft === 0 && timerInput.value !== '') {
        secondsLeft = parseInt(timerInput.value);
    }
    
    if (secondsLeft <= 0) return;
    
    timerDisplay.textContent = secondsLeft;
    
    timerInterval = setInterval(() => {
        secondsLeft--;
        timerDisplay.textContent = secondsLeft;
        
        if (secondsLeft <= 0) {
            clearInterval(timerInterval);
            timerDisplay.textContent = '0';
            alert('Time is up!');
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

function resetTimer() {
    clearInterval(timerInterval);
    secondsLeft = 0;
    timerDisplay.textContent = '0';
    timerInput.value = '';
}