let number = Number(window.prompt('Please Enter A Number Between 1 And 10:'));

switch (number) {
    case 1:
    case 3:
    case 5:
    case 7:
    case 9:
        window.alert('The Entered Number Is Odd!');
        break;

    case 2:
    case 4:
    case 6:
    case 9:
    case 10:
        window.alert('The Entered Number Is Even!');
        break;

    case 0:
        window.alert('The Entered Number Is 0!');

    default:
        window.alert('Invalid Number');
        break;
}

function isOdd(num) {
    return num % 2 !== 0;
}

function isEven(num) {
    return num % 2 === 0;
}
