document.addEventListener('DOMContentLoaded', () => {
    let secretNumber;
    let guesses = 0;
    const maxGuesses = 5; // The user now has 5 tries

    const guessInput = document.getElementById('guessInput');
    const submitBtn = document.getElementById('submitGuess');
    const messageEl = document.getElementById('message');
    const newGameBtn = document.getElementById('newGameBtn');
    const triesContainer = document.getElementById('tries-container');

    function startGame() {
        secretNumber = Math.floor(Math.random() * 100) + 1;
        guesses = 0;
        messageEl.textContent = '';
        messageEl.style.color = '';
        guessInput.value = '';
        submitBtn.disabled = false;
        guessInput.disabled = false;
        newGameBtn.classList.add('hidden');
        updateTriesDisplay();
    }

    function checkGuess() {
        const userGuess = parseInt(guessInput.value);

        if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
            messageEl.textContent = 'Please enter a number between 1 and 100.';
            messageEl.style.color = '#82000a';
            return;
        }

        guesses++;
        updateTriesDisplay();

        if (userGuess === secretNumber) {
            messageEl.textContent = `You got it! The number was ${secretNumber}. It took you ${guesses} guesses.`;
            messageEl.style.color = '#fedc00'; // Success color (Modena Yellow)
            endGame();
        } else if (guesses >= maxGuesses) {
            messageEl.textContent = `Game over! You've used all your guesses. The number was ${secretNumber}.`;
            messageEl.style.color = '#82000a'; // Failure color (Rosso Mugello)
            endGame();
        } else if (userGuess < secretNumber) {
            messageEl.textContent = `Too low! You have ${maxGuesses - guesses} guesses left.`;
            messageEl.style.color = '#82000a';
        } else {
            messageEl.textContent = `Too high! You have ${maxGuesses - guesses} guesses left.`;
            messageEl.style.color = '#82000a';
        }
    }

    function endGame() {
        submitBtn.disabled = true;
        guessInput.disabled = true;
        newGameBtn.classList.remove('hidden');
    }

    function updateTriesDisplay() {
        triesContainer.innerHTML = '';
        const triesLeft = maxGuesses - guesses;
        for (let i = 0; i < maxGuesses; i++) {
            const tryIndicator = document.createElement('div');
            tryIndicator.classList.add('try-indicator');
            if (i < triesLeft) {
                tryIndicator.classList.add('active');
            }
            triesContainer.appendChild(tryIndicator);
        }
    }

    submitBtn.addEventListener('click', checkGuess);
    newGameBtn.addEventListener('click', startGame);

    startGame();
});