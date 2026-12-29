const person = {};

person.name = window.prompt('Please Enter Your Name: ');
person.age = Number(window.prompt('Please Enter Your Age: '));
person.city = window.prompt('Please Enter Your City: ');
person.hobbies = window.prompt('Please Enter 3 Of Your Hobbies (Separated By Commas): ').split(',');

console.log(person);
window.alert(JSON.stringify(person, null, 4));

const info =

`

Submitted Info:

Name: ${person.name}
Age: ${person.age}
city: ${person.city}
hobbies: ${person.hobbies}





`
