// Words (NO FETCH REQUIRED)
const words = [
    { word: "javascript", hint: "Language used to build websites" },
    { word: "browser", hint: "Loads web pages" },
    { word: "computer", hint: "Electronic device that runs programs" },
    { word: "keyboard", hint: "Used to type characters" },
    { word: "function", hint: "Reusable block of code" },
    { word: "variable", hint: "Stores a value" }
];

let selectedWord = "";
let wrongGuesses = 0;

// Start Game
function startGame() {
    wrongGuesses = 0;
    selectedWord = words[Math.floor(Math.random() * words.length)];

    document.getElementById("hint").textContent = selectedWord.hint;
    document.getElementById("hangman-img").src = "images/hangman0.png";

    document.getElementById("result").classList.add("hidden");
    document.getElementById("message").classList.remove("win", "lose");

    // Create blanks
    let blanks = selectedWord.word.split("").map(() => "_").join(" ");
    document.getElementById("word").textContent = blanks;

    createLetterButtons();
}

function createLetterButtons() {
    const container = document.getElementById("letters");
    container.innerHTML = "";

    for (let i = 97; i <= 122; i++) {
        let letter = String.fromCharCode(i);
        let btn = document.createElement("button");
        btn.textContent = letter;
        btn.onclick = () => guess(letter, btn);
        container.appendChild(btn);
    }
}

function guess(letter, btn) {
    btn.disabled = true;

    const word = selectedWord.word;
    let display = document.getElementById("word").textContent.split(" ");

    if (word.includes(letter)) {
        // Reveal the letter
        for (let i = 0; i < word.length; i++) {
            if (word[i] === letter) {
                display[i] = letter;
            }
        }

        document.getElementById("word").textContent = display.join(" ");

        // Correct animation
        const wordBox = document.getElementById("word");
        wordBox.classList.remove("correct-flash");
        void wordBox.offsetWidth; // reset animation
        wordBox.classList.add("correct-flash");

        if (!display.includes("_")) endGame(true);

    } else {
        wrongGuesses++;

        const img = document.getElementById("hangman-img");
        img.src = `images/hangman${wrongGuesses}.png`;

        // Shake animation
        img.classList.remove("shake");
        void img.offsetWidth;
        img.classList.add("shake");

        if (wrongGuesses >= 6) endGame(false);
    }
}

function endGame(win) {
    const msg = document.getElementById("message");
    const resultBox = document.getElementById("result");

    if (win) {
        msg.textContent = "🎉 You Won!";
        msg.className = "win";
    } else {
        msg.textContent = "❌ You Lost! Word was: " + selectedWord.word;
        msg.className = "lose";
    }

    resultBox.classList.remove("hidden");
    resultBox.classList.add("fade-in");
}

startGame();
