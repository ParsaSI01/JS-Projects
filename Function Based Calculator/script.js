const operators = {
    addition: '+',
    subtraction: '-',
    multiplication: '*',
    division: '/',
};

const number1 = Number(window.prompt('Please Enter The First Number: '));
const number2 = Number(window.prompt('Please Enter The Second Number: '));
const operator = window.prompt(`Please Select An Operator (${Object.values(operators).join(', ')}): `);

function calculate(num1, num2, operator) {
    let result;

    switch (operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if (num2 === 0) return 'Cannot Divide By Zero';
            result = num1 / num2;
            break;
        default:
            return 'Invalid Operator';
    }

    return `${num1} ${operator} ${num2} = ${result}`;
}

const result = calculate(number1, number2, operator);

console.log(result);
window.alert(result);
