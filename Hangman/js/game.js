function createHangman() {
    return {
        levels: levels,

        currentDifficulty: null,
        currentLevel: null,
        currentWords: [],
        currentWord: "",
        currentWordIndex: 0,

        guesses: [],
        currentState: [],

        maxAttempts: 6,
        attemptsLeft: 6,

        stars: 3,

        completedLevels: [],
        highestScore: 0,

        correctWords: 0,
        wrongWords: 0,
        correctLetters: 0,
        wrongLetters: 0,

        gameOver: false,
        gameWon: false,

        lastWordResult: null,
        astWordAnswer: "",

        resetGame() {
            this.currentDifficulty = null;
            this.currentWords = [];
            this.currentWord = "";
            this.currentWordIndex = 0;
            this.guesses = [];
            this.currentState = [];
            this.attemptsLeft = this.maxAttempts;
            this.stars = 3;
            this.correctWords = 0;
            this.wrongWords = 0;
            this.correctLetters = 0;
            this.wrongLetters = 0;
            this.gameOver = false;
            this.gameWon = false;
            this.lastWordResult = null;
            this.lastWordAnswer = "";
        },

        selectLevel(levelId) {
            this.resetGame();

            this.currentLevel = this.levels.find(
                level => level.id === levelId
            );
        },

        chooseDifficulty(difficulty) {
            if (!this.currentLevel) return;

            const isValidDifficulty =
                this.currentLevel.difficulties.includes(difficulty);

            if (!isValidDifficulty) {
                console.log("Invalid difficulty");
                return;
            }

            this.currentDifficulty = difficulty;

            const wordsCount = this.currentLevel.wordsCount;

            this.currentWords =
                this.chooseRandomWords(difficulty, wordsCount);

            this.currentWordIndex = 0;

            this.loadWord();
        },

        chooseRandomWords(difficulty, wordsCount) {
            const difficultyWords = [...words[difficulty]];

            difficultyWords.sort(() => Math.random() - 0.5);

            return difficultyWords.slice(0, wordsCount);
        },

        loadWord() {
            this.currentWord = this.currentWords[this.currentWordIndex];

            this.guesses = [];
            this.attemptsLeft = this.maxAttempts;
            this.gameOver = false;
            this.gameWon = false;
            this.lastWordResult = null;
            this.lastWordAnswer = "";

            this.currentState =
                Array(this.currentWord.length).fill("_");
        },

        makeGuess(letter) {
                if (this.gameOver) return false;
                    letter = letter.toLowerCase();
                if (this.guesses.includes(letter)) {
                    return false;
                }

                this.guesses.push(letter);

                if (this.currentWord.includes(letter)) {
                    this.updateCurrentState(letter);
                    this.correctLetters++;
                    this.isWordComplete();
                    return true;
                } else {
                    this.attemptsLeft--;
                    this.wrongLetters++;
                    this.isWordFailed();
                    return true;
                 }
},

        updateCurrentState(letter) {
            for (let i = 0; i < this.currentWord.length; i++) {
                if (this.currentWord[i] === letter) {
                    this.currentState[i] = letter;
                }
            }
        },

        displayWord() {
            return this.currentState.join(" ");
        },

      isWordComplete() {
    if (!this.currentState.includes("_")) {
        this.correctWords++;
        this.lastWordResult = "good";
        this.lastWordAnswer = this.currentWord;
        this.nextWord();
    }
},

       isWordFailed() {
    if (this.attemptsLeft <= 0) {
        this.wrongWords++;
        this.lastWordResult = "ouch";
        this.lastWordAnswer = this.currentWord;
        this.nextWord();
    }
},
        nextWord() {
            this.currentWordIndex++;

            if (this.currentWordIndex >= this.currentWords.length) {
                this.completeLevel();
                return;
            }

            this.loadWord();
        },

        calculateStars() {
            if (this.wrongWords === 0) {
                this.stars = 3;
            } else if (this.wrongWords <= 2) {
                this.stars = 2;
            } else {
                this.stars = 0;
            }
        },

        unlockNextLevel() {
    const nextLevel = this.levels.find(level => level.id === this.currentLevel.id + 1
    );

    if (nextLevel) {
        nextLevel.unlocked = true;
    }
},

       completeLevel() {
    this.calculateStars();

    if (!this.completedLevels.includes(this.currentLevel.id)) {
        this.completedLevels.push(this.currentLevel.id);
    }

    this.unlockNextLevel();

    this.gameOver = true;
    this.gameWon = true;
        },

       displayLevelResult() {
    const res = document.querySelector("#result");

    res.innerHTML = `
        <h2>Level Completed</h2>
        <p>Stars: ${"⭐".repeat(this.stars)}</p>
        <p>Correct Words: ${this.correctWords}</p>
        <p>Wrong Words: ${this.wrongWords}</p>

        <button id="resultLevelsBtn"> Next Level</button>
        <button id="resultHomeBtn">Home</button>
    `;
    document.querySelector("#resultLevelsBtn").addEventListener("click", () => {
        showLevels();
    });
    document.querySelector("#resultHomeBtn").addEventListener("click", () => {
        showHome();
    });
},

        restart() {
            this.resetGame();
        }
    };
}