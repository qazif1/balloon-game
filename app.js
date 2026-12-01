
// ==============================
// LEARNING CONTENT
// ==============================

const letters = [
  "a", "b", "c", "d", "e", "f", "g",
  "h", "i", "j", "k", "l", "m", "n",
  "o", "p", "q", "r", "s", "t", "u",
  "v", "w", "x", "y", "z"
];

const numbers = [
  "1", "2", "3", "4", "5",
  "6", "7", "8", "9", "10"
];

const verbs = [
  "close", "dance", "draw", "drink",
  "eat", "jump", "listen", "open",
  "play", "read", "run", "sing",
  "sit", "sleep", "stand", "swim",
  "walk", "wash", "write", "cook"
];

// ==============================
// DOM ELEMENTS
// ==============================

const landingPage = document.getElementById("landingPage");
const gameScreen = document.getElementById("gameScreen");
const gameOverScreen = document.getElementById("gameOverScreen");
const endTitle = document.getElementById("endTitle");
const restartBtn = document.getElementById("restartBtn");

const gameArea = document.getElementById("gameArea");
const typeInput = document.getElementById("typeInput");
const scoreDisplay = document.getElementById("score");
const livesDisplay = document.getElementById("lives");
const finalScoreDisplay = document.getElementById("finalScore");
const progressBar = document.getElementById("progressBar");
const levelDisplay = document.getElementById("level");

// ==============================
// SOUNDS
// ==============================

const popSound = new Audio("pop.mp3");
const bonusPopSound = new Audio("bonus-pop.mp3");

// ==============================
// GAME SETTINGS
// ==============================

let score = 0;
let lives = 3;
let balloonInterval = null;
let currentSpeed = 5000;
let balloonDuration = 20;
let balloonsPerWave = 1;
let currentWords = letters;
let gameActive = false;
let waveTimers = [];

const targetScore = 100;

// ==============================
// DIFFICULTY BUTTONS
// ==============================

const difficultyBtns =
  document.querySelectorAll(".difficulty-btn");

difficultyBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const level = btn.dataset.level;

    setDifficulty(level);
    startGame();
  });
});

// ==============================
// RESTART GAME
// ==============================

restartBtn.addEventListener("click", () => {
  stopBalloons();

  gameOverScreen.style.display = "none";
  landingPage.style.display = "flex";
});

// ==============================
// DIFFICULTY SETTINGS
// ==============================

function setDifficulty(level) {

  // EASY: Alphabet
  if (level === "easy") {

    currentSpeed = 5000;
    balloonDuration = 20;
    balloonsPerWave = 1;

    currentWords = letters;

    levelDisplay.textContent =
      "Level: Easy - Alphabet";

  }

  // MEDIUM: Alphabet and Numbers
  else if (level === "medium") {

    currentSpeed = 4000;
    balloonDuration = 18;
    balloonsPerWave = 2;

    currentWords = [...letters, ...numbers];

    levelDisplay.textContent =
      "Level: Medium - Letters and Numbers";

  }

  // HARD: Action Verbs
  else {

    currentSpeed = 4000;
    balloonDuration = 20;
    balloonsPerWave = 2;

    currentWords = verbs;

    levelDisplay.textContent =
      "Level: Hard - Action Verbs";

  }

  landingPage.style.display = "none";
  gameOverScreen.style.display = "none";
  gameScreen.style.display = "block";
}

// ==============================
// START GAME
// ==============================

function startGame() {

  stopBalloons();

  score = 0;
  lives = 3;
  gameActive = true;

  scoreDisplay.textContent = `Score: ${score}`;
  livesDisplay.textContent = `Lives: ${lives}`;

  progressBar.style.width = "0%";

  typeInput.value = "";
  gameArea.innerHTML = "";

  typeInput.focus();

  // Create first balloon immediately
  createBalloons();

  balloonInterval = setInterval(
    createBalloons,
    currentSpeed
  );
}

// ==============================
// CREATE BALLOONS
// ==============================

function createBalloons() {

  if (!gameActive) return;

  for (let i = 0; i < balloonsPerWave; i++) {

    const timer = setTimeout(() => {

      if (gameActive) {
        addBalloon();
      }

    }, i * 500);

    waveTimers.push(timer);
  }
}

// ==============================
// ADD BALLOON
// ==============================

