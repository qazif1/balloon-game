
// ==========================================
// BALLOON POP GAME
// 6 LEARNING LEVELS - 3 SPEED SETTINGS
// ==========================================


// ==========================================
// 1. LEARNING CONTENT
// ==========================================

const lowercase = [
  ..."abcdefghijklmnopqrstuvwxyz"
];

const uppercase = [
  ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"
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


// ==========================================
// 2. SIX LEARNING LEVELS
// ==========================================

const levels = {

  lowercase: {
    name: "Small Letters",
    words: lowercase,
    instruction: "Type the small letter...",
    duration: {
      slow: 40,
      medium: 30,
      fast: 20
    }
  },

  uppercase: {
    name: "Capital Letters",
    words: uppercase,
    instruction: "Type the capital letter...",
    duration: {
      slow: 40,
      medium: 30,
      fast: 20
    }
  },

  alphabet: {
    name: "Mixed Alphabet",
    words: [...lowercase, ...uppercase],
    instruction: "Type the exact letter...",
    duration: {
      slow: 40,
      medium: 30,
      fast: 20
    }
  },

  numbers: {
    name: "Numbers",
    words: numbers,
    instruction: "Type the number...",
    duration: {
      slow: 40,
      medium: 30,
      fast: 20
    }
  },

  mixed: {
    name: "Letters and Numbers",
    words: [
      ...lowercase,
      ...uppercase,
      ...numbers
    ],
    instruction: "Type the letter or number...",
    duration: {
      slow: 45,
      medium: 35,
      fast: 25
    }
  },

  verbs: {
    name: "Action Verbs",
    words: verbs,
    instruction: "Type the word...",
    duration: {
      slow: 60,
      medium: 45,
      fast: 30
    }
  }

};


// ==========================================
// 3. SPEED SETTINGS
// ==========================================

const speeds = {

  slow: {
    name: "Slow",
    spawnInterval: 12000,
    maxBalloons: 2
  },

  medium: {
    name: "Medium",
    spawnInterval: 8000,
    maxBalloons: 3
  },

  fast: {
    name: "Fast",
    spawnInterval: 5000,
    maxBalloons: 4
  }

};


// ==========================================
// 4. DOM ELEMENTS
// ==========================================

const landingPage =
  document.getElementById("landingPage");

const gameScreen =
  document.getElementById("gameScreen");

const gameOverScreen =
  document.getElementById("gameOverScreen");

const endTitle =
  document.getElementById("endTitle");

const restartBtn =
  document.getElementById("restartBtn");

const gameArea =
  document.getElementById("gameArea");

const typeInput =
  document.getElementById("typeInput");

const scoreDisplay =
  document.getElementById("score");

const livesDisplay =
  document.getElementById("lives");

const finalScoreDisplay =
  document.getElementById("finalScore");

const progressBar =
  document.getElementById("progressBar");

const levelDisplay =
  document.getElementById("level");


// ==========================================
// 5. SOUND EFFECTS
// ==========================================

const popSound = new Audio("pop.mp3");

const bonusPopSound =
  new Audio("bonus-pop.mp3");

popSound.volume = 0.7;
bonusPopSound.volume = 0.8;


// ==========================================
// 6. GAME VARIABLES
// ==========================================

let selectedLevel = "lowercase";
let selectedSpeed = "slow";

let score = 0;
let lives = 3;

let gameActive = false;

let balloonInterval = null;

let wordPool = [];

let balloonDuration = 40;

let maxBalloons = 2;

let spawnInterval = 12000;

let nextSpawnTime = 0;

const targetScore = 100;


// ==========================================
// 7. CREATE SIX LEVEL BUTTONS
// ==========================================

const levelContainer =
  landingPage.querySelector(".difficulty-buttons")
  || document.createElement("div");

levelContainer.className = "difficulty-buttons";

if (!levelContainer.parentElement) {
  landingPage.appendChild(levelContainer);
}

levelContainer.innerHTML = `
  <button class="difficulty-btn"
          data-level="lowercase">
    Level 1 — Small Letters (a–z)
  </button>

  <button class="difficulty-btn"
          data-level="uppercase">
    Level 2 — Capital Letters (A–Z)
  </button>

  <button class="difficulty-btn"
          data-level="alphabet">
    Level 3 — Mixed Alphabet
  </button>

  <button class="difficulty-btn"
          data-level="numbers">
    Level 4 — Numbers (1–10)
  </button>

  <button class="difficulty-btn"
          data-level="mixed">
    Level 5 — Letters and Numbers
  </button>

  <button class="difficulty-btn"
          data-level="verbs">
    Level 6 — Action Verbs
  </button>
`;


// ==========================================
// 8. CREATE SPEED SELECTION SCREEN
// ==========================================

const speedScreen = document.createElement("div");

speedScreen.id = "speedScreen";

speedScreen.className =
  "landing-page speed-screen";

speedScreen.style.display = "none";

speedScreen.innerHTML = `

  <h1>Choose Your Speed</h1>

  <p id="selectedLevelName"></p>

  <div class="difficulty-buttons">

    <button class="difficulty-btn speed-btn"
            data-speed="slow"
            data-level="easy">
      Slow — Take Your Time
    </button>

    <button class="difficulty-btn speed-btn"
            data-speed="medium"
            data-level="medium">
      Medium — Build Confidence
    </button>

    <button class="difficulty-btn speed-btn"
            data-speed="fast"
            data-level="hard">
      Fast — Challenge Yourself
    </button>

    <button id="backToLevels">
      Back to Levels
    </button>

  </div>

`;

document.body.appendChild(speedScreen);


// ==========================================
// 9. CREATE BACK BUTTON DURING GAME
// ==========================================

const backButton = document.createElement("button");

backButton.id = "backButton";

backButton.textContent = "Change Level";

backButton.style.fontSize = "14px";

backButton.style.padding = "12px 18px";

const gameHeader =
  document.querySelector(".game-header");

gameHeader.appendChild(backButton);

backButton.addEventListener("click", () => {

  showLandingPage();

});


// ==========================================
// 10. LEVEL SELECTION
// ==========================================

levelContainer
  .querySelectorAll(".difficulty-btn")
  .forEach(button => {

    button.addEventListener("click", () => {

      selectedLevel = button.dataset.level;

      document.getElementById(
        "selectedLevelName"
      ).textContent =
        levels[selectedLevel].name;

      landingPage.style.display = "none";

      speedScreen.style.display = "flex";

    });

  });


// ==========================================
// 11. SPEED SELECTION
// ==========================================

speedScreen
  .querySelectorAll(".speed-btn")
  .forEach(button => {

    button.addEventListener("click", () => {

      selectedSpeed = button.dataset.speed;

      startGame();

    });

  });


// ==========================================
// 12. BACK TO LEVEL SELECTION
// ==========================================

document.getElementById("backToLevels")
  .addEventListener("click", () => {

    showLandingPage();

  });

function showLandingPage() {

  stopGame();

  speedScreen.style.display = "none";

  gameScreen.style.display = "none";

  gameOverScreen.style.display = "none";

  landingPage.style.display = "flex";

}


// ==========================================
// 13. RESTART BUTTONS
// ==========================================

restartBtn.textContent = "Play Again";

restartBtn.addEventListener("click", () => {

  startGame();

});

const changeLevelBtn =
  document.createElement("button");

changeLevelBtn.textContent = "Choose Another Level";

changeLevelBtn.id = "changeLevelBtn";

changeLevelBtn.style.marginTop = "25px";

gameOverScreen.appendChild(changeLevelBtn);

changeLevelBtn.addEventListener("click", () => {

  showLandingPage();

});


// ==========================================
// 14. SHUFFLE WORDS
// ==========================================

function shuffleWords() {

  wordPool = [...levels[selectedLevel].words];

  for (let i = wordPool.length - 1; i > 0; i--) {

    const j = Math.floor(
      Math.random() * (i + 1)
    );

    [wordPool[i], wordPool[j]] =
      [wordPool[j], wordPool[i]];

  }

}


// ==========================================
// 15. GET NEXT LETTER OR WORD
// ==========================================

function getNextWord() {

  if (wordPool.length === 0) {

    shuffleWords();

  }

  const activeWords = Array.from(
    gameArea.querySelectorAll(
      ".balloon:not(.pop)"
    )
  ).map(balloon => balloon.textContent);

  const availableIndex = wordPool.findIndex(
    word => !activeWords.includes(word)
  );

  if (availableIndex === -1) {

    return null;

  }

  return wordPool.splice(availableIndex, 1)[0];

}


// ==========================================
// 16. START GAME
// ==========================================

function startGame() {

  stopGame();

  score = 0;

  lives = 3;

  gameActive = true;

  const level = levels[selectedLevel];

  const speed = speeds[selectedSpeed];

  balloonDuration =
    level.duration[selectedSpeed];

  spawnInterval =
    speed.spawnInterval;

  maxBalloons =
    speed.maxBalloons;

  landingPage.style.display = "none";

  speedScreen.style.display = "none";

  gameOverScreen.style.display = "none";

  gameScreen.style.display = "flex";

  scoreDisplay.textContent = "Score: 0";

  livesDisplay.textContent = "Lives: 3";

  levelDisplay.textContent =
    `${level.name} | ${speed.name}`;

  progressBar.style.width = "0%";

  typeInput.value = "";

  typeInput.placeholder =
    level.instruction;

  typeInput.setAttribute(
    "autocapitalize", "off"
  );

  typeInput.setAttribute(
    "autocomplete", "off"
  );

  typeInput.setAttribute(
    "spellcheck", "false"
  );

  shuffleWords();

  typeInput.focus();

  nextSpawnTime = 0;

  // First balloon appears immediately.

  tryAddBalloon();

  // Check whether another balloon can appear.

  balloonInterval = setInterval(
    tryAddBalloon,
    500
  );

}


// ==========================================
// 17. CONTROL BALLOON FREQUENCY
// ==========================================

function tryAddBalloon() {

  if (!gameActive) return;

  const now = Date.now();

  if (now < nextSpawnTime) return;

  const activeBalloons =
    gameArea.querySelectorAll(
      ".balloon:not(.pop)"
    ).length;

  // Prevent too many balloons appearing.

  if (activeBalloons >= maxBalloons) {

    return;

  }

  if (addBalloon()) {

    nextSpawnTime = now + spawnInterval;

  }

}


// ==========================================
// 18. CREATE BALLOON
// ==========================================

function addBalloon() {

  if (!gameActive) return false;

  const word = getNextWord();

  if (word === null) return false;

  const balloon =
    document.createElement("div");

  balloon.classList.add("balloon");

  const colors = [
    "red",
    "blue",
    "green",
    "yellow",
    "purple"
  ];

  const randomColor = colors[
    Math.floor(Math.random() * colors.length)
  ];

  balloon.classList.add(randomColor);

  balloon.textContent = word;

  // Large text for letters and numbers.

  if (word.length <= 2) {

    balloon.style.fontSize =
      "clamp(36px, 5vw, 76px)";

  }

  // Adjust longer words to fit the balloon.

  else if (word.length >= 6) {

    balloon.style.fontSize =
      "clamp(23px, 2.8vw, 40px)";

  }

  else {

    balloon.style.fontSize =
      "clamp(28px, 3.5vw, 48px)";

  }

  // Gold bonus balloon.

  if (Math.random() < 0.16) {

    balloon.classList.add("bonus");

  }

  // Set speed according to the selected level.

  balloon.style.animationDuration =
    `${balloonDuration}s`;

  // Keep the entire balloon visible
  // until near the end of its floating time.

  balloon.style.animationName =
    "learningFloat";

  gameArea.appendChild(balloon);

  positionBalloon(balloon);

  // Reduce word size if necessary.

  fitBalloonText(balloon);

  // Lose a life when a balloon escapes.

  balloon.addEventListener(
    "animationend",
    event => {

      if (
        event.animationName === "learningFloat" &&
        gameActive &&
        gameArea.contains(balloon) &&
        !balloon.classList.contains("pop")
      ) {

        balloon.remove();

        loseLife();

      }

    }
  );

  return true;

}


// ==========================================
// 19. BALLOON POSITIONING
// ==========================================

function positionBalloon(balloon) {

  const balloonWidth = balloon.offsetWidth;

  const maxLeft = Math.max(
    0,
    gameArea.clientWidth - balloonWidth - 10
  );

  const otherBalloons = Array.from(
    gameArea.querySelectorAll(
      ".balloon:not(.pop)"
    )
  ).filter(item => item !== balloon);

  let bestLeft = Math.random() * maxLeft;

  let bestDistance = -1;

  // Try 25 positions to reduce overlapping.

  for (let attempt = 0; attempt < 25; attempt++) {

    const candidate = Math.random() * maxLeft;

    const candidateCenter =
      candidate + balloonWidth / 2;

    const distances = otherBalloons.map(other => {

      const otherCenter =
        other.offsetLeft + other.offsetWidth / 2;

      return Math.abs(
        candidateCenter - otherCenter
      );

    });

    const minimumDistance =
      distances.length
        ? Math.min(...distances)
        : Infinity;

    if (minimumDistance > bestDistance) {

      bestDistance = minimumDistance;

      bestLeft = candidate;

    }

  }

  balloon.style.left = `${bestLeft}px`;

}


// ==========================================
// 20. FIT WORDS INSIDE LARGE BALLOONS
// ==========================================

function fitBalloonText(balloon) {

  const canvas = document.createElement("canvas");

  const context = canvas.getContext("2d");

  if (!context) return;

  const style = getComputedStyle(balloon);

  let fontSize = parseFloat(style.fontSize);

  const availableWidth =
    balloon.clientWidth * 0.82;

  context.font =
    `${style.fontWeight} ${fontSize}px ${style.fontFamily}`;

  while (
    context.measureText(balloon.textContent).width
      > availableWidth &&
    fontSize > 16
  ) {

    fontSize -= 1;

    context.font =
      `${style.fontWeight} ${fontSize}px ${style.fontFamily}`;

  }

  balloon.style.fontSize = `${fontSize}px`;

}


// ==========================================
// 21. CHECK TYPED ANSWER
// ==========================================

function checkAnswer(forceSubmit = false) {

  if (!gameActive) return;

  // Case-sensitive matching.
  // A and a are different answers.

  const typedWord = typeInput.value.trim();

  if (typedWord === "") return;

  const balloons = Array.from(
    gameArea.querySelectorAll(
      ".balloon:not(.pop)"
    )
  );

  // Allow students to finish typing 10
  // when both 1 and 10 are visible.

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

  const matchingBalloon = balloons.find(
    balloon => balloon.textContent === typedWord
  );

  if (matchingBalloon) {

    typeInput.value = "";

    popBalloon(matchingBalloon);

    return;

  }

  const possibleMatch = balloons.some(
    balloon =>
      balloon.textContent.startsWith(typedWord)
  );

  // Clear incorrect single-letter answers.
  // No points or lives are lost for mistakes.

  const singleLetterLevels = [
    "lowercase",
    "uppercase",
    "alphabet"
  ];

  if (
    singleLetterLevels.includes(selectedLevel) &&
    !possibleMatch
  ) {

    typeInput.value = "";

  }

  // Enter clears an incorrect answer.

  if (forceSubmit) {

    typeInput.value = "";

  }

}


// ==========================================
// 22. TYPING EVENTS
// ==========================================

typeInput.addEventListener("input", event => {

  if (event.isComposing) return;

  checkAnswer();

});

typeInput.addEventListener(
  "compositionend",
  () => checkAnswer()
);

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


// ==========================================
// 23. PLAY SOUND
// ==========================================

function playSound(sound) {

  sound.currentTime = 0;

  sound.play().catch(() => {});

}


// ==========================================
// 24. POP BALLOON
// ==========================================

function popBalloon(balloon) {

  if (
    !gameActive ||
    balloon.classList.contains("pop")
  ) return;

  // Freeze the balloon at its current position.

  const currentBottom =
    getComputedStyle(balloon).bottom;

  balloon.style.bottom = currentBottom;

  balloon.classList.add("pop");

  balloon.style.animationName = "popEffect";

  balloon.style.animationDuration = "0.3s";

  balloon.style.animationTimingFunction =
    "ease-out";

  setTimeout(() => {

    balloon.remove();

  }, 300);

  // Bonus balloon gives five points.

  if (balloon.classList.contains("bonus")) {

    score += 5;

    playSound(bonusPopSound);

  }

  else {

    score += 1;

    playSound(popSound);

  }

  scoreDisplay.textContent =
    `Score: ${score}`;

  updateProgress();

  if (score >= targetScore) {

    winGame();

    return;

  }

  // When all balloons are popped,
  // allow the next balloon to appear sooner.

  const remainingBalloons =
    gameArea.querySelectorAll(
      ".balloon:not(.pop)"
    ).length;

  if (remainingBalloons === 0) {

    nextSpawnTime = Math.min(
      nextSpawnTime,
      Date.now() + 1500
    );

  }

  typeInput.focus();

}


// ==========================================
// 25. LOSE LIFE
// ==========================================

function loseLife() {

  if (!gameActive) return;

  lives = Math.max(0, lives - 1);

  livesDisplay.textContent =
    `Lives: ${lives}`;

  if (lives <= 0) {

    endGame();

  }

}


// ==========================================
// 26. UPDATE PROGRESS BAR
// ==========================================

function updateProgress() {

  const progress = Math.min(
    (score / targetScore) * 100,
    100
  );

  progressBar.style.width =
    `${progress}%`;

}


// ==========================================
// 27. STOP GAME
// ==========================================

function stopGame() {

  gameActive = false;

  clearInterval(balloonInterval);

  balloonInterval = null;

  gameArea.innerHTML = "";

  typeInput.value = "";

}


// ==========================================
// 28. GAME OVER
// ==========================================

function endGame() {

  stopGame();

  gameScreen.style.display = "none";

  speedScreen.style.display = "none";

  endTitle.textContent = "Well Done!";

  finalScoreDisplay.textContent =
    `Your Score: ${score}`;

  gameOverScreen.style.display = "flex";

}


// ==========================================
// 29. WIN GAME
// ==========================================

function winGame() {

  stopGame();

  gameScreen.style.display = "none";

  speedScreen.style.display = "none";

  endTitle.textContent = "Excellent! You Win!";

  finalScoreDisplay.textContent =
    `Final Score: ${score}`;

  gameOverScreen.style.display = "flex";

}


// ==========================================
// 30. RESPONSIVE BALLOON POSITIONING
// ==========================================

window.addEventListener("resize", () => {

  if (!gameActive) return;

  const balloons =
    gameArea.querySelectorAll(".balloon");

  balloons.forEach(balloon => {

    const maxLeft = Math.max(
      0,
      gameArea.clientWidth -
      balloon.offsetWidth - 10
    );

    const currentLeft =
      parseFloat(balloon.style.left) || 0;

    balloon.style.left =
      `${Math.min(currentLeft, maxLeft)}px`;

    fitBalloonText(balloon);

  });

});


// ==========================================
// 31. IMPROVED FLOATING ANIMATION
// ==========================================

const animationStyles =
  document.createElement("style");

animationStyles.textContent = `

  @keyframes learningFloat {

    0% {
      bottom: 0;
      opacity: 1;
    }

    90% {
      bottom: max(0px, calc(100% - var(--balloon-height, 245px)));
      opacity: 1;
    }

    100% {
      bottom: 100%;
      opacity: 0;
    }

  }

  .balloon {
    --balloon-height: 215px;
  }

  @media (min-width: 1400px) {
    .balloon {
      --balloon-height: 245px;
    }
  }

  @media (max-width: 900px) {
    .balloon {
      --balloon-height: 180px;
    }
  }

  @media (max-width: 600px) {
    .balloon {
      --balloon-height: 145px;
    }
  }

`;

document.head.appendChild(animationStyles);


// ==========================================
// 32. INITIAL SCREEN
// ==========================================

showLandingPage();
