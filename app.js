
'use strict';

// ==========================================
// 1. LEARNING CONTENT
// ==========================================

const $ = id => document.getElementById(id);

const lower = [...'abcdefghijklmnopqrstuvwxyz'];

const upper = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];

const numbers = Array.from(
    { length: 10 },
    (_, i) => String(i + 1)
);

const levels = [

    {
        name: 'Small Letters',
        example: 'a b c',
        words: lower,
        duration: [40, 30, 20]
    },

    {
        name: 'Capital Letters',
        example: 'A B C',
        words: upper,
        duration: [40, 30, 20]
    },

    {
        name: 'Mixed Letters',
        example: 'a B c',
        words: [...lower, ...upper],
        duration: [40, 30, 20]
    },

    {
        name: 'Numbers',
        example: '1 2 3',
        words: numbers,
        duration: [40, 30, 20]
    },

    {
        name: 'Letters and Numbers',
        example: 'A 5 b',
        words: [...lower, ...upper, ...numbers],
        duration: [45, 35, 25]
    },

    {
        name: 'Action Words',
        example: 'cook',

        words: [
            'close', 'dance', 'draw',
            'drink', 'eat', 'jump',
            'listen', 'open', 'play',
            'read', 'run', 'sing',
            'sit', 'sleep', 'stand',
            'swim', 'walk', 'wash',
            'write', 'cook'
        ],

        duration: [60, 45, 30]
    }

];


// ==========================================
// 2. SPEED SETTINGS
// ==========================================

const speeds = ['Easy', 'Medium', 'Hard'];

const intervals = [12000, 8000, 5000];

const maximumBalloons = [2, 3, 4];

const targetScore = 100;


// ==========================================
// 3. LANDSCAPE COLOURS
// ==========================================

const palettes = [

    ['#319bd5', '#d2f5ee',
     '#93c7d4', '#559e9b', '#28776e'],

    ['#428fcb', '#e2f4ec',
     '#9cb5ce', '#63978b', '#285f51'],

    ['#4cd6dc', '#07355d',
     '#278ca8', '#176d89', '#10465e'],

    ['#e88b76', '#ffe6ac',
     '#efbd80', '#d39150', '#a96a40'],

    ['#151332', '#59458f',
     '#6b5899', '#423568', '#241c47'],

    ['#6dbfbd', '#e6f5c9',
     '#88baa3', '#438c73', '#185747']

];

const repeat = (n, fn) =>
    Array.from(
        { length: n },
        (_, i) => fn(i)
    ).join('');


// ==========================================
// 4. SVG LANDSCAPE ENGINE
// ==========================================