function addBalloon() {

  if (!gameActive) return;

  const balloon = document.createElement("div");

  balloon.classList.add("balloon");

  const colors = [
    "red",
    "blue",
    "green",
    "yellow",
    "purple"
  ];

  const randomColor =
    colors[Math.floor(Math.random() * colors.length)];

  balloon.classList.add(randomColor);

  // Get content based on difficulty level
  const randomWord =
    currentWords[
      Math.floor(Math.random() * currentWords.length)
    ];

  balloon.textContent = randomWord;

  // Bonus balloon
  if (Math.random() < 0.16) {
    balloon.classList.add("bonus");
  }

  // Balloon movement duration
  balloon.style.animationDuration =
    `${balloonDuration}s`;

  // Random horizontal position
  balloon.style.left =
    Math.random() * 80 + "%";

  // Lose a life when a balloon escapes
  balloon.addEventListener("animationend", () => {

    if (
      gameActive &&
      gameArea.contains(balloon) &&
      !balloon.classList.contains("pop")
    ) {

      balloon.remove();
      loseLife();

    }
  });

  gameArea.appendChild(balloon);
}

// ==============================
// CHECK TYPED ANSWER
// ==============================

typeInput.addEventListener("input", () => {

  if (!gameActive) return;

  const typedWord =
    typeInput.value.trim().toLowerCase();

  if (typedWord === "") return;

  const balloons = Array.from(
    gameArea.querySelectorAll(".balloon:not(.pop)")
  );

  // Allow students to complete longer answers,
  // including the number 10.

  const hasLongerMatch = balloons.some(balloon => {

    const word =
      balloon.textContent.toLowerCase();

    return (
      word.startsWith(typedWord) &&
      word.length > typedWord.length
    );

  });

  if (hasLongerMatch) return;

  // Find matching balloon
  for (const balloon of balloons) {

    if (
      balloon.textContent.toLowerCase() === typedWord
    ) {

      popBalloon(balloon);

      typeInput.value = "";

      return;
    }
  }

  // Clear incorrect input automatically
  // when it does not match any possible answer.

  const possibleMatch = balloons.some(balloon => {

    return balloon.textContent
      .toLowerCase()
      .startsWith(typedWord);

  });

  if (!possibleMatch) {
    typeInput.value = "";
  }
});

// ==============================
// ENTER KEY
// ==============================

typeInput.addEventListener("keydown", event => {

  if (event.key !== "Enter" || !gameActive) return;

  event.preventDefault();

  const typedWord =
    typeInput.value.trim().toLowerCase();

  const balloons =
    gameArea.querySelectorAll(".balloon:not(.pop)");

  for (const balloon of balloons) {

    if (
      balloon.textContent.toLowerCase() === typedWord
    ) {

      popBalloon(balloon);
      break;

    }
  }

  typeInput.value = "";
});

// ==============================
// POP BALLOON
// ==============================

function popBalloon(balloon) {

  if (
    !gameActive ||
    balloon.classList.contains("pop")
  ) return;

  balloon.classList.add("pop");

  balloon.style.animationDuration = "0.3s";

  setTimeout(() => {
    balloon.remove();
  }, 300);

  // Bonus balloon: 5 points
  if (balloon.classList.contains("bonus")) {

    score += 5;

    bonusPopSound.currentTime = 0;

    bonusPopSound.play().catch(() => {});

  }

  // Normal balloon: 1 point
  else {

    score++;

    popSound.currentTime = 0;

    popSound.play().catch(() => {});

  }

  scoreDisplay.textContent = `Score: ${score}`;

  updateProgress();

  if (score >= targetScore) {
    winGame();
  }
}

// ==============================
// LOSE LIFE
// ==============================

function loseLife() {

  if (!gameActive) return;

  lives--;

  livesDisplay.textContent = `Lives: ${lives}`;

  if (lives <= 0) {
    endGame();
  }
}

// ==============================
// UPDATE PROGRESS BAR
// ==============================

function updateProgress() {

  const progressPercent = Math.min(
    (score / targetScore) * 100,
    100
  );

  progressBar.style.width =
    `${progressPercent}%`;
}

// ==============================
// STOP BALLOONS
// ==============================

function stopBalloons() {

  gameActive = false;

  clearInterval(balloonInterval);

  balloonInterval = null;

  waveTimers.forEach(timer => {
    clearTimeout(timer);
  });

  waveTimers = [];

  gameArea.innerHTML = "";
}

// ==============================
// GAME OVER
// ==============================

function endGame() {

  stopBalloons();

  gameScreen.style.display = "none";

  endTitle.textContent = "Game Over!";

  finalScoreDisplay.textContent =
    `Your Score: ${score}`;

  gameOverScreen.style.display = "flex";
}

// ==============================
// WIN GAME
// ==============================

function winGame() {

  stopBalloons();

  gameScreen.style.display = "none";

  endTitle.textContent = "You Win!";

  finalScoreDisplay.textContent =
    `Final Score: ${score}`;

  gameOverScreen.style.display = "flex";
}
