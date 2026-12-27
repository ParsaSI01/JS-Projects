const weight = Number(prompt('Please Enter Your Weight (Kilograms): '));
const height = Number(prompt('Please Enter Your Height (Centimeters): ')) / 100;
const gender = prompt('Please Enter Your Gender (Male | Female): ');

const BMI = weight / height ** 2;

if (gender === 'Male') {
    if (BMI >= 18 && BMI <= 25) {
        window.alert(`Your BMI is ${BMI.toFixed(2)}.\n\nYour BMI is within the healthy range.`);
    }
    else if (BMI < 18) {
        window.alert(`Your BMI is ${BMI.toFixed(2)}.\n\nYour BMI is below the healthy range.`);
    }
    else {
        window.alert(`Your BMI is ${BMI.toFixed(2)}.\n\nYour BMI is above the healthy range.`);
    }
}
else if (gender === 'Female') {
    if (BMI >= 20 && BMI <= 28) {
        window.alert(`Your BMI is ${BMI.toFixed(2)}.\n\nYour BMI is within the healthy range.`);
    }
    else if (BMI < 20) {
        window.alert(`Your BMI is ${BMI.toFixed(2)}.\n\nYour BMI is below the healthy range.`);
    }
    else {
        window.alert(`Your BMI is ${BMI.toFixed(2)}.\n\nYour BMI is above the healthy range.`);
    }
}
else {
    window.alert('Invalid gender. Please enter Male or Female.');
}