function landscape(k, id) {

    const [top, bottom, far, near, ground] =
        palettes[k];

    // CLOUDS

    const cloud = (x, y, s) => `

        <g transform="translate(${x} ${y}) scale(${s})"
           fill="white">

            <ellipse rx="110" ry="28"/>

            <circle cx="-45" cy="-16" r="37"/>

            <circle cy="-35" r="49"/>

            <circle cx="52" cy="-15" r="34"/>

        </g>

    `;


    // TREES

    const tree = (x, y, s, c) => `

        <g transform="translate(${x} ${y}) scale(${s})">

            <rect x="-6" y="-5"
                  width="12" height="40"
                  fill="#76563e"/>

            <path d="
                M0 -150
                L-43 -70
                H-22
                L-60 -25
                H-30
                L-75 15
                H75
                L30 -25
                H60
                L22 -70
                H43Z
            " fill="${c}"/>

        </g>

    `;


    // FLOATING ISLANDS

    const island = (x, y, s) => `

        <g transform="translate(${x} ${y}) scale(${s})">

            <path d="
                M-150 0
                L-100 75
                -20 170
                45 110
                150 0Z
            " fill="#608699"/>

            <path d="
                M-100 75
                L-20 170
                15 55
                45 110
            " fill="#3e657d"/>

            <ellipse rx="155" ry="28"
                     fill="#4b976b"/>

            <ellipse cy="-9" rx="140" ry="17"
                     fill="#a8d88d"/>

            <path d="
                M45 0
                Q25 65 45 140
                T35 240
            " fill="none"
               stroke="#d2fbff"
               stroke-width="14"
               class="shimmer"/>

            ${tree(-65, -15, .5, '#28674f')}

            ${tree(-12, -15, .35, '#3d845b')}

        </g>

    `;


    // FISH

    const fish = (x, y, s, c) => `

        <g transform="translate(${x} ${y}) scale(${s})"
           fill="${c}">

            <ellipse rx="28" ry="14"/>

            <path d="M-22 0 L-46 -20 V20Z"/>

            <circle cx="14" cy="-4"
                    r="3" fill="#173c52"/>

        </g>

    `;


    // DECORATIVE HOT-AIR BALLOONS

    const hotAir = (x, y, s, c) => `

        <g transform="translate(${x} ${y}) scale(${s})">

            <ellipse rx="43" ry="52"
                     fill="${c}"/>

            <ellipse rx="17" ry="52"
                     fill="white"
                     opacity=".24"/>

            <ellipse cx="-15" cy="-24"
                     rx="12" ry="18"
                     fill="white"
                     opacity=".28"/>

            <path d="
                M-15 45 L-9 70
                M15 45 L9 70
            " fill="none"
               stroke="#79583e"
               stroke-width="3"/>

            <rect x="-14" y="69"
                  width="28" height="17"
                  rx="4" fill="#a77c4d"/>

        </g>

    `;

    let art = '';


// ==========================================
// LEVEL 1 — SKY AND FLOATING ISLANDS
// ==========================================

    if (k === 0) {

        art = `

            <circle cx="1300" cy="150"
                    r="95"
                    fill="#fff4c5"
                    opacity=".9"/>

            <g class="slow-drift" opacity=".7">

                ${cloud(170, 160, 1.4)}

                ${cloud(720, 110, 1.2)}

                ${cloud(1350, 240, 1.5)}

            </g>

            <path d="
                M0 750
                L230 430
                460 690
                780 390
                1100 700
                1400 460
                1600 740
                V900 H0Z
            " fill="${far}" opacity=".5"/>

            <path d="
                M0 800
                Q400 620 800 800
                T1600 760
                V900 H0Z
            " fill="${near}" opacity=".65"/>

            <g opacity=".65">

                ${island(280, 400, .55)}

                ${island(1120, 350, .45)}

                ${island(1460, 450, .6)}

            </g>

            <g class="drift">

                ${island(40, 690, 1.65)}

                ${island(1500, 650, 1.5)}

            </g>

            <g class="slow-drift">

                ${hotAir(220, 210, .85, '#e5a45c')}

                ${hotAir(1250, 370, .6, '#b58bd8')}

                ${hotAir(1050, 150, .4, '#ef8e95')}

            </g>

            <g opacity=".6" class="slow-drift">

                ${cloud(350, 850, 2)}

                ${cloud(1050, 860, 2.4)}

            </g>

        `;

    }


// ==========================================
// LEVEL 2 — MOUNTAINS AND LAKE
// ==========================================

    if (k === 1) {

        art = `

            <circle cx="1280" cy="140"
                    r="85" fill="#fff2c2"/>

            <g class="slow-drift" opacity=".7">

                ${cloud(220, 150, 1.3)}

                ${cloud(850, 100, 1.2)}

            </g>

            <path d="
                M0 670
                L250 170
                500 540
                800 100
                1100 540
                1400 200
                1600 670Z
            " fill="${far}"/>

            <path d="
                M170 300 L250 170
                340 300 250 260Z

                M690 250 L800 100
                920 260 800 220Z

                M1320 320 L1400 200
                1500 330 1400 290Z
            " fill="#f3fbff"/>

            <path d="
                M0 650
                Q300 460 650 670
                T1250 610
                T1600 650
                V900 H0Z
            " fill="${near}"/>

            <ellipse cx="800" cy="790"
                     rx="600" ry="105"
                     fill="#8bc9d7"/>

            <g stroke="#d7f4f5"
               opacity=".5"
               class="shimmer">

                ${repeat(12, i => `

                    <path d="
                        M${350 + i * 60}
                        ${760 + i % 3 * 25}
                        h${50 + i % 4 * 20}
                    " stroke-width="3"/>

                `)}

            </g>

            ${repeat(17, i =>

                tree(
                    i * 105,
                    850 + Math.sin(i) * 35,
                    .65 + i % 3 * .3,
                    ground
                )

            )}

        `;

    }


// ==========================================
// LEVEL 3 — UNDERWATER
// ==========================================

    if (k === 2) {

        art = `

            <g fill="#e2ffff"
               opacity=".15"
               class="shimmer">

                ${repeat(6, i => `

                    <path d="
                        M${i * 300} 0
                        h90
                        l420 900
                        h-240Z
                    "/>

                `)}

            </g>

            <g class="drift">

                ${fish(240, 250, 1.4, '#c1efef')}

                ${fish(340, 285, .8, '#c1efef')}

                ${fish(1180, 360, 1.7, '#ffd17d')}

                ${fish(1280, 410, 1, '#eca2bd')}

                ${fish(600, 180, .6, '#e1f8f8')}

            </g>

            <path d="
                M0 730
                Q300 650 600 760
                T1200 720
                T1600 750
                V900 H0Z
            " fill="${near}"/>

            ${repeat(22, i => `

                <path d="
                    M${i * 78} 900
                    q-55 -100
                    10 -${90 + i % 5 * 25}
                " fill="none"
                   stroke="${i % 2
                        ? '#3ab8a4'
                        : '#217e88'}"
                   stroke-width="15"
                   stroke-linecap="round"/>

            `)}

            <g class="shimmer"
               fill="none"
               stroke="#c9ffff"
               stroke-width="2"
               opacity=".6">

                ${repeat(35, i => `

                    <circle
                        cx="${i * 137 % 1600}"
                        cy="${i * 83 % 900}"
                        r="${3 + i % 9}"
                    />

                `)}

            </g>

        `;

    }


