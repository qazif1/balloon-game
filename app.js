const verbs = [
  "close", "dance", "draw", "drink", "eat", "jump", "listen",
  "open", "play", "read", "run", "sing", "sit", "sleep",
  "stand", "swim", "walk", "wash", "write", "cook"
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

let score = 0;
let lives = 3;
let balloonInterval = null;
let currentSpeed = 2000;
let balloonsPerWave = 1;
const targetScore = 100;

// Difficulty buttons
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

function setDifficulty(level) {
  if (level === "easy") {
    currentSpeed = 2000;
    balloonsPerWave = 1;
    levelDisplay.textContent = "Level: Easy";
  } else if (level === "medium") {
    currentSpeed = 1500;
    balloonsPerWave = 2;
    levelDisplay.textContent = "Level: Medium";
  } else {
    currentSpeed = 1000;
    balloonsPerWave = 3;
    levelDisplay.textContent = "Level: Hard";
  }
  landingPage.style.display = "none";
  gameScreen.style.display = "block";
}

function startGame() {
  score = 0;
  lives = 3;
  scoreDisplay.textContent = `Score: ${score}`;
  livesDisplay.textContent = `Lives: ${lives}`;
  progressBar.style.width = "0%";
  typeInput.value = "";
  gameArea.innerHTML = "";
  clearInterval(balloonInterval);

  balloonInterval = setInterval(createBalloons, currentSpeed);
}

function createBalloons() {
  for (let i = 0; i < balloonsPerWave; i++) {
    setTimeout(() => addBalloon(), i * 200);
  }
}

function addBalloon() {
  const balloon = document.createElement("div");
  balloon.classList.add("balloon");

  const colors = ["red", "blue", "green", "yellow", "purple"];
  balloon.classList.add(colors[Math.floor(Math.random() * colors.length)]);

  balloon.textContent = verbs[Math.floor(Math.random() * verbs.length)];

  if (Math.random() < 0.16) {
    balloon.classList.add("bonus");
  }

  balloon.style.left = Math.random() * 80 + "%";

  balloon.addEventListener("animationend", () => {
    if (gameArea.contains(balloon)) {
      balloon.remove();
      loseLife();
    }
  });

  gameArea.appendChild(balloon);
}

typeInput.addEventListener("input", () => {
  const typedWord = typeInput.value.trim().toLowerCase();
  const balloons = document.querySelectorAll(".balloon");
  balloons.forEach(balloon => {
    if (balloon.textContent.toLowerCase() === typedWord) {
      popBalloon(balloon);
      typeInput.value = "";
    }
  });
});

function popBalloon(balloon) {
  balloon.classList.add("pop");
  setTimeout(() => balloon.remove(), 300);

  if (balloon.classList.contains("bonus")) {
    score += 5;
    bonusPopSound.currentTime = 0;
    bonusPopSound.play();
  } else {
    score++;
    popSound.currentTime = 0;
    popSound.play();
  }

  scoreDisplay.textContent = `Score: ${score}`;
  updateProgress();

  if (score >= targetScore) {
    winGame();
  }
}

function loseLife() {
  lives--;
  livesDisplay.textContent = `Lives: ${lives}`;
  if (lives <= 0) {
    endGame();
  }
}

function updateProgress() {
  const progressPercent = Math.min((score / targetScore) * 100, 100);
  progressBar.style.width = `${progressPercent}%`;
}

function endGame() {
  clearInterval(balloonInterval);
  gameScreen.style.display = "none";
  endTitle.textContent = "Game Over!";
  finalScoreDisplay.textContent = `Your Score: ${score}`;
  gameOverScreen.style.display = "flex";
}

function winGame() {
  clearInterval(balloonInterval);
  gameScreen.style.display = "none";
  endTitle.textContent = "You Win!";
  finalScoreDisplay.textContent = `Final Score: ${score}`;
  gameOverScreen.style.display = "flex";
}
