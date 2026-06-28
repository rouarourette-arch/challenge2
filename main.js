function createHangmanGame() {
    let game = {

        words: [
            "javascript",
            "computer",
            "science",
            "coding",
            "program"
        ],

        word: "",
        guesses: [],
        maxAttempts: 6,
        attemptsLeft: 6,
        currentState: [],
        difficulty: "",
        highestScore: Number(localStorage.getItem("highestScore")) || 0,
        wins: 0,
        losses: 0,
        timer: 60,
        interval: null,
        gamesPlayed: 0,
        bestTime: Number(localStorage.getItem("bestTime")) || 9999,

        drawings: [
`
 +---+
 |   |
 |
 |
 |
 |
=========
`,
`
 +---+
 |   |
 |   O
 |
 |
 |
=========
`,
`
 +---+
 |   |
 |   O
 |   |
 |
 |
=========
`,
`
 +---+
 |   |
 |   O
 |  /|
 |
 |
=========
`,
`
 +---+
 |   |
 |   O
 |  /|\\
 |
 |
=========
`,
`
 +---+
 |   |
 |   O
 |  /|\\
 |  /
 |
=========
`,
`
 +---+
 |   |
 |   O
 |  /|\\
 |  / \\
=========
`
        ],

        chooseRandomWord: function () {
            let random = Math.floor(Math.random() * this.words.length);

            this.word = this.words[random];
            this.guesses = [];
            this.attemptsLeft = this.maxAttempts;

            this.currentState = this.word
                .split("")
                .map(() => "_");
        },

        changeDifficulty: function (level) {

            this.difficulty = level;

            if (level == "easy") {
                this.words = ["cat", "dog", "sun", "book", "tree"];
            }
            else if (level == "medium") {
                this.words = ["science", "teacher", "library", "picture", "country"];
            }
            else {
                this.words = ["javascript", "programming", "communication", "architecture", "encyclopedia"];
            }

            this.chooseRandomWord();
        },

        displayWord: function () {
            return this.word
                .split("")
                .map(letter => this.guesses.includes(letter) ? letter : "_")
                .join(" ");
        },

        makeGuess: function (letter) {

            letter = letter.toLowerCase();

            if (letter.length != 1) return;
            if (!isNaN(letter)) return;

            if (this.guesses.includes(letter)) {
                alert("Letter already used!");
                return;
            }

            this.guesses.push(letter);

            if (this.word.includes(letter)) {

                this.currentState = this.word
                    .split("")
                    .map(l => this.guesses.includes(l) ? l : "_");

                correctSound.currentTime = 0;
                correctSound.play().catch(() => {});

            } else {

                this.attemptsLeft--;

                wrongSound.currentTime = 0;
                wrongSound.play().catch(() => {});
            }
        },

        isGameOver: function () {

            if (!this.displayWord().includes("_")) {

                clearInterval(this.interval);

                this.wins++;

                let score = this.attemptsLeft;

                if (score > this.highestScore) {
                    this.highestScore = score;
                    localStorage.setItem("highestScore", score);
                }

                this.gamesPlayed++;

                let usedTime = 60 - this.timer;

                if (usedTime < this.bestTime) {
                    this.bestTime = usedTime;
                    localStorage.setItem("bestTime", usedTime);
                }

                return "win";
            }

            if (this.attemptsLeft <= 0) {

                clearInterval(this.interval);

                this.losses++;
                this.gamesPlayed++;

                loseSound.currentTime = 0;
                loseSound.play().catch(() => {});

                return "lose";
            }

            return "";
        },

        startTimer: function () {

            clearInterval(this.interval);
            this.timer = 60;

            this.interval = setInterval(() => {

                this.timer--;

                updateScreen();

                if (this.timer <= 0) {

                    clearInterval(this.interval);

                    this.losses++;

                    loseSound.currentTime = 0;
                    loseSound.play().catch(() => {});

                    document.getElementById("message").innerHTML =
                        "⏰ Time is over!";

                    document.getElementById("guessBtn").disabled = true;
                }

            }, 1000);
        },

        giveHint: function () {

            for (let letter of this.word) {
                if (!this.guesses.includes(letter)) {
                    this.makeGuess(letter);
                    break;
                }
            }
        }
    };

    game.chooseRandomWord();
    return game;
}