// ==========================================
// LEVEL 4 — DESERT
// ==========================================

    if (k === 3) {

        art = `

            <circle cx="1160" cy="240"
                    r="125" fill="#fff0ad"/>

            <path d="
                M0 570
                Q350 310 750 560
                T1600 520
                V900 H0Z
            " fill="${far}"/>

            <path d="
                M0 680
                Q400 450 800 680
                T1600 620
                V900 H0Z
            " fill="${near}"/>

            <path d="
                M0 800
                Q400 590 850 780
                T1600 730
                V900 H0Z
            " fill="${ground}"/>

            <ellipse cx="1290" cy="830"
                     rx="280" ry="55"
                     fill="#79bdb2"/>

            ${[120, 240, 1400, 1510].map(x => `

                <g transform="translate(${x} 850)">

                    <path d="
                        M0 0
                        Q-20 -80 8 -155
                    " stroke="#81573c"
                       stroke-width="14"
                       fill="none"/>

                    <path d="
                        M8 -155

                        Q-85 -215 -120 -145
                        Q-45 -180 8 -155

                        Q90 -220 135 -140
                        Q65 -180 8 -155

                        Q-20 -240 25 -250
                        Q40 -200 8 -155

                        Q-100 -150 -85 -80
                        Q-50 -130 8 -155

                        Q100 -150 90 -85
                        Q50 -130 8 -155
                    " fill="#397f60"/>

                </g>

            `).join('')}

            <g fill="#fff3cd"
               opacity=".45"
               class="slow-drift">

                ${repeat(25, i => `

                    <circle
                        cx="${i * 157 % 1600}"
                        cy="${500 + i * 71 % 350}"
                        r="2"
                    />

                `)}

            </g>

        `;

    }


// ==========================================
// LEVEL 5 — SPACE
// ==========================================

    if (k === 4) {

        art = `

            <g class="shimmer">

                ${repeat(180, i => `

                    <circle
                        cx="${i * 137.5 % 1600}"
                        cy="${i * 83.7 % 900}"
                        r="${1 + i % 4 * .6}"
                        fill="white"
                        opacity="${.3 + i % 6 * .1}"
                    />

                `)}

            </g>

            <ellipse cx="750" cy="350"
                     rx="650" ry="180"
                     fill="#bc94ec"
                     opacity=".15"
                     transform="rotate(-25 750 350)"/>

            <g class="slow-drift">

                <circle cx="1250" cy="240"
                        r="125"
                        fill="#bc93d8"/>

                <ellipse cx="1250" cy="240"
                         rx="215" ry="42"
                         fill="none"
                         stroke="#e3cdef"
                         stroke-width="18"
                         transform="rotate(-25 1250 240)"/>

                <circle cx="180" cy="180"
                        r="70"
                        fill="#72a9d1"/>

                <circle cx="480" cy="110"
                        r="24"
                        fill="#e9ae91"/>

            </g>

            <path d="
                M0 750
                Q250 650 450 760
                T900 730
                T1600 700
                V900 H0Z
            " fill="${near}"/>

            <path d="
                M0 850
                Q450 720 850 830
                T1600 790
                V900 H0Z
            " fill="${ground}"/>

        `;

    }


