const secretNumber = Math.ceil(Math.random() * 10);
const maxAttempts = 5;

let hasWon = false;

for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const input = prompt(`Guess the magic number (1–10). Attempt ${attempt} of ${maxAttempts}:`);

    if (input === null) {
        alert('You cancelled the game!');
        break;
    }

    if (input.trim() === '') {
        alert('Please enter a number.');
        attempt--;
        continue;
    }

    const guess = Number(input);

    if (!Number.isInteger(guess) || guess < 1 || guess > 10) {
        alert('Please enter a whole number between 1 and 10.');
        attempt--;
        continue;
    }

    if (guess === secretNumber) {
        alert('Congratulations! You guessed the correct number! 🎉');
        hasWon = true;
        break;
    }

    if (attempt === maxAttempts) {
        alert(`Game over! The magic number was ${secretNumber}.`);
    } else {
        alert(`Incorrect! Try again. ${maxAttempts - attempt} attempts remaining.`);
    }
}
