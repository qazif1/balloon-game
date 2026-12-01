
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
    ['Small Letters', 'a b c', lower],
    ['Capital Letters', 'A B C', upper],
    ['Mixed Letters', 'a B c', [...lower, ...upper]],
    ['Numbers', '1 2 3', numbers],
    ['Letters and Numbers', 'A 5 b',
        [...lower, ...upper, ...numbers]],
    ['Action Words', 'cook',
        'close dance draw drink eat jump listen open play read run sing sit sleep stand swim walk wash write cook'.split(' ')]
];


// ==========================================
// 2. SPEED SETTINGS
// ==========================================

const speeds = ['Slow', 'Medium', 'Fast'];

const durations = [
    [40, 30, 20],
    [40, 30, 20],
    [40, 30, 20],
    [40, 30, 20],
    [45, 35, 25],
    [60, 45, 30]
];

const intervals = [12000, 8000, 5000];


// ==========================================
// 3. LANDSCAPE COLOURS
// ==========================================

const palettes = [
    ['#278cc9', '#d1f5ef', '#83b9cf', '#449c9c', '#246e69'],
    ['#448ac5', '#e6f4ef', '#a2b8d1', '#638e85', '#285c51'],
    ['#48cbd9', '#07365c', '#278da6', '#176a85', '#10485e'],
    ['#d97565', '#ffe6ab', '#e9b777', '#ce8e4c', '#a86a40'],
    ['#17133e', '#594b98', '#65538d', '#423568', '#241c47'],
    ['#69b8b4', '#e3f4c3', '#87b9a1', '#438d73', '#185747']
];

const repeat = (n, fn) =>
    Array.from({ length: n }, (_, i) => fn(i)).join('');


// ==========================================
// 4. LANDSCAPE ENGINE
// ==========================================