// ==========================================
// LEVEL 6 — FOREST AND WATERFALL
// ==========================================

    if (k === 5) {

        art = `

            <circle cx="800" cy="160"
                    r="110"
                    fill="#fff8cc"
                    opacity=".9"/>

            <g opacity=".65">

                ${repeat(18, i =>

                    tree(
                        i * 100,
                        650,
                        1.5 + i % 4 * .35,
                        far
                    )

                )}

            </g>

            <path d="
                M0 690
                Q300 570 650 720
                T1250 670
                T1600 700
                V900 H0Z
            " fill="${near}"/>

            <path d="
                M1030 500
                L1180 500
                1250 800
                950 800Z
            " fill="#688c80"/>

            <path d="
                M1080 500
                Q1040 650 1100 790
                H1180
                Q1130 650 1160 500Z
            " fill="#cef8f0"
               class="shimmer"/>

            <ellipse cx="1140" cy="810"
                     rx="290" ry="60"
                     fill="#87d6cd"/>

            ${tree(30, 850, 3.1, ground)}

            ${tree(190, 880, 2.3, ground)}

            ${tree(1480, 850, 3, ground)}

            <g class="shimmer" fill="#fff7ac">

                ${repeat(45, i => `

                    <circle
                        cx="${i * 137 % 1600}"
                        cy="${300 + i * 83 % 550}"
                        r="${2 + i % 3}"
                    />

                `)}

            </g>

        `;

    }


    // COMPLETE SVG

    return `

        <svg xmlns="http://www.w3.org/2000/svg"
             viewBox="0 0 1600 900"
             preserveAspectRatio="xMidYMid slice">

            <defs>

                <linearGradient id="${id}"
                                x1="0%"
                                y1="0%"
                                x2="0%"
                                y2="100%">

                    <stop offset="0%"
                          stop-color="${top}"/>

                    <stop offset="100%"
                          stop-color="${bottom}"/>

                </linearGradient>

            </defs>

            <rect width="1600"
                  height="900"
                  fill="url(#${id})"/>

            ${art}

        </svg>

    `;

}


// ==========================================
// 5. DISPLAY LANDSCAPE
// ==========================================

function setLandscape(index) {

    $('landscape').innerHTML =
        landscape(index, 'mainLandscape');

}


// ==========================================
// 6. SCREEN MANAGEMENT
// ==========================================

const screens = [

    'landingPage',
    'speedScreen',
    'gameScreen',
    'gameOverScreen'

];

function showScreen(id) {

    screens.forEach(name => {

        $(name).hidden = name !== id;

    });

}


// ==========================================
// 7. GAME VARIABLES
// ==========================================

let selectedLevel = 0;

let selectedSpeed = 0;

let score = 0;

let lives = 3;

let gameActive = false;

let timer = null;

let wordPool = [];

let nextSpawn = 0;

let voiceEnabled = true;

const area = $('gameArea');

const input = $('typeInput');


// ==========================================
// 8. POPPING SOUND
// ==========================================

// Both balloons use the existing pop.mp3 file.

const popSound = new Audio('./pop.mp3');

const bonusSound = new Audio('./pop.mp3');

popSound.volume = 0.7;

bonusSound.volume = 0.8;

function playSound(bonus) {

    const audio = bonus ? bonusSound : popSound;

    try {

        audio.currentTime = 0;

        audio.play().catch(() => {});

    } catch (error) {

        console.warn('Pop sound unavailable.');

    }

}


// ==========================================
// 9. AUSTRALIAN ENGLISH PRONUNCIATION
// ==========================================

const speechSupported =

    'speechSynthesis' in window

    && 'SpeechSynthesisUtterance' in window;

let englishVoice = null;

let currentSpeech = null;


// Choose the best available English voice.

function loadVoices() {

    if (!speechSupported) return;

    const voices = window.speechSynthesis.getVoices();

    englishVoice =

        voices.find(v =>

            v.lang.toLowerCase() === 'en-au'

        )

        || voices.find(v =>

            v.lang.toLowerCase() === 'en-gb'

        )

        || voices.find(v =>

            v.lang.toLowerCase().startsWith('en')

        )

        || null;

}

if (speechSupported) {

    loadVoices();

    window.speechSynthesis.addEventListener(

        'voiceschanged',

        loadVoices

    );

}


// Explicit letter names for clearer pronunciation.

