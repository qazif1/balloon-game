
// ========================================
// LEARNING CONTENT
// ========================================

const letters = [
  "a", "b", "c", "d", "e", "f", "g",
  "h", "i", "j", "k", "l", "m", "n",
  "o", "p", "q", "r", "s", "t", "u",
  "v", "w", "x", "y", "z",

  "A", "B", "C", "D", "E", "F", "G",
  "H", "I", "J", "K", "L", "M", "N",
  "O", "P", "Q", "R", "S", "T", "U",
  "V", "W", "X", "Y", "Z"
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

// ========================================
// DOM ELEMENTS
// ========================================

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

// ========================================
// SOUND EFFECTS
// ========================================

const popSound = new Audio("pop.mp3");
const bonusPopSound = new Audio("bonus-pop.mp3");

popSound.volume = 0.7;
bonusPopSound.volume = 0.8;

// ========================================
// GAME SETTINGS
// ========================================

let score = 0;
let lives = 3;

let balloonInterval = null;
let currentSpeed = 5000;
let balloonDuration = 20;
let balloonsPerWave = 1;

let currentWords = letters;
let currentLevel = "easy";
let gameActive = false;

let waveTimers = [];
let wordPool = [];

const targetScore = 100;

// ========================================
// DIFFICULTY BUTTONS
// ========================================

const difficultyBtns =
  document.querySelectorAll(".difficulty-btn");

difficultyBtns.forEach(btn => {

  btn.addEventListener("click", () => {

    const level = btn.dataset.level;

    setDifficulty(level);
    startGame();

  });

});

// ========================================
// RESTART BUTTON
// ========================================

restartBtn.addEventListener("click", () => {

  stopBalloons();

  gameOverScreen.style.display = "none";
  gameScreen.style.display = "none";
  landingPage.style.display = "flex";

});

// ========================================
// DIFFICULTY SETTINGS
// ========================================

function setDifficulty(level) {

  currentLevel = level;

  // EASY: Capital and small letters

  if (level === "easy") {

    currentSpeed = 5000;
    balloonDuration = 20;
    balloonsPerWave = 1;

    currentWords = letters;

    levelDisplay.textContent = "Level: Easy";

    typeInput.placeholder = "Type the exact letter...";

  }

  // MEDIUM: Letters and numbers

  else if (level === "medium") {

    currentSpeed = 4000;
    balloonDuration = 18;
    balloonsPerWave = 2;

    currentWords = [...letters, ...numbers];

    levelDisplay.textContent = "Level: Medium";

    typeInput.placeholder = "Type the letter or number...";

  }

  // HARD: Action verbs

  else {

    currentSpeed = 4000;
    balloonDuration = 20;
    balloonsPerWave = 2;

    currentWords = verbs;

    levelDisplay.textContent = "Level: Hard";

    typeInput.placeholder = "Type the word...";

  }

  landingPage.style.display = "none";
  gameOverScreen.style.display = "none";
  gameScreen.style.display = "flex";

}

// ========================================
// SHUFFLE LEARNING CONTENT
// ========================================

function shuffleWords() {

  wordPool = [...currentWords];

  for (let i = wordPool.length - 1; i > 0; i--) {

    const j = Math.floor(Math.random() * (i + 1));

    [wordPool[i], wordPool[j]] =
      [wordPool[j], wordPool[i]];

  }

}

// ========================================
// SELECT NEXT LETTER, NUMBER OR WORD
// ========================================

function getNextWord() {

  if (wordPool.length === 0) {
    shuffleWords();
  }

  return wordPool.pop();

}

// ========================================
// START GAME
// ========================================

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

  shuffleWords();

  typeInput.focus();

  // Create first balloon immediately

  createBalloons();

  // Continue creating balloons

  balloonInterval = setInterval(
    createBalloons,
    currentSpeed
  );

}

// ========================================
// CREATE BALLOON WAVES
// ========================================

function createBalloons() {

  if (!gameActive) return;

  for (let i = 0; i < balloonsPerWave; i++) {

    const timer = setTimeout(() => {

      waveTimers = waveTimers.filter(
        id => id !== timer
      );

      if (gameActive) {
        addBalloon();
      }

    }, i * 700);

    waveTimers.push(timer);

  }

}

// ========================================
// ADD BALLOON
// ========================================

