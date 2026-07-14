function handleGuess(letter, button) {
    button.disabled = true;
    const oldWordIndex = game.currentWordIndex;
    const oldAttempts = game.attemptsLeft;
    const accepted = game.makeGuess(letter);
    if (!accepted) {
        return;
    }
    const wordChanged = oldWordIndex !== game.currentWordIndex;
    const wasWrong = game.attemptsLeft < oldAttempts;
    if (wasWrong) {
    animateWrongGuess();
    playWrongSound();
} else {
    animateCorrectGuess();
    playCorrectSound();
}
    if (game.lastWordResult === "good") {
        startPinata();
    }
    displayWord();
    displayAttempts();
    displayGuesses();
    displayStars();
    updateHangmanDrawing();
    displayWordResult();
    if (game.gameOver) {
        setTimeout(() => {
            showResult();
        }, 1000);
        return;
    }
    if (wordChanged) {
        showLoader();
        setTimeout(() => {
            hideLoader();
            renderKeyboard();
            displayWord();
            displayAttempts();
            displayGuesses();
            updateHangmanDrawing();
            displayWordResult();
        }, 1000);
    }
}
function renderLevels() {
    const container = document.querySelector("#levelsContainer");

    container.innerHTML = "";

    game.levels.forEach(level => {
        const icon = level.unlocked ? "🔓" : "🔒";
        container.innerHTML += `
            <button
                class="levelBtn"
                data-id="${level.id}"
                ${!level.unlocked ? "disabled" : ""}>
                ${icon} Level ${level.id}
            </button>
        `;
    });
    document.querySelectorAll(".levelBtn").forEach(button => {
        button.addEventListener("click", () => {const id = Number(button.dataset.id);
            game.selectLevel(id);
            showDifficulty();
        });
    });
}
function renderDifficulty() {
    const container = document.querySelector("#difficultyContainer");
    container.innerHTML = "";

    if (!game.currentLevel) {
        container.innerHTML = "<p>No level selected</p>";
        return;
    }

    game.currentLevel.difficulties.forEach(diff => {
        container.innerHTML += `
            <button
                class="difficultyBtn"
                data-difficulty="${diff}">
                ${diff}
            </button>
        `;
    });

    document.querySelectorAll(".difficultyBtn").forEach(button => {
        button.addEventListener("click", () => {
            const difficulty = button.dataset.difficulty;

            game.chooseDifficulty(difficulty);

            renderKeyboard();
            showGame();
        });
    });
}

function renderKeyboard() {
    const keyboard = document.querySelector("#keyboard");

    keyboard.innerHTML = "";

    const alphabet = "abcdefghijklmnopqrstuvwxyz";

    alphabet.split("").forEach(letter => {
        keyboard.innerHTML += `
            <button
                class="letterBtn"
                data-letter="${letter}">
                ${letter.toUpperCase()}
            </button>
        `;
    });

    document.querySelectorAll(".letterBtn").forEach(button => {
        button.addEventListener("click", () => {
            const letter = button.dataset.letter;

            handleGuess(letter, button);
        });
    });
}

function displayWord() {
    document.querySelector("#word").textContent = game.displayWord();
}

function displayAttempts() {
    const hearts = "❤️ ".repeat(game.attemptsLeft);
    const lost = "🖤 ".repeat(game.maxAttempts - game.attemptsLeft);

    document.querySelector("#attempts").textContent = `Attempts: ${hearts}${lost}`;
}

function displayGuesses() {
    document.querySelector("#guesses").textContent =
        `Guesses: ${game.guesses.join(" ")}`;
}

function displayStars() {
    document.querySelector("#stars").textContent =
        "⭐".repeat(game.stars);
}

function hideAllScreens() {
    document.querySelector("#homeScreen").classList.add("hidden");
    document.querySelector("#levelScreen").classList.add("hidden");
    document.querySelector("#difficultyScreen").classList.add("hidden");
    document.querySelector("#gameScreen").classList.add("hidden");
    document.querySelector("#resultScreen").classList.add("hidden");
}

function showHome() {
    hideAllScreens();
    document.querySelector("#homeScreen").classList.remove("hidden");
}

function showLevels() {
    hideAllScreens();
    document.querySelector("#levelScreen").classList.remove("hidden");

    renderLevels();
}

function showDifficulty() {
    hideAllScreens();
    document.querySelector("#difficultyScreen").classList.remove("hidden");

    renderDifficulty();
}

function showGame() {
    hideAllScreens();
    document.querySelector("#gameScreen").classList.remove("hidden");

    displayWord();
    displayAttempts();
    displayGuesses();
    displayStars();
    updateHangmanDrawing();
    displayWordResult();
    hideLoader();
}

function showResult() {
    hideAllScreens();
    document.querySelector("#resultScreen").classList.remove("hidden");
    game.displayLevelResult();
    if (game.gameWon) {
    playWinSound();
    } else {
    playLoseSound();
}
    document.querySelector("#resultLevelsBtn").addEventListener("click", () => {
        showLevels();
    });
    document.querySelector("#resultHomeBtn").addEventListener("click", () => {
        showHome();
    });
}

const hangmanSteps = [
    "",

    `<div class="head"></div>`,

    `
    <div class="head"></div>
    <div class="body"></div>
    `,

    `
    <div class="head"></div>
    <div class="body"></div>
    <div class="left-arm"></div>
    `,

    `
    <div class="head"></div>
    <div class="body"></div>
    <div class="left-arm"></div>
    <div class="right-arm"></div>
    `,

    `
    <div class="head"></div>
    <div class="body"></div>
    <div class="left-arm"></div>
    <div class="right-arm"></div>
    <div class="left-leg"></div>
    `,

    `
    <div class="head"></div>
    <div class="body"></div>
    <div class="left-arm"></div>
    <div class="right-arm"></div>
    <div class="left-leg"></div>
    <div class="right-leg"></div>
    `
];

function updateHangmanDrawing() {
    const drawing = document.querySelector("#hangman");

    let step = game.maxAttempts - game.attemptsLeft;

    if (step < 0) {
        step = 0;
    }

    if (step >= hangmanSteps.length) {
        step = hangmanSteps.length - 1;
    }

    drawing.innerHTML = hangmanSteps[step];
}

document.querySelector("#playBtn").addEventListener("click", () => {
    showLevels();
});

document.querySelector("#homeBtn").addEventListener("click", () => {
    showHome();
});

document.querySelector("#restartBtn").addEventListener("click", () => {
    game.restart();
    showLevels();
});
function displayWordResult() {
    const wordResult = document.querySelector("#wordResult");
    if (!wordResult) return;
    wordResult.className = "";
    if (game.lastWordResult === "good") {
        wordResult.textContent = "Good!";
        wordResult.classList.add("good-result");
    } else if (game.lastWordResult === "ouch") {
        wordResult.textContent = `Ouch! The word was: ${game.lastWordAnswer}`;
        wordResult.classList.add("ouch-result");
    } else {
        wordResult.textContent = "";
    }
}
function showLoader() {
    document.querySelector("#loader").classList.remove("hidden");
}
function hideLoader() {
    document.querySelector("#loader").classList.add("hidden");
}