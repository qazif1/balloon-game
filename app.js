
// ============================================
// BALLOON POP — WORLD ADVENTURE
// ============================================


// ============================================
// 1. LEARNING CONTENT
// ============================================

const lowercase = [..."abcdefghijklmnopqrstuvwxyz"];

const uppercase = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];

const numbers = Array.from(
    { length: 10 },
    (_, i) => String(i + 1)
);

const verbs = [
    "close", "dance", "draw", "drink",
    "eat", "jump", "listen", "open",
    "play", "read", "run", "sing",
    "sit", "sleep", "stand", "swim",
    "walk", "wash", "write", "cook"
];


// ============================================
// 2. ADVENTURE WORLDS
// ============================================

const levels = {

    lowercase: {
        number: "01",
        name: "Small Letters",
        world: "Sky Paradise",
        description: "Explore the floating islands.",
        image: "images/sky.webp",
        gradient: "linear-gradient(160deg, #2586b5, #a7e4df, #367e68)",
        color: "#7dd3fc",
        example: "a b c",
        words: lowercase,
        instruction: "Type the small letter...",
        duration: {
            slow: 40,
            medium: 30,
            fast: 20
        }
    },

    uppercase: {
        number: "02",
        name: "Capital Letters",
        world: "Mountain Peaks",
        description: "Journey through the mountains.",
        image: "images/mountain.webp",
        gradient: "linear-gradient(160deg, #397db3, #d4e7ed, #376d53)",
        color: "#bae6fd",
        example: "A B C",
        words: uppercase,
        instruction: "Type the capital letter...",
        duration: {
            slow: 40,
            medium: 30,
            fast: 20
        }
    },

    alphabet: {
        number: "03",
        name: "Mixed Alphabet",
        world: "Ocean World",
        description: "Discover the underwater world.",
        image: "images/ocean.webp",
        gradient: "linear-gradient(160deg, #59d7dc, #157f9e, #082d55)",
        color: "#5eead4",
        example: "a B c",
        words: [...lowercase, ...uppercase],
        instruction: "Type the exact letter...",
        duration: {
            slow: 40,
            medium: 30,
            fast: 20
        }
    },

    numbers: {
        number: "04",
        name: "Numbers",
        world: "Golden Desert",
        description: "Travel across the golden dunes.",
        image: "images/desert.webp",
        gradient: "linear-gradient(160deg, #e88b65, #ffe3a3, #ae713d)",
        color: "#fcd34d",
        example: "1 2 3",
        words: numbers,
        instruction: "Type the number...",
        duration: {
            slow: 40,
            medium: 30,
            fast: 20
        }
    },

    mixed: {
        number: "05",
        name: "Letters and Numbers",
        world: "Space Galaxy",
        description: "Explore the stars and planets.",
        image: "images/space.webp",
        gradient: "linear-gradient(160deg, #100d35, #594195, #201a43)",
        color: "#c4b5fd",
        example: "A 5 b",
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
        number: "06",
        name: "Action Verbs",
        world: "Secret Forest",
        description: "Discover words in the forest.",
        image: "images/forest.webp",
        gradient: "linear-gradient(160deg, #79bcb0, #a5d6a1, #185747)",
        color: "#86efac",
        example: "cook",
        words: verbs,
        instruction: "Type the word...",
        duration: {
            slow: 60,
            medium: 45,
            fast: 30
        }
    }

};


// ============================================
// 3. SPEED SETTINGS
// ============================================

const speeds = {

    slow: {
        name: "Slow",
        title: "Relaxed",
        description: "Learn at your own pace.",
        spawnInterval: 12000,
        maxBalloons: 2,
        color: "#86efac"
    },

    medium: {
        name: "Medium",
        title: "Adventure",
        description: "Build your typing confidence.",
        spawnInterval: 8000,
        maxBalloons: 3,
        color: "#fcd34d"
    },

    fast: {
        name: "Fast",
        title: "Challenge",
        description: "Test your typing skills.",
        spawnInterval: 5000,
        maxBalloons: 4,
        color: "#fda4af"
    }

};


// ============================================
// 4. HTML ELEMENTS
// ============================================

const landingPage =
    document.getElementById("landingPage");

const gameScreen =
    document.getElementById("gameScreen");

const gameOverScreen =
    document.getElementById("gameOverScreen");

const gameArea =
    document.getElementById("gameArea");