function landscape(k, id) {

    const [top, bottom, far, near, ground] = palettes[k];


    // CLOUDS

    const cloud = (x, y, s) => `

        <g transform="translate(${x} ${y}) scale(${s})"
           fill="#fff">

            <ellipse rx="100" ry="25"/>

            <circle cx="-42" cy="-15" r="35"/>

            <circle cy="-30" r="45"/>

            <circle cx="48" cy="-12" r="32"/>

        </g>

    `;


    // TREES

    const tree = (x, y, s, c) => `

        <g transform="translate(${x} ${y}) scale(${s})">

            <rect x="-5" y="-10"
                  width="10" height="35"
                  fill="#70533e"/>

            <path d="
                M0 -150
                L-42 -70
                H-22
                L-60 -25
                H-30
                L-75 15
                H75
                L30 -25
                H60
                L22 -70
                H42Z
            " fill="${c}"/>

        </g>

    `;


    // FLOATING ISLANDS

    const island = (x, y, s) => `

        <g transform="translate(${x} ${y}) scale(${s})">

            <path d="
                M-145 0
                L-95 75
                -20 170
                35 105
                145 0Z
            " fill="#547b91"/>

            <path d="
                M-95 75
                L-20 170
                10 55
                35 105
            " fill="#355c73"/>

            <ellipse rx="150" ry="25"
                     fill="#408e65"/>

            <ellipse cy="-8" rx="135" ry="15"
                     fill="#a1d68c"/>

            <path d="
                M40 0
                Q20 70 40 150
                T30 230
            " stroke="#d0faff"
               stroke-width="12"
               fill="none"
               class="shimmer"/>

            ${tree(-60, -15, .4, '#28634e')}

            ${tree(-15, -15, .3, '#367d57')}

        </g>

    `;


    // FISH

    const fish = (x, y, s, c) => `

        <g transform="translate(${x} ${y}) scale(${s})"
           fill="${c}">

            <ellipse rx="26" ry="13"/>

            <path d="M-20 0 L-45 -19 V19Z"/>

            <circle cx="13" cy="-3"
                    r="2" fill="#123"/>

        </g>

    `;


    let art = '';


    // ======================================
    // LEVEL 1 — SMALL LETTERS
    // Floating islands and waterfalls
    // ======================================

    if (k === 0) {

        art = `

            <g class="slow-drift" opacity=".6">

                ${cloud(180, 140, 1.4)}

                ${cloud(700, 100, 1)}

                ${cloud(1250, 180, 1.6)}

            </g>

            <g opacity=".45">

                ${island(220, 390, .55)}

                ${island(1050, 340, .45)}

                ${island(1450, 400, .65)}

            </g>

            <g class="drift">

                ${island(40, 680, 1.7)}

                ${island(1480, 650, 1.5)}

            </g>

            <g opacity=".45" class="slow-drift">

                ${cloud(420, 760, 1.7)}

                ${cloud(950, 780, 2)}

            </g>

        `;

    }


    // ======================================
    // LEVEL 2 — CAPITAL LETTERS
    // Mountains and lakes
    // ======================================

    if (k === 1) {

        art = `

            <circle cx="1250" cy="140"
                    r="80" fill="#fff3c4"/>

            <g class="slow-drift" opacity=".6">

                ${cloud(200, 140, 1.3)}

                ${cloud(900, 100, 1.2)}

            </g>

            <path d="
                M0 650
                L250 170
                490 520
                800 100
                1110 520
                1400 210
                1600 650Z
            " fill="${far}"/>

            <path d="
                M170 280
                L250 170
                330 285
                250 250Z

                M700 240
                L800 100
                910 255
                800 215Z

                M1320 315
                L1400 210
                1490 320
                1400 290Z
            " fill="#f4fbff"/>

            <path d="
                M0 640
                Q300 460 650 660
                T1250 610
                T1600 650
                V900 H0Z
            " fill="${near}"/>

            <ellipse cx="800" cy="790"
                     rx="550" ry="95"
                     fill="#8dc7d3"/>

            <g>

                ${repeat(16, i =>
                    tree(
                        i * 110,
                        850 + Math.sin(i) * 35,
                        .6 + i % 3 * .25,
                        ground
                    )
                )}

            </g>

        `;

    }


    // ======================================
    // LEVEL 3 — MIXED LETTERS
    // Underwater landscape
    // ======================================

    if (k === 2) {

        art = `

            <g fill="#d9ffff"
               opacity=".15"
               class="shimmer">

                ${repeat(5, i => `

                    <path d="
                        M${i * 350} 0
                        h100
                        l420 900
                        h-250Z
                    "/>

                `)}

            </g>

            <g class="drift">

                ${fish(250, 250, 1.4, '#b8e9e8')}

                ${fish(350, 280, .8, '#b8e9e8')}

                ${fish(1150, 380, 1.6, '#f7bc62')}

                ${fish(1250, 350, .8, '#e7a2b8')}

            </g>

            <path d="
                M0 730
                Q300 670 600 760
                T1200 720
                T1600 750
                V900 H0Z
            " fill="${near}"/>

            ${repeat(18, i => `

                <path d="
                    M${i * 95} 900
                    q-50 -110
                    10 -${90 + i % 4 * 30}
                " fill="none"
                   stroke="${i % 2
                        ? '#38b6a0'
                        : '#217f87'}"
                   stroke-width="16"
                   stroke-linecap="round"/>

            `)}

            <g class="shimmer"
               fill="none"
               stroke="#c8ffff"
               opacity=".6">

                ${repeat(30, i => `

                    <circle
                        cx="${i * 137 % 1600}"
                        cy="${i * 83 % 900}"
                        r="${3 + i % 8}"
                    />

                `)}

            </g>

        `;

    }


    // ======================================
    // LEVEL 4 — NUMBERS
    // Desert and oasis
    // ======================================

    if (k === 3) {

        art = `

            <circle cx="1150" cy="240"
                    r="115" fill="#fff0b0"/>

            <path d="
                M0 570
                Q350 310 750 560
                T1600 520
                V900 H0Z
            " fill="${far}"/>

            <path d="
                M0 670
                Q400 450 800 680
                T1600 620
                V900 H0Z
            " fill="${near}"/>

            <path d="
                M0 780
                Q400 590 850 780
                T1600 730
                V900 H0Z
            " fill="${ground}"/>

            <ellipse cx="1300" cy="820"
                     rx="270" ry="50"
                     fill="#75b8ad"/>

            ${[120, 230, 1400, 1510].map(x => `

                <g transform="translate(${x} 850)">

                    <path d="
                        M0 0
                        Q-20 -80 8 -155
                    " stroke="#80563c"
                       stroke-width="13"
                       fill="none"/>

                    <path d="
                        M8 -155
                        Q-80 -215 -115 -145
                        Q-45 -180 8 -155

                        Q90 -220 130 -140
                        Q65 -180 8 -155

                        Q-20 -240 25 -250
                        Q40 -200 8 -155

                        Q-100 -150 -85 -80
                        Q-50 -130 8 -155

                        Q100 -150 90 -85
                        Q50 -130 8 -155
                    " fill="#397d60"/>

                </g>

            `).join('')}

        `;

    }


    // ======================================
    // LEVEL 5 — LETTERS AND NUMBERS
    // Space, stars and planets
    // ======================================

    if (k === 4) {

        art = `

            <g class="shimmer">

                ${repeat(160, i => `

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
                     rx="620" ry="180"
                     fill="#b58de5"
                     opacity=".15"
                     transform="rotate(-25 750 350)"/>

            <g class="slow-drift">

                <circle cx="1250" cy="240"
                        r="125" fill="#bc92d4"/>

                <ellipse cx="1250" cy="240"
                         rx="210" ry="40"
                         fill="none"
                         stroke="#e0c9ed"
                         stroke-width="17"
                         transform="rotate(-25 1250 240)"/>

                <circle cx="180" cy="180"
                        r="65" fill="#649fc7"/>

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


    // ======================================
    // LEVEL 6 — ACTION WORDS
    // Forest and waterfalls
    // ======================================

    if (k === 5) {

        art = `

            <circle cx="800" cy="170"
                    r="110"
                    fill="#fff8cc"
                    opacity=".8"/>

            <g opacity=".6">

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
                M1080 510
                Q1040 650 1100 790
                H1180
                Q1130 650 1160 510Z
            " fill="#c6f3eb"
               class="shimmer"/>

            <ellipse cx="1140" cy="800"
                     rx="260" ry="55"
                     fill="#84d4cb"/>

            ${tree(30, 850, 3.1, ground)}

            ${tree(190, 880, 2.3, ground)}

            ${tree(1480, 850, 3, ground)}

            <g class="shimmer" fill="#fff7ac">

                ${repeat(35, i => `

                    <circle
                        cx="${i * 137 % 1600}"
                        cy="${300 + i * 83 % 550}"
                        r="3"
                    />

                `)}

            </g>

        `;

    }


    // RETURN COMPLETE LANDSCAPE

    return `

        <svg xmlns="http://www.w3.org/2000/svg"
             viewBox="0 0 1600 900"
             preserveAspectRatio="xMidYMid slice">

            <defs>

                <linearGradient id="${id}"
                                x2="0" y2="1">

                    <stop stop-color="${top}"/>

                    <stop offset="1"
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

function setLandscape(k) {

    $('landscape').innerHTML =
        landscape(k, 'mainSky');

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

function show(id) {

    screens.forEach(s => {

        $(s).hidden = s !== id;

    });

}


// ==========================================
// 7. GAME VARIABLES
// ==========================================

let level = 0;

let speed = 0;

let score = 0;

let lives = 3;

let active = false;

let timer = null;

let pool = [];

let next = 0;

const area = $('gameArea');

const input = $('typeInput');


// ==========================================
// 8. SOUND EFFECTS
// ==========================================

const sounds = [

    new Audio('pop.mp3'),

    new Audio('bonus-pop.mp3')

];

function sound(b) {

    const a = sounds[+b];

    a.currentTime = 0;

    a.play().catch(() => {});

}


// ==========================================
// 9. CREATE LANDING PAGE CARDS
// ==========================================

levels.forEach(([name, example], i) => {

    const b = document.createElement('button');

    b.className = 'level-card';

    b.innerHTML = `

        <div class="card-art"
             aria-hidden="true">

            ${landscape(i, 'cardSky' + i)}

        </div>

        <div class="card-content">

            <small>LEVEL ${i + 1}</small>

            <span class="example">

                ${example}

            </span>

            <strong>

                ${name}

            </strong>

        </div>

    `;

    b.onclick = () => {

        level = i;

        setLandscape(i);

        $('chosenLevel').textContent = name;

        show('speedScreen');

    };

    $('levels').append(b);

});


// ==========================================
// 10. CREATE SPEED BUTTONS
// ==========================================

speeds.forEach((name, i) => {

    const b = document.createElement('button');

    b.className = 'speed-card';

    b.style.setProperty(

        '--color',

        ['#24785e', '#94651e', '#a63e50'][i]

    );

    b.innerHTML = `

        <span aria-hidden="true">

            ${'●'.repeat(i + 1)}

        </span>

        ${name}

    `;

    b.onclick = () => {

        speed = i;

        start();

    };

    $('speeds').append(b);

});


// ==========================================
// 11. GET ACTIVE BALLOONS
// ==========================================

function balloons() {

    return [

        ...area.querySelectorAll(
            '.balloon:not(.pop)'
        )

    ];

}


// ==========================================
// 12. RANDOMISE WORDS
// ==========================================

function shuffle() {

    pool = [...levels[level][2]];

    for (let i = pool.length - 1; i > 0; i--) {

        const j = Math.floor(

            Math.random() * (i + 1)

        );

        [pool[i], pool[j]] =

            [pool[j], pool[i]];

    }

}


// ==========================================
// 13. STOP GAME
// ==========================================

function stop() {

    active = false;

    clearInterval(timer);

    area.replaceChildren();

    input.value = '';

}


// ==========================================
// 14. RETURN TO LANDING PAGE
// ==========================================

function home() {

    stop();

    setLandscape(0);

    show('landingPage');

}


// ==========================================
// 15. UPDATE SCORE AND LIVES
// ==========================================

function update() {

    $('score').textContent =

        `Score: ${score}`;

    $('lives').textContent =

        `Lives: ${lives}`;

    $('progressBar').style.width =

        Math.min(score, 100) + '%';

}


// ==========================================
// 16. START GAME
// ==========================================

function start() {

    stop();

    score = 0;

    lives = 3;

    active = true;

    setLandscape(level);

    show('gameScreen');

    $('level').textContent =

        levels[level][0] + ' | ' + speeds[speed];

    input.placeholder = 'Type here';

    update();

    shuffle();

    next = 0;

    input.focus();

    spawn();

    timer = setInterval(spawn, 500);

}


// ==========================================
// 17. CREATE BALLOONS
// ==========================================

function spawn() {

    if (

        !active

        || Date.now() < next

        || balloons().length >= speed + 2

    ) return;


    // Random words.

    if (!pool.length) {

        shuffle();

    }

    const others = balloons();

    const i = pool.findIndex(w =>

        !others.some(b => b.textContent === w)

    );

    if (i < 0) return;

    const word = pool.splice(i, 1)[0];


    // Random balloon colour.

    const b = document.createElement('div');

    b.className = 'balloon ' +

        ['red', 'blue', 'green', 'yellow', 'purple'][

            Math.floor(Math.random() * 5)

        ];


    // Golden bonus balloon.

    if (Math.random() < .16) {

        b.classList.add('bonus');

    }

    b.textContent = word;


    // Large readable letters.

    b.style.fontSize =

        word.length <= 2

            ? 'clamp(36px,5vw,76px)'

            : word.length >= 6

                ? 'clamp(23px,2.8vw,40px)'

                : 'clamp(28px,3.5vw,48px)';


    // Balloon movement.

    b.style.animationDuration =

        durations[level][speed] + 's';

    area.append(b);


    // Reduce balloon overlapping.

    let best = 0;

    let dist = -1;

    let max = Math.max(

        0,

        area.clientWidth - b.offsetWidth - 8

    );

    for (let j = 0; j < 30; j++) {

        const x = Math.random() * max;

        const d = others.length

            ? Math.min(

                ...others.map(o =>

                    Math.abs(

                        x + b.offsetWidth / 2

                        - o.offsetLeft

                        - o.offsetWidth / 2

                    )

                )

            )

            : Infinity;

        if (d > dist) {

            best = x;

            dist = d;

        }

    }

    b.style.left = best + 'px';


    // Lose a life if a balloon escapes.

    b.addEventListener('animationend', e => {

        if (

            e.animationName === 'float'

            && active

            && b.isConnected

            && !b.classList.contains('pop')

        ) {

            b.remove();

            lives--;

            update();

            if (!lives) {

                finish(false);

            }

        }

    });

    next = Date.now() + intervals[speed];

}


// ==========================================
// 18. CHECK TYPED ANSWERS
// ==========================================

function check(force = false) {

    if (!active) return;

    const word = input.value.trim();

    if (!word) return;

    const bs = balloons();


    // Allow students to type 10
    // when 1 is also visible.

    if (

        !force

        && bs.some(b =>

            b.textContent.startsWith(word)

            && b.textContent.length > word.length

        )

    ) return;


    // Exact case-sensitive matching.

    const b = bs.find(

        b => b.textContent === word

    );

    if (b) {

        input.value = '';

        pop(b);

    } else if (

        force

        || (

            level < 3

            && !bs.some(b =>

                b.textContent.startsWith(word)

            )

        )

    ) {

        input.value = '';

    }

}


// ==========================================
// 19. POP BALLOON
// ==========================================

function pop(b) {

    const bonus = b.classList.contains('bonus');

    const r = b.getBoundingClientRect();

    const a = area.getBoundingClientRect();

    const x = r.left - a.left + r.width / 2;

    const y = r.top - a.top + r.height / 2;


    // Freeze balloon before popping.

    b.style.bottom =

        getComputedStyle(b).bottom;

    b.classList.add('pop');

    setTimeout(() => b.remove(), 300);


    // Colourful popping particles.

    for (let i = 0; i < 24; i++) {

        const p = document.createElement('i');

        p.className = 'particle';

        p.style.cssText = `

            left:${x}px;

            top:${y}px;

            background:${

                ['#fff', '#ffd76a', '#72eac1', '#fca5d1'][i % 4]

            }

        `;

        p.style.setProperty(

            '--dx',

            Math.cos(i) * 140 + 'px'

        );

        p.style.setProperty(

            '--dy',

            Math.sin(i) * 140 + 'px'

        );

        area.append(p);

        setTimeout(() => p.remove(), 750);

    }


    // Floating score.

    const p = document.createElement('span');

    p.className = 'points';

    p.textContent = bonus ? '+5' : '+1';

    p.style.cssText = `

        left:${x}px;

        top:${y}px;

    `;

    area.append(p);

    setTimeout(() => p.remove(), 1100);


    // Update points.

    score += bonus ? 5 : 1;

    sound(bonus);

    update();


    // Win at 100 points.

    if (score >= 100) {

        finish(true);

        return;

    }


    // Bring the next balloon sooner
    // when all balloons are popped.

    if (!balloons().length) {

        next = Math.min(

            next,

            Date.now() + 1500

        );

    }

    input.focus();

}


// ==========================================
// 20. GAME OVER AND WINNING SCREEN
// ==========================================

function finish(win) {

    stop();

    $('endTitle').textContent =

        win

            ? 'Excellent! You win!'

            : 'Well done!';

    $('finalScore').textContent =

        'Your score: ' + score;

    show('gameOverScreen');


    // Winning confetti.

    if (win) {

        for (let i = 0; i < 90; i++) {

            const p = document.createElement('i');

            p.className = 'confetti';

            p.style.cssText = `

                left:${Math.random() * 100}vw;

                background:${

                    ['#ffd76a', '#72eac1', '#fca5d1', '#93c5fd'][i % 4]

                };

                animation-delay:${Math.random()}s;

            `;

            document.body.append(p);

            setTimeout(() => p.remove(), 5200);

        }

    }

}


// ==========================================
// 21. KEYBOARD EVENTS
// ==========================================

input.addEventListener('input', e => {

    if (!e.isComposing) {

        check();

    }

});

input.addEventListener(

    'compositionend',

    () => check()

);

input.addEventListener('keydown', e => {

    if (

        e.key === 'Enter'

        && !e.isComposing

    ) {

        e.preventDefault();

        check(true);

    }

});


// ==========================================
// 22. NAVIGATION BUTTONS
// ==========================================

$('back').onclick = home;

$('change').onclick = home;

$('home').onclick = home;

$('restartBtn').onclick = start;


// ==========================================
// 23. FULL SCREEN MODE
// ==========================================

$('full').hidden =

    !document.documentElement.requestFullscreen;

$('full').onclick = async () => {

    try {

        if (document.fullscreenElement) {

            await document.exitFullscreen();

        } else {

            await document.documentElement

                .requestFullscreen();

        }

    } catch (e) {

        // Full screen unavailable.

    }

    input.focus();

};

document.addEventListener(

    'fullscreenchange',

    () => {

        $('full').textContent =

            document.fullscreenElement

                ? 'Exit full screen'

                : 'Full screen';

    }

);


// ==========================================
// 24. RESPONSIVE BALLOON POSITIONING
// ==========================================

window.addEventListener('resize', () => {

    balloons().forEach(b => {

        b.style.left = Math.min(

            parseFloat(b.style.left) || 0,

            Math.max(

                0,

                area.clientWidth - b.offsetWidth

            )

        ) + 'px';

    });

});


// ==========================================
// 25. INITIALISE GAME
// ==========================================

home();


// ==========================================
// END OF BALLOON POP
// ==========================================