const letterNames = {

    a: 'ay',
    b: 'bee',
    c: 'see',
    d: 'dee',
    e: 'ee',
    f: 'eff',
    g: 'jee',
    h: 'aitch',
    i: 'eye',
    j: 'jay',
    k: 'kay',
    l: 'ell',
    m: 'em',
    n: 'en',
    o: 'oh',
    p: 'pee',
    q: 'cue',
    r: 'ar',
    s: 'ess',
    t: 'tee',
    u: 'you',
    v: 'vee',
    w: 'double you',
    x: 'ex',
    y: 'why',
    z: 'zed'

};


// Number pronunciation.

const numberNames = {

    '1': 'one',
    '2': 'two',
    '3': 'three',
    '4': 'four',
    '5': 'five',
    '6': 'six',
    '7': 'seven',
    '8': 'eight',
    '9': 'nine',
    '10': 'ten'

};


// Convert letters and numbers into spoken text.

function getPronunciation(word) {

    const text = String(word).trim();

    const lowercase = text.toLowerCase();

    if (/^[a-z]$/i.test(text)) {

        return letterNames[lowercase];

    }

    if (numberNames[text]) {

        return numberNames[text];

    }

    // Use the verb pronunciation of read and close.

    if (lowercase === 'read') return 'reed';

    if (lowercase === 'close') return 'cloze';

    return text;

}


// Speak a letter, number or action word.

function speakWord(word) {

    if (!speechSupported || !voiceEnabled) return;

    if (!gameActive) return;

    try {

        window.speechSynthesis.cancel();

        loadVoices();

        const speech = new SpeechSynthesisUtterance(

            getPronunciation(word)

        );

        speech.lang = englishVoice

            ? englishVoice.lang

            : 'en-AU';

        speech.rate = 0.8;

        speech.pitch = 1;

        speech.volume = 1;

        if (englishVoice) {

            speech.voice = englishVoice;

        }

        currentSpeech = speech;

        window.speechSynthesis.speak(speech);

    } catch (error) {

        console.warn('Pronunciation unavailable.');

    }

}


// Stop pronunciation when leaving the game.

function stopSpeaking() {

    if (speechSupported) {

        window.speechSynthesis.cancel();

    }

    currentSpeech = null;

}


// ==========================================
// 10. SOUND ON/OFF BUTTON
// ==========================================

// Created automatically.
// No HTML changes required.

const soundButton = document.createElement('button');

soundButton.type = 'button';

soundButton.id = 'soundToggle';

soundButton.className = 'nav-button';

soundButton.textContent = 'Voice: On';

soundButton.setAttribute('aria-pressed', 'true');

soundButton.hidden = !speechSupported;

const gameHeader = document.querySelector('.game-header');

if (gameHeader) {

    gameHeader.appendChild(soundButton);

}

soundButton.addEventListener('click', () => {

    voiceEnabled = !voiceEnabled;

    soundButton.textContent = voiceEnabled

        ? 'Voice: On'

        : 'Voice: Off';

    soundButton.setAttribute(

        'aria-pressed',

        String(voiceEnabled)

    );

    if (!voiceEnabled) {

        stopSpeaking();

    } else {

        const balloons = getBalloons();

        if (balloons.length) {

            speakWord(balloons[0].textContent);

        }

    }

    input.focus();

});


// ==========================================
// 11. CREATE LANDING PAGE CARDS
// ==========================================

levels.forEach((level, index) => {

    const button = document.createElement('button');

    button.type = 'button';

    button.className = 'level-card';

    button.innerHTML = `

        <div class="card-art"
             aria-hidden="true">

            ${landscape(index, 'cardSky' + index)}

        </div>

        <div class="card-content">

            <small>LEVEL ${index + 1}</small>

            <span class="example">

                ${level.example}

            </span>

            <strong>${level.name}</strong>

        </div>

    `;

    button.addEventListener('click', () => {

        selectedLevel = index;

        setLandscape(index);

        $('chosenLevel').textContent = level.name;

        showScreen('speedScreen');

    });

    $('levels').appendChild(button);

});


// ==========================================
// 12. ILLUSTRATED SPEED SELECTION
// ==========================================