const typeInput =
    document.getElementById("typeInput");

const scoreDisplay =
    document.getElementById("score");

const livesDisplay =
    document.getElementById("lives");

const levelDisplay =
    document.getElementById("level");

const progressBar =
    document.getElementById("progressBar");

const endTitle =
    document.getElementById("endTitle");

const finalScoreDisplay =
    document.getElementById("finalScore");

const restartBtn =
    document.getElementById("restartBtn");

const gameHeader =
    document.querySelector(".game-header");


// ============================================
// 5. SOUND EFFECTS
// ============================================

const popSound = new Audio("pop.mp3");

const bonusPopSound =
    new Audio("bonus-pop.mp3");

popSound.volume = 0.7;

bonusPopSound.volume = 0.8;

function playSound(sound) {

    sound.currentTime = 0;

    sound.play().catch(() => {});

}


// ============================================
// 6. GAME VARIABLES
// ============================================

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

const balloonColors = [
    "red",
    "blue",
    "green",
    "yellow",
    "purple"
];


// ============================================
// 7. CREATE PREMIUM FRONT PAGE
// ============================================

function createLandingPage() {

    landingPage.innerHTML = `

        <div class="home-background"></div>

        <div class="home-content">

            <div class="home-brand">
                THE ULTIMATE TYPING ADVENTURE
            </div>

            <h1 class="game-logo">
                BALLOON <span>POP</span>
            </h1>

            <p class="home-subtitle">
                Explore new worlds.
                Master your keyboard.
            </p>

            <div class="world-section-heading">

                <h2>Choose Your World</h2>

                <span>6 Adventures</span>

            </div>

            <div class="world-grid"
                 id="worldGrid">

            </div>

            <div class="home-footer">

                <span>6 Unique Worlds</span>

                <span>3 Speed Settings</span>

                <span>Unlimited Adventures</span>

            </div>

        </div>

    `;

    const worldGrid =
        document.getElementById("worldGrid");

    Object.entries(levels).forEach(
        ([key, level]) => {

            const card =
                document.createElement("button");

            card.type = "button";

            card.className =
                "world-card difficulty-btn";

            card.dataset.level = key;

            card.style.setProperty(
                "--world-color",
                level.color
            );

            card.innerHTML = `

                <div class="world-card-image"
                     style="
                        background-image:
                        url('${level.image}'),
                        ${level.gradient};
                     ">

                    <div class="world-number">
                        WORLD ${level.number}
                    </div>

                    <div class="world-example">
                        ${level.example}
                    </div>

                </div>

                <div class="world-card-content">

                    <h3>${level.world}</h3>

                    <div class="world-learning">
                        ${level.name}
                    </div>

                    <p>${level.description}</p>

                    <div class="world-play">
                        Explore World
                    </div>

                </div>

            `;

            card.addEventListener(
                "click",
                () => selectLevel(key)
            );

            worldGrid.appendChild(card);

        }
    );

}


// ============================================
// 8. CREATE SPEED SELECTION SCREEN
// ============================================

const speedScreen =
    document.createElement("section");

speedScreen.id = "speedScreen";

speedScreen.className =
    "speed-screen adventure-screen";

speedScreen.style.display = "none";

document.body.appendChild(speedScreen);


function selectLevel(key) {

    selectedLevel = key;

    const level = levels[key];

    landingPage.style.display = "none";

    speedScreen.style.display = "flex";

    speedScreen.style.backgroundImage = `

        linear-gradient(
            rgba(8, 20, 35, 0.35),
            rgba(8, 20, 35, 0.85)
        ),

        url("${level.image}"),

        ${level.gradient}

    `;

    speedScreen.innerHTML = `

        <div class="speed-content">

            <div class="world-number">
                WORLD ${level.number}
            </div>

            <h1>${level.world}</h1>

            <p>${level.name}</p>

            <h2>Choose Your Speed</h2>

            <div class="speed-grid"
                 id="speedGrid">

            </div>

            <button id="backToLevels"
                    class="navigation-btn"
                    type="button">

                Back to Worlds

            </button>

        </div>

    `;

    const speedGrid =
        document.getElementById("speedGrid");

    Object.entries(speeds).forEach(
        ([key, speed]) => {

            const button =
                document.createElement("button");

            button.type = "button";

            button.className = "speed-card";

            button.dataset.speed = key;

            button.style.setProperty(
                "--speed-color",
                speed.color
            );

            button.innerHTML = `

                <div class="speed-label">
                    ${speed.name}
                </div>

                <h3>${speed.title}</h3>

                <p>${speed.description}</p>

                <div class="speed-start">
                    Start Adventure
                </div>

            `;

            button.addEventListener(
                "click",
                () => {

                    selectedSpeed = key;

                    startGame();

                }
            );

            speedGrid.appendChild(button);

        }
    );

    document.getElementById("backToLevels")
        .addEventListener(
            "click",
            showLandingPage
        );

}