let game = createHangmanGame();

// DOM Elements
const word = document.getElementById("word");
const drawing = document.getElementById("drawing");
const attempts = document.getElementById("attempts");
const timer = document.getElementById("timer");
const highScore = document.getElementById("highScore");
const wins = document.getElementById("wins");
const losses = document.getElementById("losses");
const usedLetters = document.getElementById("usedLetters");
const message = document.getElementById("message");
const input = document.getElementById("letter");
const guessBtn = document.getElementById("guessBtn");
const restartBtn = document.getElementById("restartBtn");
const hintBtn = document.getElementById("hintBtn");
const startBtn = document.getElementById("startBtn");
const difficulty = document.getElementById("difficulty");

const correctSound = document.getElementById("correctSound");
const wrongSound = document.getElementById("wrongSound");
const winSound = document.getElementById("winSound");
const loseSound = document.getElementById("loseSound");

const bar = document.getElementById("bar");
const gamesPlayed = document.getElementById("gamesPlayed");
const winRate = document.getElementById("winRate");
const themeBtn = document.getElementById("themeBtn");
const bestTime = document.getElementById("bestTime");

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let pieces = [];

// Update Screen
function updateScreen() {

    let percent = (game.attemptsLeft / game.maxAttempts) * 100;

    bar.style.width = percent + "%";

    if (percent <= 30) {
        bar.style.background = "red";
    } else if (percent <= 60) {
        bar.style.background = "orange";
    } else {
        bar.style.background = "green";
    }

    word.innerHTML = game.displayWord();

    drawing.innerHTML = game.drawings[game.maxAttempts - game.attemptsLeft];

    attempts.innerHTML = game.attemptsLeft;
    timer.innerHTML = game.timer;
    highScore.innerHTML = game.highestScore;
    wins.innerHTML = game.wins;
    losses.innerHTML = game.losses;

    usedLetters.innerHTML = game.guesses.join(" ");
    gamesPlayed.innerHTML = game.gamesPlayed;

    let rate = 0;
    if (game.gamesPlayed != 0) {
        rate = (game.wins / game.gamesPlayed) * 100;
    }

    if (game.bestTime == 9999) {
        bestTime.innerHTML = "--";
    } else {
        bestTime.innerHTML = game.bestTime;
    }

    winRate.innerHTML = rate.toFixed(1);
}

// Start Game
function startGame() {
    game.changeDifficulty(difficulty.value);
    game.startTimer();

    guessBtn.disabled = false;
    input.disabled = false;
    message.innerHTML = "";

    updateScreen();
}

// Finish Game
function finishGame(result) {

    if (result == "win") {
        message.innerHTML = "🎉 Congratulations! You Won!";
        guessBtn.disabled = true;
        input.disabled = true;
        winSound.currentTime = 0;
        winSound.play().catch(() => {});
        startConfetti();
    }

    else if (result == "lose") {
        message.innerHTML = "💀 You Lost! Word was : " + game.word;
        guessBtn.disabled = true;
        input.disabled = true;
    }
}

// Buttons
startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", startGame);

guessBtn.addEventListener("click", function () {

    let letter = input.value.trim().toLowerCase();
    if (letter == "") return;

    game.makeGuess(letter);
    updateScreen();

    let result = game.isGameOver();
    if (result != "") finishGame(result);

    input.value = "";
    input.focus();
});

input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") guessBtn.click();
});

hintBtn.addEventListener("click", function () {
    game.giveHint();
    updateScreen();

    let result = game.isGameOver();
    if (result != "") finishGame(result);
});

difficulty.addEventListener("change", function () {
    game.changeDifficulty(this.value);
    updateScreen();
});

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("light");
    themeBtn.innerHTML = document.body.classList.contains("light")
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";
});

// Confetti
function startConfetti() {

    pieces = [];

    for (let i = 0; i < 150; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: Math.random() * 8 + 4,
            dx: (Math.random() - 0.5) * 4,
            dy: Math.random() * 4 + 2,
            color: `hsl(${Math.random() * 360},100%,50%)`
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        pieces.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();

            p.x += p.dx;
            p.y += p.dy;
        });

        if (pieces.length > 0) requestAnimationFrame(animate);
    }

    animate();
}

updateScreen();