speeds.forEach((name, index) => {

    const button = document.createElement('button');

    button.type = 'button';

    button.className = 'speed-card';

    const colors = [

        '#37a77b',
        '#e8a12c',
        '#d95869'

    ];

    const backgrounds = [

        '#e5f8ec',
        '#fff4da',
        '#ffe9eb'

    ];

    const descriptions = [

        'Slow',
        'Normal',
        'Fast'

    ];

    const color = colors[index];

    button.style.setProperty('--color', color);

    button.style.setProperty(

        '--card-bg',

        backgrounds[index]

    );

    button.innerHTML = `

        <div class="speed-art">

            <svg viewBox="0 0 200 220"
                 aria-hidden="true">

                <defs>

                    <radialGradient
                        id="speedBalloon${index}"
                        cx="30%" cy="25%" r="80%">

                        <stop offset="0%"
                              stop-color="white"/>

                        <stop offset="45%"
                              stop-color="${color}"/>

                        <stop offset="100%"
                              stop-color="${color}"/>

                    </radialGradient>

                </defs>

                <g fill="white" opacity=".8">

                    <ellipse cx="30" cy="65"
                             rx="28" ry="10"/>

                    <circle cx="30" cy="55"
                            r="15"/>

                    <ellipse cx="170" cy="125"
                             rx="30" ry="10"/>

                </g>

                <g class="speed-balloon">

                    <path d="
                        M100 15
                        C0 15 15 135 78 165
                        L122 165
                        C185 135 200 15 100 15Z
                    " fill="url(#speedBalloon${index})"/>

                    <path d="
                        M100 15
                        C45 45 50 125 85 165

                        M100 15
                        C155 45 150 125 115 165
                    " fill="none"
                       stroke="white"
                       stroke-width="3"
                       opacity=".45"/>

                    <ellipse cx="65" cy="55"
                             rx="17" ry="25"
                             fill="white"
                             opacity=".3"/>

                    <text x="100" y="105"
                          font-size="58"
                          font-weight="bold"
                          text-anchor="middle"
                          fill="white">a</text>

                    <path d="
                        M78 165 L84 192
                        M122 165 L116 192
                    " fill="none"
                       stroke="#896442"
                       stroke-width="4"/>

                    <rect x="76" y="190"
                          width="48" height="25"
                          rx="5"
                          fill="#ad794a"/>

                    <path d="
                        M84 192 V212
                        M96 192 V212
                        M108 192 V212
                    " stroke="#d4a572"
                       stroke-width="3"/>

                </g>

            </svg>

        </div>

        <strong class="speed-name">

            ${name}

        </strong>

        <span class="speed-description">

            ${descriptions[index]}

        </span>

    `;

    button.addEventListener('click', () => {

        selectedSpeed = index;

        startGame();

    });

    $('speeds').appendChild(button);

});


// ==========================================
// 13. ACTIVE BALLOONS
// ==========================================

function getBalloons() {

    return Array.from(

        area.querySelectorAll('.balloon:not(.pop)')

    );

}


// ==========================================
// 14. RANDOMISE WORDS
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
// 15. STOP GAME
// ==========================================

function stopGame() {

    gameActive = false;

    clearInterval(timer);

    timer = null;

    stopSpeaking();

    area.replaceChildren();

    input.value = '';

}


// ==========================================
// 16. RETURN TO LANDING PAGE
// ==========================================

function goHome() {

    stopGame();

    setLandscape(0);

    showScreen('landingPage');

}


// ==========================================
// 17. UPDATE SCORE AND LIVES
// ==========================================

function updateScore() {

    $('score').textContent = score;

    $('lives').textContent = lives;

    $('progressBar').style.width =

        Math.min(

            score / targetScore * 100,

            100

        ) + '%';

}


// ==========================================
// 18. START GAME
// ==========================================

function startGame() {

    stopGame();

    score = 0;

    lives = 3;

    gameActive = true;

    setLandscape(selectedLevel);

    showScreen('gameScreen');

    $('level').textContent =

        levels[selectedLevel].name

        + ' | '

        + speeds[selectedSpeed];

    updateScore();

    shuffleWords();

    nextSpawn = 0;

    input.focus();

    spawnBalloon();

    timer = setInterval(spawnBalloon, 500);

}


// ==========================================
// 19. CREATE BALLOONS
// ==========================================

