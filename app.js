
// ==========================================
// BALLOON POP — ADVENTURE EDITION
// Six Learning Levels
// Three Speed Settings
// Six Animated Worlds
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
    "close",
    "dance",
    "draw",
    "drink",
    "eat",
    "jump",
    "listen",
    "open",
    "play",
    "read",
    "run",
    "sing",
    "sit",
    "sleep",
    "stand",
    "swim",
    "walk",
    "wash",
    "write",
    "cook"
];


// ==========================================
// 2. LEARNING LEVELS
// ==========================================

const levels = {

    lowercase: {
        name: "Small Letters",
        world: "Sky Paradise",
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
        world: "Mountain Adventure",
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
        world: "Ocean World",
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
        world: "Golden Desert",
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
        world: "Space Galaxy",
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
        world: "Forest Adventure",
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
// 4. HTML ELEMENTS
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

const gameHeader =
    document.querySelector(".game-header");


// ==========================================
// 5. SOUND EFFECTS
// ==========================================

const popSound = new Audio("pop.mp3");

const bonusPopSound =
    new Audio("bonus-pop.mp3");

popSound.volume = 0.7;

bonusPopSound.volume = 0.8;

function playSound(sound) {

    sound.currentTime = 0;

    sound.play().catch(() => {});

}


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
// 7. CREATE LEVEL SELECTION MENU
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
            data-level="lowercase"
            type="button">

        Level 1 — Small Letters

    </button>

    <button class="difficulty-btn"
            data-level="uppercase"
            type="button">

        Level 2 — Capital Letters

    </button>

    <button class="difficulty-btn"
            data-level="alphabet"
            type="button">

        Level 3 — Mixed Alphabet

    </button>

    <button class="difficulty-btn"
            data-level="numbers"
            type="button">

        Level 4 — Numbers

    </button>

    <button class="difficulty-btn"
            data-level="mixed"
            type="button">

        Level 5 — Letters and Numbers

    </button>

    <button class="difficulty-btn"
            data-level="verbs"
            type="button">

        Level 6 — Action Verbs

    </button>

`;


// ==========================================
// 8. CREATE SPEED SELECTION SCREEN
// ==========================================

const speedScreen =
    document.createElement("div");

speedScreen.id = "speedScreen";

speedScreen.className =
    "landing-page speed-screen";

speedScreen.style.display = "none";

speedScreen.innerHTML = `

    <div class="brand-label">

        YOUR ADVENTURE

    </div>

    <h1>Choose Your Speed</h1>

    <p id="selectedLevelName"></p>

    <div class="difficulty-buttons">

        <button class="difficulty-btn speed-btn"
                data-speed="slow"
                type="button">

            Slow — Take Your Time

        </button>

        <button class="difficulty-btn speed-btn"
                data-speed="medium"
                type="button">

            Medium — Build Confidence

        </button>

        <button class="difficulty-btn speed-btn"
                data-speed="fast"
                type="button">

            Fast — Challenge Yourself

        </button>

        <button id="backToLevels"
                type="button">

            Back to Levels

        </button>

    </div>

`;

document.body.appendChild(speedScreen);


// ==========================================
// 9. CREATE NAVIGATION BUTTONS
// ==========================================

const backButton =
    document.createElement("button");

backButton.id = "backButton";

backButton.type = "button";

backButton.textContent = "Change Level";

backButton.style.fontSize = "14px";

backButton.style.padding = "12px 18px";

gameHeader.appendChild(backButton);

backButton.addEventListener(
    "click",
    showLandingPage
);

document.getElementById("backToLevels")
    .addEventListener(
        "click",
        showLandingPage
    );


// ==========================================
// 10. SELECT LEARNING LEVEL
// ==========================================

levelContainer
    .querySelectorAll(".difficulty-btn")
    .forEach(button => {

        button.addEventListener("click", () => {

            selectedLevel =
                button.dataset.level;

            const level =
                levels[selectedLevel];

            document.getElementById(
                "selectedLevelName"
            ).textContent =
                `${level.name} — ${level.world}`;

            landingPage.style.display = "none";

            speedScreen.style.display = "flex";

        });

    });


// ==========================================
// 11. SELECT SPEED
// ==========================================

speedScreen
    .querySelectorAll(".speed-btn")
    .forEach(button => {

        button.addEventListener("click", () => {

            selectedSpeed =
                button.dataset.speed;

            startGame();

        });

    });


// ==========================================
// 12. RESTART AND CHANGE LEVEL
// ==========================================

restartBtn.textContent = "Play Again";

restartBtn.addEventListener("click", () => {

    startGame();

});

const changeLevelBtn =
    document.createElement("button");

changeLevelBtn.id = "changeLevelBtn";

changeLevelBtn.type = "button";

changeLevelBtn.textContent =
    "Choose Another Level";

changeLevelBtn.style.marginTop = "25px";

gameOverScreen.appendChild(changeLevelBtn);

changeLevelBtn.addEventListener(
    "click",
    showLandingPage
);


// ==========================================
// 13. SHOW LANDING PAGE
// ==========================================

function showLandingPage() {

    stopGame();

    speedScreen.style.display = "none";

    gameScreen.style.display = "none";

    gameOverScreen.style.display = "none";

    landingPage.style.display = "flex";

}


// ==========================================
// 14. SHUFFLE VOCABULARY
// ==========================================

function shuffleWords() {

    wordPool = [
        ...levels[selectedLevel].words
    ];

    for (
        let i = wordPool.length - 1;
        i > 0;
        i--
    ) {

        const j = Math.floor(
            Math.random() * (i + 1)
        );

        [wordPool[i], wordPool[j]] =
            [wordPool[j], wordPool[i]];

    }

}


// ==========================================
// 15. GET ACTIVE BALLOONS
// ==========================================

function getActiveBalloons() {

    return Array.from(

        gameArea.querySelectorAll(
            ".balloon:not(.pop)"
        )

    );

}


// ==========================================
// 16. GET NEXT WORD
// ==========================================

function getNextWord() {

    if (wordPool.length === 0) {

        shuffleWords();

    }

    const activeWords =
        getActiveBalloons().map(
            balloon => balloon.textContent
        );

    const availableIndex =
        wordPool.findIndex(
            word => !activeWords.includes(word)
        );

    if (availableIndex === -1) {

        return null;

    }

    return wordPool.splice(
        availableIndex,
        1
    )[0];

}


// ==========================================
// 17. START GAME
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


    // Show the selected game.

    landingPage.style.display = "none";

    speedScreen.style.display = "none";

    gameOverScreen.style.display = "none";

    gameScreen.style.display = "flex";


    // Store the selected environment.

    gameScreen.dataset.world =
        selectedLevel;


    // Reset the score and lives.

    scoreDisplay.textContent = "Score: 0";

    livesDisplay.textContent = "Lives: 3";

    levelDisplay.textContent =
        `${level.name} | ${speed.name}`;

    progressBar.style.width = "0%";


    // Reset the typing box.

    typeInput.value = "";

    typeInput.placeholder =
        level.instruction;

    typeInput.setAttribute(
        "autocapitalize",
        "off"
    );

    typeInput.setAttribute(
        "autocomplete",
        "off"
    );

    typeInput.setAttribute(
        "autocorrect",
        "off"
    );

    typeInput.setAttribute(
        "spellcheck",
        "false"
    );


    // Prepare the words.

    shuffleWords();

    typeInput.focus();

    nextSpawnTime = 0;


    // First balloon appears immediately.

    tryAddBalloon();


    // Check when the next balloon
    // should appear.

    balloonInterval = setInterval(

        tryAddBalloon,

        500

    );

}


// ==========================================
// 18. CONTROL BALLOON FREQUENCY
// ==========================================

function tryAddBalloon() {

    if (!gameActive) return;

    const now = Date.now();

    if (now < nextSpawnTime) return;

    const activeBalloons =
        getActiveBalloons();

    if (
        activeBalloons.length >= maxBalloons
    ) {

        return;

    }

    if (addBalloon()) {

        nextSpawnTime =
            now + spawnInterval;

    }

}


// ==========================================
// 19. CREATE ADVENTURE BALLOON
// ==========================================

function addBalloon() {

    if (!gameActive) return false;

    const word = getNextWord();

    if (word === null) return false;

    const balloon =
        document.createElement("div");

    balloon.classList.add("balloon");

    balloon.textContent = word;


    // Choose a random balloon colour.

    const colors = [

        "red",

        "blue",

        "green",

        "yellow",

        "purple"

    ];

    const randomColor = colors[

        Math.floor(
            Math.random() * colors.length
        )

    ];

    balloon.classList.add(randomColor);


    // Special gold bonus balloon.

    if (Math.random() < 0.16) {

        balloon.classList.add("bonus");

    }


    // Extra-large letters and numbers.

    if (word.length <= 2) {

        balloon.style.fontSize =
            "clamp(36px, 5vw, 76px)";

    }


    // Longer words.

    else if (word.length >= 6) {

        balloon.style.fontSize =
            "clamp(23px, 2.8vw, 40px)";

    }


    // Short words.

    else {

        balloon.style.fontSize =
            "clamp(28px, 3.5vw, 48px)";

    }


    // Adventure animation.
    // Compatible with the new CSS.

    balloon.style.animationName =
        "adventureFloat";

    balloon.style.animationDuration =
        `${balloonDuration}s`;

    balloon.style.animationTimingFunction =
        "linear";

    balloon.style.animationFillMode =
        "forwards";


    // Add balloon to the game.

    gameArea.appendChild(balloon);

    positionBalloon(balloon);

    fitBalloonText(balloon);


    // Detect escaped balloons.

    balloon.addEventListener(

        "animationend",

        event => {

            if (

                event.animationName
                    === "adventureFloat"

                && gameActive

                && gameArea.contains(balloon)

                && !balloon.classList.contains("pop")

            ) {

                balloon.remove();

                loseLife();

            }

        }

    );

    return true;

}


// ==========================================
// 20. BALLOON POSITIONING
// ==========================================

function positionBalloon(balloon) {

    const balloonWidth =
        balloon.offsetWidth;

    const maxLeft = Math.max(

        0,

        gameArea.clientWidth
            - balloonWidth
            - 10

    );

    const otherBalloons =
        getActiveBalloons().filter(

            item => item !== balloon

        );

    let bestLeft =
        Math.random() * maxLeft;

    let bestDistance = -1;


    // Try different positions to
    // reduce overlapping.

    for (
        let attempt = 0;
        attempt < 25;
        attempt++
    ) {

        const candidate =
            Math.random() * maxLeft;

        const candidateCenter =
            candidate + balloonWidth / 2;

        const distances =
            otherBalloons.map(other => {

                const otherCenter =

                    other.offsetLeft

                    + other.offsetWidth / 2;

                return Math.abs(

                    candidateCenter
                        - otherCenter

                );

            });

        const minimumDistance =

            distances.length

                ? Math.min(...distances)

                : Infinity;

        if (minimumDistance > bestDistance) {

            bestDistance =
                minimumDistance;

            bestLeft = candidate;

        }

    }

    balloon.style.left =
        `${bestLeft}px`;

}


// ==========================================
// 21. FIT WORDS INSIDE BALLOONS
// ==========================================

const textCanvas =
    document.createElement("canvas");

const textContext =
    textCanvas.getContext("2d");

function fitBalloonText(balloon) {

    if (!textContext) return;

    const style =
        getComputedStyle(balloon);

    let fontSize =
        parseFloat(style.fontSize);

    const availableWidth =
        balloon.clientWidth * 0.82;

    textContext.font =

        `${style.fontWeight}
         ${fontSize}px
         ${style.fontFamily}`;

    while (

        textContext.measureText(
            balloon.textContent
        ).width > availableWidth

        && fontSize > 16

    ) {

        fontSize -= 1;

        textContext.font =

            `${style.fontWeight}
             ${fontSize}px
             ${style.fontFamily}`;

    }

    balloon.style.fontSize =
        `${fontSize}px`;

}


// ==========================================
// 22. CHECK TYPED ANSWER
// ==========================================

function checkAnswer(forceSubmit = false) {

    if (!gameActive) return;

    const typedWord =
        typeInput.value.trim();

    if (typedWord === "") return;

    const balloons =
        getActiveBalloons();


    // Allow students to finish typing 10
    // when both 1 and 10 are visible.

    const hasLongerMatch =
        balloons.some(balloon => {

            const word =
                balloon.textContent;

            return (

                word.startsWith(typedWord)

                && word.length > typedWord.length

            );

        });

    if (hasLongerMatch && !forceSubmit) {

        return;

    }


    // Capital and lowercase letters
    // must match exactly.

    const matchingBalloon =
        balloons.find(

            balloon =>
                balloon.textContent
                    === typedWord

        );

    if (matchingBalloon) {

        typeInput.value = "";

        popBalloon(matchingBalloon);

        return;

    }


    // Check whether the typed letters
    // are part of a visible word.

    const possibleMatch =
        balloons.some(

            balloon =>
                balloon.textContent
                    .startsWith(typedWord)

        );


    // Preserve the existing typing logic.

    const singleLetterLevels = [

        "lowercase",

        "uppercase",

        "alphabet"

    ];

    if (

        singleLetterLevels.includes(
            selectedLevel
        )

        && !possibleMatch

    ) {

        typeInput.value = "";

    }


    // Enter clears an incorrect answer.

    if (forceSubmit) {

        typeInput.value = "";

    }

}


// ==========================================
// 23. KEYBOARD EVENTS
// ==========================================

typeInput.addEventListener(

    "input",

    event => {

        if (event.isComposing) return;

        checkAnswer();

    }

);

typeInput.addEventListener(

    "compositionend",

    () => checkAnswer()

);

typeInput.addEventListener(

    "keydown",

    event => {

        if (

            event.key === "Enter"

            && gameActive

            && !event.isComposing

        ) {

            event.preventDefault();

            checkAnswer(true);

        }

    }

);


// ==========================================
// 24. POP BALLOON
// ==========================================

function popBalloon(balloon) {

    if (

        !gameActive

        || balloon.classList.contains("pop")

    ) {

        return;

    }


    // Freeze balloon in its current
    // position before popping.

    const currentBottom =
        getComputedStyle(balloon).bottom;

    balloon.style.bottom =
        currentBottom;


    // effects.js automatically detects
    // this class and creates particles
    // and floating points.

    balloon.classList.add("pop");

    balloon.style.animationName =
        "popEffect";

    balloon.style.animationDuration =
        "0.3s";

    balloon.style.animationTimingFunction =
        "ease-out";


    // Remove the popped balloon.

    setTimeout(() => {

        balloon.remove();

    }, 300);


    // Bonus balloon.

    if (balloon.classList.contains("bonus")) {

        score += 5;

        playSound(bonusPopSound);

    }


    // Normal balloon.

    else {

        score += 1;

        playSound(popSound);

    }


    // Update score.

    scoreDisplay.textContent =
        `Score: ${score}`;

    updateProgress();


    // Check whether the student wins.

    if (score >= targetScore) {

        winGame();

        return;

    }


    // If all balloons are popped,
    // bring the next balloon sooner.

    const remainingBalloons =
        getActiveBalloons().length;

    if (remainingBalloons === 0) {

        nextSpawnTime = Math.min(

            nextSpawnTime,

            Date.now() + 1500

        );

    }

    typeInput.focus();

}


// ==========================================
// 25. LOSE A LIFE
// ==========================================

function loseLife() {

    if (!gameActive) return;

    lives = Math.max(

        0,

        lives - 1

    );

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

    endTitle.textContent =
        "Well Done!";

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

    endTitle.textContent =
        "Excellent! You Win!";

    finalScoreDisplay.textContent =
        `Final Score: ${score}`;

    // effects.js automatically creates
    // the winning confetti.

    gameOverScreen.style.display = "flex";

}


// ==========================================
// 30. RESPONSIVE BALLOON POSITIONING
// ==========================================

window.addEventListener("resize", () => {

    if (!gameActive) return;

    const balloons =
        getActiveBalloons();

    balloons.forEach(balloon => {

        const maxLeft = Math.max(

            0,

            gameArea.clientWidth
                - balloon.offsetWidth
                - 10

        );

        const currentLeft =

            parseFloat(balloon.style.left)

            || 0;

        balloon.style.left =

            `${Math.min(currentLeft, maxLeft)}px`;

        fitBalloonText(balloon);

    });

});


// ==========================================
// 31. INITIAL SCREEN
// ==========================================

showLandingPage();


// ==========================================
// END OF BALLOON POP — ADVENTURE EDITION
// ==========================================
