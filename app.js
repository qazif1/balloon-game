
const letters = [
  "a", "b", "c", "d", "e", "f", "g",
  "h", "i", "j", "k", "l", "m", "n",
  "o", "p", "q", "r", "s", "t", "u",
  "v", "w", "x", "y", "z"
];

// DOM Elements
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

// Sounds
const popSound = new Audio("pop.mp3");
const bonusPopSound = new Audio("bonus-pop.mp3");

// Game Settings
let score = 0;
let lives = 3;
let balloonInterval = null;
let currentSpeed = 5000;
let balloonDuration = 20;
let balloonsPerWave = 1;
let gameActive = false;
let waveTimers = [];

const targetScore = 100;

// Difficulty Buttons
const difficultyBtns = document.querySelectorAll(".difficulty-btn");

difficultyBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const level = btn.dataset.level;
    setDifficulty(level);
    startGame();
  });
});

// Restart Game
restartBtn.addEventListener("click", () => {
  gameOverScreen.style.display = "none";
  landingPage.style.display = "flex";
});

// Difficulty Settings
function setDifficulty(level) {
  if (level === "easy") {
    currentSpeed = 5000;
    balloonDuration = 20;
    balloonsPerWave = 1;
    levelDisplay.textContent = "Level: Easy";

  } else if (level === "medium") {
    currentSpeed = 4000;
    balloonDuration = 15;
    balloonsPerWave = 2;
    levelDisplay.textContent = "Level: Medium";

  } else {
    currentSpeed = 3000;
    balloonDuration = 10;
    balloonsPerWave = 3;
    levelDisplay.textContent = "Level: Hard";
  }

  landingPage.style.display = "none";
  gameScreen.style.display = "block";
}

// Start Game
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

  // Show the first balloon immediately
  createBalloons();

  balloonInterval = setInterval(
    createBalloons,
    currentSpeed
  );
}

// Create Balloons
function createBalloons() {
  if (!gameActive) return;

  for (let i = 0; i < balloonsPerWave; i++) {
    const timer = setTimeout(() => {
      if (gameActive) addBalloon();
    }, i * 500);

    waveTimers.push(timer);
  }
}

// Add Balloon
function addBalloon() {
  if (!gameActive) return;

  const balloon = document.createElement("div");
  balloon.classList.add("balloon");

  const colors = [
    "red", "blue", "green", "yellow", "purple"
  ];

  balloon.classList.add(
    colors[Math.floor(Math.random() * colors.length)]
  );

  // Select a random alphabet letter
  balloon.textContent =
    letters[Math.floor(Math.random() * letters.length)];

  // Give students more time
  balloon.style.animationDuration =
    `${balloonDuration}s`;

  // Bonus balloon
  if (Math.random() < 0.16) {
    balloon.classList.add("bonus");
  }

  balloon.style.left = Math.random() * 80 + "%";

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

// Check Typed Letter
typeInput.addEventListener("input", () => {
  if (!gameActive) return;

  const typedLetter =
    typeInput.value.trim().toLowerCase();

  const balloons =
    gameArea.querySelectorAll(".balloon:not(.pop)");

  for (const balloon of balloons) {
    if (
      balloon.textContent.toLowerCase() === typedLetter
    ) {
      popBalloon(balloon);
      break;
    }
  }

  // Clear input after every letter
  typeInput.value = "";
});

// Pop Balloon
function popBalloon(balloon) {
  if (
    !gameActive ||
    balloon.classList.contains("pop")
  ) return;

  balloon.classList.add("pop");
  balloon.style.animationDuration = "0.3s";

  setTimeout(() => balloon.remove(), 300);

  if (balloon.classList.contains("bonus")) {
    score += 5;
    bonusPopSound.currentTime = 0;
    bonusPopSound.play().catch(() => {});

  } else {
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

// Lose Life
function loseLife() {
  if (!gameActive) return;

  lives--;

  livesDisplay.textContent = `Lives: ${lives}`;

  if (lives <= 0) {
    endGame();
  }
}

// Update Progress
function updateProgress() {
  const progressPercent = Math.min(
    (score / targetScore) * 100,
    100
  );

  progressBar.style.width = `${progressPercent}%`;
}

// Stop Balloons
function stopBalloons() {
  gameActive = false;

  clearInterval(balloonInterval);

  waveTimers.forEach(timer => clearTimeout(timer));
  waveTimers = [];

  gameArea.innerHTML = "";
}

// Game Over
function endGame() {
  stopBalloons();

  gameScreen.style.display = "none";
  endTitle.textContent = "Game Over!";
  finalScoreDisplay.textContent = `Your Score: ${score}`;
  gameOverScreen.style.display = "flex";
}

// Win Game
function winGame() {
  stopBalloons();

  gameScreen.style.display = "none";
  endTitle.textContent = "You Win!";
  finalScoreDisplay.textContent = `Final Score: ${score}`;
  gameOverScreen.style.display = "flex";
}
