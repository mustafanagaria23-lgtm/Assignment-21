let secretNumber = Math.floor(Math.random() * 50) + 1;
// let secretNumber = 22; // For testing purposes, you can set a fixed number
let attempts = 5;
let count = 0;
let guess = 0;
while (guess !== secretNumber && attempts > 0) {
        guess = parseInt(prompt(`Guess the number between 1 and 50 (You Have Only ${attempts} attempts):`));
        count++;
        if (guess === secretNumber) {
                alert(`Congratulations! You've guessed the number ${secretNumber} in ${count} attempts.`);
        } else if (guess < secretNumber) {
                alert("Too low! Try again.");
        } else {
                alert("Too high! Try again.");
        }
        attempts--;
        console.log(`Attempt ${count}: Guessed ${guess}, Attempts left: ${attempts}`);
}
console.log(`   Game Over! The secret number was ${secretNumber}. Total attempts: ${count}`);