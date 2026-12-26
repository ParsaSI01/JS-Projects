const number1 = Number(window.prompt('Please Enter The First Number: '));
const number2 = Number(window.prompt('Please Enter The Second Number: '));

const addition = number1 + number2;
console.log(`${number1} + ${number2} = ${addition}`);
window.alert(`${number1} + ${number2} = ${addition}`);


const subtraction = number1 - number2;
console.log(`${number1} - ${number2} = ${subtraction}`);
window.alert(`${number1} - ${number2} = ${subtraction}`);


const multiplication = number1 * number2;
console.log(`${number1} * ${number2} = ${multiplication}`);
window.alert(`${number1} * ${number2} = ${multiplication}`);


const division = (number1 / number2).toFixed(3);
console.log(`${number1} / ${number2} = ${division}`);
window.alert(`${number1} / ${number2} = ${division}`);