function spawnBalloon() {

    if (!gameActive) return;

    if (Date.now() < nextSpawn) return;

    if (

        getBalloons().length

        >= maximumBalloons[selectedSpeed]

    ) return;


    // Select a random word.

    if (!wordPool.length) {

        shuffleWords();

    }

    const others = getBalloons();

    const index = wordPool.findIndex(word =>

        !others.some(b => b.textContent === word)

    );

    if (index < 0) return;

    const word = wordPool.splice(index, 1)[0];


    // Create balloon.

    const balloon = document.createElement('div');

    const colors = [

        'red',
        'blue',
        'green',
        'yellow',
        'purple'

    ];

    const color = colors[

        Math.floor(Math.random() * colors.length)

    ];

    balloon.className = 'balloon ' + color;

    balloon.textContent = word;

    balloon.style.cursor = 'pointer';

    balloon.title = 'Click to listen';


    // Golden bonus balloon.

    if (Math.random() < 0.16) {

        balloon.classList.add('bonus');

    }


    // Large readable text.

    balloon.style.fontSize =

        word.length <= 2

            ? 'clamp(36px, 5vw, 76px)'

            : word.length >= 6

                ? 'clamp(23px, 2.8vw, 40px)'

                : 'clamp(28px, 3.5vw, 48px)';


    // Balloon speed.

    balloon.style.animationDuration =

        levels[selectedLevel].duration[selectedSpeed]

        + 's';

    area.appendChild(balloon);

    positionBalloon(balloon, others);

    fitText(balloon);


    // NEW: Automatically pronounce the balloon.

    speakWord(word);


    // NEW: Click a balloon to hear it again.

    balloon.addEventListener('click', () => {

        if (

            gameActive

            && !balloon.classList.contains('pop')

        ) {

            speakWord(word);

            input.focus();

        }

    });


    // Prevent clicking from losing typing focus.

    balloon.addEventListener('mousedown', event => {

        event.preventDefault();

    });


    // Lose a life when a balloon escapes.

    balloon.addEventListener('animationend', event => {

        if (

            event.animationName === 'float'

            && gameActive

            && balloon.isConnected

            && !balloon.classList.contains('pop')

        ) {

            balloon.remove();

            lives = Math.max(0, lives - 1);

            updateScore();

            if (lives === 0) {

                finishGame(false);

            }

        }

    });

    nextSpawn = Date.now() + intervals[selectedSpeed];

}


// ==========================================
// 20. BALLOON POSITIONING
// ==========================================

function positionBalloon(balloon, others) {

    const maxLeft = Math.max(

        0,

        area.clientWidth - balloon.offsetWidth - 8

    );

    let best = Math.random() * maxLeft;

    let bestDistance = -1;

    for (let i = 0; i < 30; i++) {

        const candidate = Math.random() * maxLeft;

        const distance = others.length

            ? Math.min(

                ...others.map(other =>

                    Math.abs(

                        candidate + balloon.offsetWidth / 2

                        - other.offsetLeft

                        - other.offsetWidth / 2

                    )

                )

            )

            : Infinity;

        if (distance > bestDistance) {

            best = candidate;

            bestDistance = distance;

        }

    }

    balloon.style.left = best + 'px';

}


// ==========================================
// 21. FIT TEXT INSIDE BALLOONS
// ==========================================

function fitText(balloon) {

    const canvas = document.createElement('canvas');

    const context = canvas.getContext('2d');

    if (!context) return;

    const style = getComputedStyle(balloon);

    let size = parseFloat(style.fontSize);

    const width = balloon.clientWidth * 0.8;

    context.font = `900 ${size}px Arial`;

    while (

        context.measureText(balloon.textContent).width > width

        && size > 16

    ) {

        size--;

        context.font = `900 ${size}px Arial`;

    }

    balloon.style.fontSize = size + 'px';

}


// ==========================================
// 22. CHECK TYPED ANSWERS
// ==========================================

function checkAnswer(force = false) {

    if (!gameActive) return;

    const typed = input.value.trim();

    if (!typed) return;

    const balloons = getBalloons();


    // Allow students to type 10
    // when 1 is also visible.

    const longerMatch = balloons.some(balloon =>

        balloon.textContent.startsWith(typed)

        && balloon.textContent.length > typed.length

    );

    if (!force && longerMatch) return;


    // Exact case-sensitive matching.

    const matching = balloons.find(

        balloon => balloon.textContent === typed

    );

    if (matching) {

        input.value = '';

        popBalloon(matching);

        return;

    }


    // Clear incorrect typing automatically.

    const validPrefix = balloons.some(balloon =>

        balloon.textContent.startsWith(typed)

    );

    if (force || !validPrefix) {

        input.value = '';

    }

}


// ==========================================
// 23. POP BALLOON
// ==========================================