// ============================================
// 9. PERMANENT GAME BACKGROUND
// ============================================

// This background is outside gameArea.
// It will not disappear when balloons are cleared.

const worldBackground =
    document.createElement("div");

worldBackground.id = "worldBackground";

worldBackground.className =
    "adventure-background";

worldBackground.setAttribute(
    "aria-hidden",
    "true"
);

Object.assign(worldBackground.style, {

    position: "absolute",

    inset: "0",

    zIndex: "0",

    pointerEvents: "none",

    backgroundSize: "cover",

    backgroundPosition: "center",

    backgroundRepeat: "no-repeat"

});

gameScreen.style.position = "relative";

gameScreen.style.isolation = "isolate";

gameScreen.prepend(worldBackground);

gameArea.style.position = "relative";

gameArea.style.zIndex = "2";

gameArea.style.background = "transparent";

gameHeader.style.position = "relative";

gameHeader.style.zIndex = "10";

const typingBox =
    document.querySelector(".typing-box");

if (typingBox) {

    typingBox.style.position = "relative";

    typingBox.style.zIndex = "10";

}

const progressContainer =
    document.querySelector(".progress-container");

if (progressContainer) {

    progressContainer.style.position =
        "relative";

    progressContainer.style.zIndex = "10";

}


// ============================================
// 10. LOAD WORLD LANDSCAPE
// ============================================

function loadWorld() {

    const level = levels[selectedLevel];

    gameScreen.dataset.world = selectedLevel;

    worldBackground.style.backgroundImage = `

        url("${level.image}"),

        ${level.gradient}

    `;

    worldBackground.innerHTML = `

        <div class="landscape-overlay"></div>

        <div class="ambient-layer"
             id="ambientLayer">
        </div>

    `;

    createAmbientEffects();

}


// ============================================
// 11. ANIMATED ENVIRONMENT
// ============================================

function createAmbientEffects() {

    const layer =
        document.getElementById("ambientLayer");

    if (!layer) return;

    let particleClass;

    let count;

    switch (selectedLevel) {

        case "lowercase":

        case "uppercase":

            particleClass = "ambient-cloud";

            count = 7;

            break;

        case "alphabet":

            particleClass = "ambient-bubble";

            count = 22;

            break;

        case "numbers":

            particleClass = "ambient-dust";

            count = 20;

            break;

        case "mixed":

            particleClass = "ambient-star";

            count = 45;

            break;

        case "verbs":

            particleClass = "ambient-firefly";

            count = 25;

            break;

    }

    for (let i = 0; i < count; i++) {

        const particle =
            document.createElement("span");

        particle.className = particleClass;

        particle.style.left =
            `${Math.random() * 100}%`;

        particle.style.top =
            `${Math.random() * 100}%`;

        particle.style.animationDelay =
            `${-Math.random() * 20}s`;

        particle.style.animationDuration =
            `${8 + Math.random() * 22}s`;

        particle.style.setProperty(
            "--particle-size",
            `${4 + Math.random() * 12}px`
        );

        layer.appendChild(particle);

    }

}


// ============================================
// 12. WORLD TITLE
// ============================================

const worldTitle =
    document.createElement("div");

worldTitle.className =
    "adventure-world-title";

worldTitle.setAttribute(
    "aria-hidden",
    "true"
);

gameScreen.appendChild(worldTitle);

function updateWorldTitle() {

    worldTitle.textContent =
        levels[selectedLevel].world;

}


// ============================================
// 13. NAVIGATION BUTTONS
// ============================================

const backButton =
    document.createElement("button");

backButton.type = "button";

backButton.id = "backButton";

backButton.className = "navigation-btn";

backButton.textContent = "Change World";

gameHeader.appendChild(backButton);

backButton.addEventListener(
    "click",
    showLandingPage
);


const fullscreenButton =
    document.createElement("button");

fullscreenButton.type = "button";