function addBalloon() {

  if (!gameActive) return;

  const balloon = document.createElement("div");

  balloon.classList.add("balloon");

  // Random balloon colour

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

  // Select a letter, number or verb

  balloon.textContent = getNextWord();

  // Bonus balloon: 16% chance

  if (Math.random() < 0.16) {

    balloon.classList.add("bonus");

  }

  // Set balloon floating duration

  balloon.style.animationDuration =
    `${balloonDuration}s`;

  // Add balloon before measuring its width

  gameArea.appendChild(balloon);

  // Prevent balloons from being cut off

  const maxLeft = Math.max(
    0,
    gameArea.clientWidth - balloon.offsetWidth - 10
  );

  // Find a position away from other balloons

  let bestLeft = Math.random() * maxLeft;
  let bestDistance = -1;

  const otherBalloons = Array.from(
    gameArea.querySelectorAll(".balloon:not(.pop)")
  ).filter(item => item !== balloon);

  for (let attempt = 0; attempt < 15; attempt++) {

    const candidate = Math.random() * maxLeft;

    const candidateCenter =
      candidate + balloon.offsetWidth / 2;

    const distances = otherBalloons.map(other => {

      const otherCenter =
        other.offsetLeft + other.offsetWidth / 2;

      return Math.abs(
        candidateCenter - otherCenter
      );

    });

    const minimumDistance =
      distances.length > 0
        ? Math.min(...distances)
        : Infinity;

    if (minimumDistance > bestDistance) {

      bestDistance = minimumDistance;
      bestLeft = candidate;

    }

  }

  balloon.style.left = `${bestLeft}px`;

  // Lose one life when a balloon escapes

  balloon.addEventListener("animationend", event => {

    if (
      event.animationName === "floatUp" &&
      gameActive &&
      gameArea.contains(balloon) &&
      !balloon.classList.contains("pop")
    ) {

      balloon.remove();
      loseLife();

    }

  });

}

// ========================================
// CHECK TYPED ANSWER
// CASE-SENSITIVE MATCHING
// ========================================

function checkAnswer(forceSubmit = false) {

  if (!gameActive) return;

  // Do not convert to lowercase.
  // Capital and small letters must match exactly.

  const typedWord = typeInput.value.trim();

  if (typedWord === "") return;

  const balloons = Array.from(
    gameArea.querySelectorAll(".balloon:not(.pop)")
  );

  // Allow students to complete longer answers.
  // For example, 10 when 1 is also visible.

  const hasLongerMatch = balloons.some(balloon => {

    const word = balloon.textContent;

    return (
      word.startsWith(typedWord) &&
      word.length > typedWord.length
    );

  });

  if (hasLongerMatch && !forceSubmit) {
    return;
  }

  // Find an exact matching balloon

  const matchingBalloon = balloons.find(balloon => {

    return balloon.textContent === typedWord;

  });

  if (matchingBalloon) {

    typeInput.value = "";

    popBalloon(matchingBalloon);

    return;

  }

  // Check whether the student is still typing

  const possibleMatch = balloons.some(balloon => {

    return balloon.textContent.startsWith(typedWord);

  });

  // Automatically clear incorrect letters in Easy mode.
  // Allow corrections in Medium and Hard modes.

  if (forceSubmit) {

    typeInput.value = "";

  } else if (
    currentLevel === "easy" &&
    !possibleMatch
  ) {

    typeInput.value = "";

  }

}

// ========================================
// INPUT EVENT
// ========================================

typeInput.addEventListener("input", event => {

  if (event.isComposing) return;

  checkAnswer();

});

// ========================================
// ENTER KEY
// ========================================

typeInput.addEventListener("keydown", event => {

  if (
    event.key === "Enter" &&
    gameActive &&
    !event.isComposing
  ) {

    event.preventDefault();

    checkAnswer(true);

  }

});

// ========================================
// PLAY SOUND
// ========================================

function playSound(sound) {

  sound.currentTime = 0;

  sound.play().catch(() => {});

}

// ========================================
// POP BALLOON
// ========================================

function popBalloon(balloon) {

  if (
    !gameActive ||
    balloon.classList.contains("pop")
  ) return;

  // Keep balloon in its current position
  // during the popping animation

  const currentBottom =
    window.getComputedStyle(balloon).bottom;

  balloon.style.bottom = currentBottom;

  balloon.classList.add("pop");

  balloon.style.animationDuration = "0.3s";

  // Remove balloon after popping

  setTimeout(() => {

    balloon.remove();

  }, 300);

  // Gold bonus balloon: 5 points

  if (balloon.classList.contains("bonus")) {

    score += 5;

    playSound(bonusPopSound);

  }

  // Normal balloon: 1 point

  else {

    score += 1;

    playSound(popSound);

  }

  scoreDisplay.textContent = `Score: ${score}`;

  updateProgress();

  if (score >= targetScore) {

    winGame();

  }

}

// ========================================
// LOSE LIFE
// ========================================

function loseLife() {

  if (!gameActive) return;

  lives = Math.max(0, lives - 1);

  livesDisplay.textContent = `Lives: ${lives}`;

  if (lives <= 0) {

    endGame();

  }

}

// ========================================
// UPDATE PROGRESS BAR
// ========================================

function updateProgress() {

  const progressPercent = Math.min(
    (score / targetScore) * 100,
    100
  );

  progressBar.style.width =
    `${progressPercent}%`;

}

// ========================================
// STOP ALL BALLOONS
// ========================================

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

// ========================================
// GAME OVER
// ========================================

function endGame() {

  stopBalloons();

  gameScreen.style.display = "none";

  endTitle.textContent = "Game Over!";

  finalScoreDisplay.textContent =
    `Your Score: ${score}`;

  gameOverScreen.style.display = "flex";

}

// ========================================
// WIN GAME
// ========================================

function winGame() {

  stopBalloons();

  gameScreen.style.display = "none";

  endTitle.textContent = "You Win!";

  finalScoreDisplay.textContent =
    `Final Score: ${score}`;

  gameOverScreen.style.display = "flex";

}