function popBalloon(balloon) {

    if (!gameActive) return;

    const bonus = balloon.classList.contains('bonus');

    const rect = balloon.getBoundingClientRect();

    const areaRect = area.getBoundingClientRect();

    const x = rect.left - areaRect.left + rect.width / 2;

    const y = rect.top - areaRect.top + rect.height / 2;


    // Freeze balloon before popping.

    balloon.style.bottom = getComputedStyle(balloon).bottom;

    balloon.classList.add('pop');

    setTimeout(() => balloon.remove(), 300);


    // Colourful particles.

    const particleColors = [

        '#ffffff',
        '#ffda70',
        '#79e8be',
        '#ffa3cf',
        '#9ccaff'

    ];

    for (let i = 0; i < 24; i++) {

        const particle = document.createElement('i');

        particle.className = 'particle';

        particle.style.left = x + 'px';

        particle.style.top = y + 'px';

        particle.style.background =

            particleColors[i % particleColors.length];

        const angle = Math.random() * Math.PI * 2;

        const distance = 70 + Math.random() * 130;

        particle.style.setProperty(

            '--dx',

            Math.cos(angle) * distance + 'px'

        );

        particle.style.setProperty(

            '--dy',

            Math.sin(angle) * distance + 'px'

        );

        area.appendChild(particle);

        setTimeout(() => particle.remove(), 750);

    }


    // Floating score.

    const points = document.createElement('span');

    points.className = 'points';

    points.textContent = bonus ? '+5' : '+1';

    points.style.left = x + 'px';

    points.style.top = y + 'px';

    area.appendChild(points);

    setTimeout(() => points.remove(), 1100);


    // Update score.

    score += bonus ? 5 : 1;

    playSound(bonus);

    updateScore();


    // Winning condition.

    if (score >= targetScore) {

        finishGame(true);

        return;

    }


    // Bring the next balloon sooner.

    if (!getBalloons().length) {

        nextSpawn = Math.min(

            nextSpawn,

            Date.now() + 1500

        );

    }

    input.focus();

}


// ==========================================
// 24. GAME OVER
// ==========================================

function finishGame(win) {

    stopGame();

    $('endTitle').textContent =

        win ? 'Excellent! You win!' : 'Well done!';

    $('finalScore').textContent =

        'Your score: ' + score;

    showScreen('gameOverScreen');

    if (win) {

        celebrate();

    }

}


// ==========================================
// 25. WINNING CONFETTI
// ==========================================

function celebrate() {

    const colors = [

        '#ffd76a',
        '#72eac1',
        '#fca5d1',
        '#93c5fd'

    ];

    for (let i = 0; i < 100; i++) {

        const piece = document.createElement('i');

        piece.className = 'confetti';

        piece.style.left = Math.random() * 100 + 'vw';

        piece.style.background = colors[i % colors.length];

        piece.style.animationDelay = Math.random() + 's';

        document.body.appendChild(piece);

        setTimeout(() => piece.remove(), 5200);

    }

}


// ==========================================
// 26. KEYBOARD EVENTS
// ==========================================

input.addEventListener('input', event => {

    if (!event.isComposing) {

        checkAnswer();

    }

});

input.addEventListener('compositionend', () => {

    checkAnswer();

});

input.addEventListener('keydown', event => {

    if (

        event.key === 'Enter'

        && !event.isComposing

    ) {

        event.preventDefault();

        checkAnswer(true);

    }

});


// ==========================================
// 27. NAVIGATION BUTTONS
// ==========================================

$('back').addEventListener('click', goHome);

$('change').addEventListener('click', goHome);

$('home').addEventListener('click', goHome);

$('restartBtn').addEventListener('click', startGame);


// ==========================================
// 28. FULL SCREEN
// ==========================================

if (!document.documentElement.requestFullscreen) {

    $('full').hidden = true;

}

$('full').addEventListener('click', async () => {

    try {

        if (document.fullscreenElement) {

            await document.exitFullscreen();

        } else {

            await document.documentElement.requestFullscreen();

        }

    } catch (error) {

        console.warn('Full screen unavailable.');

    }

    input.focus();

});

document.addEventListener('fullscreenchange', () => {

    $('full').textContent =

        document.fullscreenElement

            ? 'Exit full screen'

            : 'Full screen';

});


// ==========================================
// 29. RESPONSIVE BALLOON POSITIONING
// ==========================================

window.addEventListener('resize', () => {

    getBalloons().forEach(balloon => {

        const maxLeft = Math.max(

            0,

            area.clientWidth - balloon.offsetWidth

        );

        balloon.style.left = Math.min(

            parseFloat(balloon.style.left) || 0,

            maxLeft

        ) + 'px';

        fitText(balloon);

    });

});


// ==========================================
// 30. INITIALISE GAME
// ==========================================

goHome();


// ==========================================
// END OF BALLOON POP
// ==========================================