fullscreenButton.className =
    "fullscreen-btn";

fullscreenButton.textContent =
    "Full Screen";

if (document.documentElement.requestFullscreen) {

    gameHeader.appendChild(fullscreenButton);

}

fullscreenButton.addEventListener(
    "click",
    async () => {

        try {

            if (!document.fullscreenElement) {

                await document.documentElement
                    .requestFullscreen();

            } else {

                await document.exitFullscreen();

            }

        } catch (error) {

            console.warn(
                "Fullscreen unavailable.",
                error
            );

        }

        typeInput.focus();

    }
);

document.addEventListener(
    "fullscreenchange",
    () => {

        fullscreenButton.textContent =

            document.fullscreenElement

                ? "Exit Full Screen"

                : "Full Screen";

    }
);


// ============================================
// 14. RESTART BUTTONS
// ============================================

restartBtn.textContent = "Play Again";

restartBtn.addEventListener(
    "click",
    startGame
);

const changeLevelBtn =
    document.createElement("button");

changeLevelBtn.type = "button";

changeLevelBtn.className =
    "navigation-btn";

changeLevelBtn.textContent =
    "Choose Another World";

gameOverScreen.appendChild(changeLevelBtn);

changeLevelBtn.addEventListener(
    "click",
    showLandingPage
);


// ============================================
// 15. SHOW LANDING PAGE
// ============================================

function showLandingPage() {

    stopGame();

    speedScreen.style.display = "none";

    gameScreen.style.display = "none";

    gameOverScreen.style.display = "none";

    landingPage.style.display = "flex";

}


// ============================================
// 16. SHUFFLE VOCABULARY
// ============================================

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


// ============================================
// 17. ACTIVE BALLOONS
// ============================================

function getActiveBalloons() {

    return Array.from(

        gameArea.querySelectorAll(
            ".balloon:not(.pop)"
        )

    );

}


// ============================================
// 18. GET NEXT WORD
// ============================================

function getNextWord() {

    if (wordPool.length === 0) {

        shuffleWords();

    }

    const activeWords =
        getActiveBalloons().map(
            balloon => balloon.textContent
        );

    const index = wordPool.findIndex(

        word => !activeWords.includes(word)

    );

    if (index === -1) return null;

    return wordPool.splice(index, 1)[0];

}


// ============================================
// 19. START GAME
// ============================================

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


    // Load the permanent landscape.

    loadWorld();

    updateWorldTitle();


    // Reset game information.

    scoreDisplay.textContent = "Score: 0";

    livesDisplay.textContent = "Lives: 3";

    levelDisplay.textContent =
        `${level.name} | ${speed.name}`;

    progressBar.style.width = "0%";


    // Prepare typing input.

    typeInput.value = "";

    typeInput.placeholder =
        level.instruction;

    typeInput.setAttribute(
        "autocomplete",
        "off"
    );

    typeInput.setAttribute(
        "autocapitalize",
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

    shuffleWords();

    nextSpawnTime = 0;

    typeInput.focus();

    tryAddBalloon();

    balloonInterval = setInterval(

        tryAddBalloon,

        500

    );

}


// ============================================
// 20. BALLOON FREQUENCY
// ============================================

function tryAddBalloon() {

    if (!gameActive) return;

    const now = Date.now();

    if (now < nextSpawnTime) return;

    if (
        getActiveBalloons().length >= maxBalloons
    ) {

        return;

    }

    if (addBalloon()) {

        nextSpawnTime =
            now + spawnInterval;

    }

}


// ============================================
// 21. CREATE LARGE BALLOONS
// ============================================

