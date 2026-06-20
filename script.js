const buttons = document.querySelectorAll('.calc-button');
const equationText = document.querySelector('.answer-text');
const clearButton = document.querySelector('.button-clear');

let equation = '';

buttons.forEach((button) => {
    button.addEventListener('click', () => {
        if (button.className.includes('9')) {
            equation += '9'
            equationText.innerHTML = equation;
        } else if (button.className.includes('8')) {
            equation += '8'
            equationText.innerHTML = equation;
        } else if (button.className.includes('7')) {
            equation += '7'
            equationText.innerHTML = equation;
        } else if (button.className.includes('6')) {
            equation += '6'
            equationText.innerHTML = equation;
        } else if (button.className.includes('5')) {
            equation += '5'
            equationText.innerHTML = equation;
        } else if (button.className.includes('4')) {
            equation += '4'
            equationText.innerHTML = equation;
        } else if (button.className.includes('3')) {
            equation += '3'
            equationText.innerHTML = equation;
        } else if (button.className.includes('2')) {
            equation += '2'
            equationText.innerHTML = equation;
        } else if (button.className.includes('1')) {
            equation += '1'
            equationText.innerHTML = equation;
        } else if (button.className.includes('0')) {
            equation += '0'
            equationText.innerHTML = equation;
        } else if (button.className.includes('divide')) {
            equation += ' / '
            equationText.innerHTML = equation;
        } else if (button.className.includes('multiply')) {
            equation += ' * '
            equationText.innerHTML = equation;
        } else if (button.className.includes('subtract')) {
            equation += ' - '
            equationText.innerHTML = equation;
        } else if (button.className.includes('add')) {
            equation += ' + '
            equationText.innerHTML = equation;
        } else if (button.className.includes('dot')) {
            equation += '.'
            equationText.innerHTML = equation;
        }
         else if (button.className.includes('equals')) {
            equation = math.evaluate(equation);
            equationText.innerHTML = equation;
        }
    });
});

clearButton.addEventListener('click', () => {
    equation = ''
    equationText.innerHTML = equation;
});