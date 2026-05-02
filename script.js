
let currentInput = '';
let currentOperation = '';
let previousInput = '';

const display = document.getElementById('display');

// let display;

// window.onload = function () {
//     display = document.getElementById('display');
// };

function pressNumber(num) {
    currentInput = currentInput + num; 
    // to get the full number like 56 instead of 5 and 6
    if(currentInput === ''){
    display.value = currentInput; 
    } else {
        display.value = previousInput  + ' ' + currentOperation + '' + currentInput;
    }
}

function chooseOperation(op){
    if (currentInput === '') return;
    previousInput = currentInput;
    currentInput = '';
    currentOperation = op;
    display.value = previousInput + ' ' + currentOperation;
}

function compute(){
    let a  = Number(previousInput);
    let b = Number(currentInput);
    let result = 0;

    if(currentOperation === '+') result = a + b;
    else if(currentOperation === '-') result = a - b;
    else if(currentOperation === '*') result = a * b;
    else if(currentOperation === '/') result = a / b;

   currentInput =  String(result);
   previousInput = '';
   currentOperation = '';

    display.value = currentInput;
}

function reset() {
    currentInput = '';
    previousInput = '';
    currentOperation = '';
    display.value = '';
}