function addBalloon() {

    if (!gameActive) return false;

    const word = getNextWord();

    if (word === null) return false;

    const balloon =
        document.createElement("div");

    balloon.className = "balloon";

    balloon.textContent = word;

    const color = balloonColors[

        Math.floor(
            Math.random() * balloonColors.length
        )

    ];

    balloon.classList.add(color);


    // Golden bonus balloon.

    if (Math.random() < 0.16) {

        balloon.classList.add("bonus");

    }


    // Large, readable text.

    if (word.length <= 2) {

        balloon.style.fontSize =
            "clamp(36px, 5vw, 76px)";

    } else if (word.length >= 6) {

        balloon.style.fontSize =
            "clamp(23px, 2.8vw, 40px)";

    } else {

        balloon.style.fontSize =
            "clamp(28px, 3.5vw, 48px)";

    }


    // Balloon floating animation.

    balloon.style.animationName =
        "adventureFloat";

    balloon.style.animationDuration =
        `${balloonDuration}s`;

    balloon.style.animationTimingFunction =
        "linear";

    balloon.style.animationFillMode =
        "forwards";

    gameArea.appendChild(balloon);

    positionBalloon(balloon);

    fitBalloonText(balloon);


    // Balloon escapes.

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


// ============================================
// 22. BALLOON POSITIONING
// ============================================

function positionBalloon(balloon) {

    const width = balloon.offsetWidth;

    const maxLeft = Math.max(

        0,

        gameArea.clientWidth - width - 10

    );

    const others =
        getActiveBalloons().filter(

            item => item !== balloon

        );

    let bestLeft =
        Math.random() * maxLeft;

    let bestDistance = -1;

    for (let i = 0; i < 30; i++) {

        const candidate =
            Math.random() * maxLeft;

        const center =
            candidate + width / 2;

        const distances =
            others.map(other =>

                Math.abs(

                    center -

                    (
                        other.offsetLeft +
                        other.offsetWidth / 2
                    )

                )

            );

        const distance = distances.length

            ? Math.min(...distances)

            : Infinity;

        if (distance > bestDistance) {

            bestDistance = distance;

            bestLeft = candidate;

        }

    }

    balloon.style.left =
        `${bestLeft}px`;

}


// ============================================
// 23. FIT TEXT INSIDE BALLOONS
// ============================================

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
        `${style.fontWeight} ${fontSize}px ${style.fontFamily}`;

    while (

        textContext.measureText(
            balloon.textContent
        ).width > availableWidth

        && fontSize > 16

    ) {

        fontSize--;

        textContext.font =
            `${style.fontWeight} ${fontSize}px ${style.fontFamily}`;

    }

    balloon.style.fontSize =
        `${fontSize}px`;

}


// ============================================
// 24. CHECK TYPED ANSWER
// ============================================

function checkAnswer(forceSubmit = false) {

    if (!gameActive) return;

    const typedWord =
        typeInput.value.trim();

    if (!typedWord) return;

    const balloons =
        getActiveBalloons();


    // Allow typing 10 when 1 is visible.

    const longerMatch =
        balloons.some(balloon =>

            balloon.textContent.startsWith(
                typedWord
            )

            && balloon.textContent.length
                > typedWord.length

        );

    if (longerMatch && !forceSubmit) {

        return;

    }


    // Exact case-sensitive matching.

    const matchingBalloon =
        balloons.find(balloon =>

            balloon.textContent === typedWord

        );

    if (matchingBalloon) {

        typeInput.value = "";

        popBalloon(matchingBalloon);

        return;

    }

    const possibleMatch =
        balloons.some(balloon =>

            balloon.textContent.startsWith(
                typedWord
            )

        );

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

    if (forceSubmit) {

        typeInput.value = "";

    }

}


// ============================================
// 25. KEYBOARD EVENTS
// ============================================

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


// ============================================
// 26. POPPING PARTICLES
// ============================================

function createPopEffect(balloon) {

    const rect =
        balloon.getBoundingClientRect();

    const areaRect =
        gameArea.getBoundingClientRect();

    const x =

        rect.left - areaRect.left

        + rect.width / 2;

    const y =

        rect.top - areaRect.top

        + rect.height / 2;

    const bonus =
        balloon.classList.contains("bonus");

    const colors = bonus

        ? ["#ffd700", "#fff3a0", "#ffffff"]

        : [
            "#60a5fa",
            "#f472b6",
            "#fbbf24",
            "#6ee7b7",
            "#c4b5fd",
            "#ffffff"
        ];

    for (let i = 0; i < 24; i++) {

        const particle =
            document.createElement("div");

        particle.className = "pop-particle";

        particle.style.left = `${x}px`;

        particle.style.top = `${y}px`;

        particle.style.background =
            colors[i % colors.length];

        const angle =
            Math.random() * Math.PI * 2;

        const distance =
            60 + Math.random() * 150;

        particle.style.setProperty(

            "--dx",

            `${Math.cos(angle) * distance}px`

        );

        particle.style.setProperty(

            "--dy",

            `${Math.sin(angle) * distance}px`

        );

        gameArea.appendChild(particle);

        setTimeout(
            () => particle.remove(),
            750
        );

    }


    // Floating points.

    const points =
        document.createElement("div");

    points.className = bonus

        ? "floating-score gold"

        : "floating-score";

    points.textContent =
        bonus ? "+5" : "+1";

    points.style.left = `${x}px`;

    points.style.top = `${y}px`;

    gameArea.appendChild(points);

    setTimeout(
        () => points.remove(),
        1200
    );

}


// ============================================
// 27. POP BALLOON
// ============================================

function popBalloon(balloon) {

    if (

        !gameActive

        || balloon.classList.contains("pop")

    ) {

        return;

    }

    const bottom =
        getComputedStyle(balloon).bottom;

    balloon.style.bottom = bottom;

    createPopEffect(balloon);

    balloon.classList.add("pop");

    balloon.style.animationName =
        "popEffect";

    balloon.style.animationDuration =
        "0.3s";

    balloon.style.animationTimingFunction =
        "ease-out";

    setTimeout(
        () => balloon.remove(),
        300
    );

    if (balloon.classList.contains("bonus")) {

        score += 5;

        playSound(bonusPopSound);

    } else {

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

    if (getActiveBalloons().length === 0) {

        nextSpawnTime = Math.min(

            nextSpawnTime,

            Date.now() + 1500

        );

    }

    typeInput.focus();

}


// ============================================
// 28. LOSE A LIFE
// ============================================

function loseLife() {

    if (!gameActive) return;

    lives = Math.max(0, lives - 1);

    livesDisplay.textContent =
        `Lives: ${lives}`;

    if (lives <= 0) {

        endGame();

    }

}


// ============================================
// 29. UPDATE PROGRESS
// ============================================

function updateProgress() {

    progressBar.style.width =

        `${Math.min(
            score / targetScore * 100,
            100
        )}%`;

}


// ============================================
// 30. STOP GAME
// ============================================

function stopGame() {

    gameActive = false;

    clearInterval(balloonInterval);

    balloonInterval = null;


    // Remove balloons and particles only.
    // The landscape remains untouched.

    gameArea.querySelectorAll(

        ".balloon, .pop-particle, .floating-score"

    ).forEach(element => element.remove());

    typeInput.value = "";

}


// ============================================
// 31. WINNING CELEBRATION
// ============================================

function celebrate() {

    const colors = [

        "#60a5fa",

        "#fbbf24",

        "#f472b6",

        "#6ee7b7",

        "#c4b5fd"

    ];

    for (let i = 0; i < 100; i++) {

        const piece =
            document.createElement("div");

        piece.className =
            "adventure-confetti";

        piece.style.left =
            `${Math.random() * 100}vw`;

        piece.style.background =
            colors[i % colors.length];

        piece.style.setProperty(

            "--fall-time",

            `${2 + Math.random() * 3}s`

        );

        piece.style.setProperty(

            "--drift",

            `${Math.random() * 200 - 100}px`

        );

        document.body.appendChild(piece);

        setTimeout(

            () => piece.remove(),

            5500

        );

    }

}


// ============================================
// 32. GAME OVER
// ============================================

function endGame() {

    stopGame();

    gameScreen.style.display = "none";

    speedScreen.style.display = "none";

    endTitle.textContent = "Well Done!";

    finalScoreDisplay.textContent =
        `Your Score: ${score}`;

    gameOverScreen.style.display = "flex";

}


// ============================================
// 33. WIN GAME
// ============================================

function winGame() {

    stopGame();

    gameScreen.style.display = "none";

    speedScreen.style.display = "none";

    endTitle.textContent =
        "Excellent! You Win!";

    finalScoreDisplay.textContent =
        `Final Score: ${score}`;

    gameOverScreen.style.display = "flex";

    celebrate();

}


// ============================================
// 34. RESPONSIVE SCREEN
// ============================================

window.addEventListener("resize", () => {

    if (!gameActive) return;

    getActiveBalloons().forEach(balloon => {

        const maxLeft = Math.max(

            0,

            gameArea.clientWidth

            - balloon.offsetWidth - 10

        );

        const left =
            parseFloat(balloon.style.left) || 0;

        balloon.style.left =

            `${Math.min(left, maxLeft)}px`;

        fitBalloonText(balloon);

    });

});


// ============================================
// 35. INITIALISE GAME
// ============================================

createLandingPage();

showLandingPage();


// ============================================
// END OF BALLOON POP — WORLD ADVENTURE
// ============================================
