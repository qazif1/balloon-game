
// ==========================================
// BALLOON POP — ADVENTURE VISUAL ENGINE
// ==========================================

(() => {

    "use strict";

    const area = document.getElementById("gameArea");
    const screen = document.getElementById("gameScreen");
    const header = document.querySelector(".game-header");
    const result = document.getElementById("gameOverScreen");

    if (!area || !screen || !header || !result) return;


    // ======================================
    // 1. WORLD SETTINGS
    // ======================================

    const worlds = {

        lowercase: {
            name: "Sky Paradise",
            skyTop: "#287eb5",
            skyBottom: "#bcebe9",
            far: "#79bacb",
            near: "#419f9a",
            ground: "#287f73"
        },

        uppercase: {
            name: "Mountain Adventure",
            skyTop: "#347fc0",
            skyBottom: "#d6edf4",
            far: "#9bb4cc",
            near: "#527d91",
            ground: "#326a54"
        },

        alphabet: {
            name: "Ocean World",
            skyTop: "#4acbd6",
            skyBottom: "#083c68",
            far: "#268eaa",
            near: "#176a8e",
            ground: "#104f72"
        },

        numbers: {
            name: "Golden Desert",
            skyTop: "#e98c73",
            skyBottom: "#ffe5ad",
            far: "#e8b36f",
            near: "#cf8d4c",
            ground: "#ae713d"
        },

        mixed: {
            name: "Space Galaxy",
            skyTop: "#100d35",
            skyBottom: "#493b88",
            far: "#443773",
            near: "#30265c",
            ground: "#201a43"
        },

        verbs: {
            name: "Forest Adventure",
            skyTop: "#69b8b4",
            skyBottom: "#e1f1bc",
            far: "#83b9a0",
            near: "#398b73",
            ground: "#185747"
        }

    };


    // ======================================
    // 2. SVG CLOUDS
    // ======================================

    function cloud(x, y, scale = 1) {

        return `
            <g transform="
                translate(${x} ${y})
                scale(${scale})
            " fill="#ffffff">

                <ellipse cx="0" cy="12"
                         rx="95" ry="27"/>

                <circle cx="-42" cy="-5" r="35"/>

                <circle cx="4" cy="-20" r="47"/>

                <circle cx="52" cy="-2" r="32"/>

            </g>
        `;

    }


    // ======================================
    // 3. PINE TREES
    // ======================================

    function pine(x, y, scale, color) {

        return `
            <g transform="
                translate(${x} ${y})
                scale(${scale})
            ">

                <rect x="-5" y="-10"
                      width="10" height="35"
                      fill="#594b3b"/>

                <path d="
                    M0 -145
                    L-42 -75
                    L-20 -75
                    L-57 -30
                    L-30 -30
                    L-68 10
                    H68
                    L30 -30
                    H57
                    L20 -75
                    H42 Z
                " fill="${color}"/>

            </g>
        `;

    }


    // ======================================
    // 4. FLOATING ISLANDS
    // ======================================

    function island(x, y, scale) {

        return `
            <g transform="
                translate(${x} ${y})
                scale(${scale})
            ">

                <path d="
                    M-130 0
                    L-75 90
                    L-20 180
                    L45 105
                    L130 0 Z
                " fill="#527b87"/>

                <path d="
                    M-75 35
                    L-20 180
                    L5 85
                    L45 105
                " fill="#315c70"/>

                <ellipse cx="0" cy="0"
                         rx="140" ry="24"
                         fill="#438d67"/>

                <ellipse cx="0" cy="-8"
                         rx="125" ry="15"
                         fill="#8fcf7d"/>

                <path d="
                    M30 0
                    Q45 65 25 135
                    T35 220
                " fill="none"
                   stroke="#bcefff"
                   stroke-width="13"
                   opacity="0.8"
                   class="world-water"/>

                ${pine(-65, -12, 0.35, "#28634e")}
                ${pine(-20, -12, 0.25, "#367d57")}

            </g>
        `;

    }


    // ======================================
    // 5. FISH
    // ======================================

    function fish(x, y, scale, color) {

        return `
            <g transform="
                translate(${x} ${y})
                scale(${scale})
            " fill="${color}">

                <ellipse cx="0" cy="0"
                         rx="24" ry="12"/>

                <path d="M-18 0 L-42 -18
                         L-42 18 Z"/>

                <circle cx="12" cy="-3"
                        r="2.5" fill="#183d55"/>

            </g>
        `;

    }


    // ======================================
    // 6. PALM TREES
    // ======================================

    function palm(x, y, scale) {

        return `
            <g transform="
                translate(${x} ${y})
                scale(${scale})
            ">

                <path d="
                    M0 0
                    Q-15 -80 8 -155
                " fill="none"
                   stroke="#80563c"
                   stroke-width="13"/>

                <g fill="#397d60">

                    <path d="M8 -155
                        Q-80 -215 -115 -145
                        Q-45 -180 8 -155"/>

                    <path d="M8 -155
                        Q90 -220 130 -140
                        Q65 -180 8 -155"/>

                    <path d="M8 -155
                        Q-20 -240 25 -250
                        Q40 -200 8 -155"/>

                    <path d="M8 -155
                        Q-100 -150 -85 -80
                        Q-50 -130 8 -155"/>

                    <path d="M8 -155
                        Q100 -150 90 -85
                        Q50 -130 8 -155"/>

                </g>

            </g>
        `;

    }


    // ======================================
    // 7. GENERATE WORLD SCENERY
    // ======================================

    function createScenery(key, world) {

        let scenery = "";

        // SKY PARADISE

        if (key === "lowercase") {

            scenery = `

                <g class="world-clouds-slow"
                   opacity="0.55">

                    ${cloud(150, 130, 1.3)}
                    ${cloud(650, 90, 0.8)}
                    ${cloud(1100, 160, 1.4)}
                    ${cloud(1550, 80, 1)}

                </g>

                <g class="world-far" opacity="0.5">

                    ${island(220, 420, 0.65)}
                    ${island(950, 350, 0.45)}
                    ${island(1420, 430, 0.65)}

                </g>

                <g class="world-near">

                    ${island(-20, 650, 1.7)}
                    ${island(1650, 610, 1.6)}

                </g>

                <g class="world-clouds" opacity="0.4">

                    ${cloud(420, 540, 1.4)}
                    ${cloud(1150, 590, 1.7)}

                </g>

            `;

        }


        // MOUNTAIN ADVENTURE

        else if (key === "uppercase") {

            scenery = `

                <circle cx="1250" cy="140"
                        r="75" fill="#fff3c4"
                        opacity="0.9"/>

                <g class="world-clouds" opacity="0.6">

                    ${cloud(220, 140, 1.2)}
                    ${cloud(900, 100, 1)}
                    ${cloud(1500, 190, 1.4)}

                </g>

                <g class="world-far">

                    <path d="
                        M-100 650
                        L250 170
                        L490 520
                        L800 100
                        L1110 520
                        L1400 210
                        L1700 650 Z
                    " fill="#8ea9c3"/>

                    <path d="
                        M170 280 L250 170
                        L330 285 L250 250 Z

                        M700 240 L800 100
                        L910 255 L800 215 Z

                        M1320 315 L1400 210
                        L1490 320 L1400 290 Z
                    " fill="#f1f7fa"/>

                </g>

                <path d="
                    M0 640
                    Q300 460 650 660
                    T1250 610
                    T1600 650
                    V900 H0 Z
                " fill="#62967b"/>

                <g class="world-near">

                    ${Array.from({length: 14}, (_, i) =>
                        pine(
                            i * 125,
                            790 + Math.sin(i) * 35,
                            0.6 + (i % 3) * 0.25,
                            i % 2 ? "#285e50" : "#34755d"
                        )
                    ).join("")}

                </g>

            `;

        }


        // OCEAN WORLD

        else if (key === "alphabet") {

            scenery = `

                <g opacity="0.15"
                   fill="#e1ffff"
                   class="world-water">

                    <path d="M100 0 L200 0
                             L650 900 H350 Z"/>

                    <path d="M600 0 L720 0
                             L1050 900 H850 Z"/>

                    <path d="M1150 0 L1250 0
                             L1600 900 H1450 Z"/>

                </g>

                <g class="world-far" opacity="0.5">

                    ${fish(250, 250, 1.2, "#b8e9e8")}
                    ${fish(330, 280, 0.7, "#b8e9e8")}
                    ${fish(1100, 380, 1.4, "#8acbda")}
                    ${fish(1200, 350, 0.8, "#8acbda")}

                </g>

                <path d="
                    M0 730
                    Q300 670 600 760
                    T1200 720
                    T1600 750
                    V900 H0 Z
                " fill="#237d91"/>

                <g class="world-near">

                    ${Array.from({length: 12}, (_, i) => `
                        <path d="
                            M${i * 150} 900
                            Q${i * 150 - 50} 790
                             ${i * 150 + 15} 680
                        " fill="none"
                           stroke="${i % 2
                                ? "#38b6a0"
                                : "#218f87"}"
                           stroke-width="20"
                           stroke-linecap="round"/>
                    `).join("")}

                </g>

                <g class="world-clouds-slow">

                    ${fish(150, 480, 1.5, "#f7bc62")}
                    ${fish(550, 350, 0.9, "#e7a2b8")}
                    ${fish(1300, 540, 1.2, "#f7d993")}

                </g>

            `;

        }


        // GOLDEN DESERT

        else if (key === "numbers") {

            scenery = `

                <circle cx="1150" cy="240"
                        r="115" fill="#fff0b0"
                        opacity="0.9"/>

                <g class="world-clouds-slow"
                   opacity="0.3">

                    ${cloud(350, 140, 1.2)}
                    ${cloud(1250, 100, 1)}

                </g>

                <g class="world-far">

                    <path d="
                        M0 570
                        Q350 310 750 560
                        T1600 520
                        V900 H0 Z
                    " fill="#e7b574"/>

                    <path d="
                        M0 670
                        Q400 450 800 680
                        T1600 620
                        V900 H0 Z
                    " fill="#d89a56"/>

                </g>

                <g class="world-near">

                    <path d="
                        M0 780
                        Q400 590 850 780
                        T1600 730
                        V900 H0 Z
                    " fill="#c48746"/>

                    <ellipse cx="1300" cy="820"
                             rx="270" ry="50"
                             fill="#75b8ad"/>

                    ${palm(130, 840, 1.3)}
                    ${palm(230, 850, 0.8)}
                    ${palm(1450, 810, 1.4)}
                    ${palm(1540, 850, 0.8)}

                </g>

            `;

        }


        // SPACE GALAXY

        else if (key === "mixed") {

            scenery = `

                <g class="world-stars">

                    ${Array.from({length: 150}, (_, i) => {

                        const x = (i * 137.5) % 1600;
                        const y = (i * 83.7) % 900;
                        const r = 1 + (i % 4) * 0.6;

                        return `
                            <circle cx="${x}"
                                    cy="${y}"
                                    r="${r}"
                                    fill="#ffffff"
                                    opacity="${0.3 + (i % 6) * 0.1}"/>
                        `;

                    }).join("")}

                </g>

                <ellipse cx="750" cy="350"
                         rx="620" ry="180"
                         fill="#9a6cd4"
                         opacity="0.12"
                         transform="rotate(-25 750 350)"/>

                <g class="world-far">

                    <circle cx="1250" cy="240"
                            r="125" fill="#bc92d4"/>

                    <ellipse cx="1250" cy="240"
                             rx="210" ry="40"
                             fill="none"
                             stroke="#e0c9ed"
                             stroke-width="17"
                             opacity="0.7"
                             transform="rotate(-25 1250 240)"/>

                    <circle cx="180" cy="180"
                            r="65" fill="#649fc7"/>

                </g>

                <path d="
                    M0 750
                    Q250 650 450 760
                    T900 730
                    T1600 700
                    V900 H0 Z
                " fill="#302653"/>

                <path d="
                    M0 850
                    Q450 720 850 830
                    T1600 790
                    V900 H0 Z
                " fill="#211a40"/>

            `;

        }


        // FOREST ADVENTURE

        else if (key === "verbs") {

            scenery = `

                <circle cx="800" cy="170"
                        r="110" fill="#fff8cc"
                        opacity="0.75"/>

                <g class="world-far" opacity="0.45">

                    ${Array.from({length: 18}, (_, i) =>
                        pine(
                            i * 100,
                            650,
                            1.5 + (i % 4) * 0.35,
                            "#79aa91"
                        )
                    ).join("")}

                </g>

                <path d="
                    M0 690
                    Q300 570 650 720
                    T1250 670
                    T1600 700
                    V900 H0 Z
                " fill="#50947c"/>

                <path d="
                    M1080 510
                    Q1040 650 1100 790
                    L1180 790
                    Q1130 650 1160 510 Z
                " fill="#c6f3eb"
                   class="world-water"/>

                <ellipse cx="1140" cy="800"
                         rx="260" ry="55"
                         fill="#84d4cb"/>

                <g class="world-near">

                    ${pine(30, 850, 3.1, "#185747")}
                    ${pine(190, 880, 2.3, "#226d53")}
                    ${pine(1480, 850, 3, "#185747")}
                    ${pine(1610, 880, 2.6, "#226d53")}

                </g>

                <g opacity="0.2"
                   fill="#fffbd6">

                    <path d="M550 0 H630
                             L900 900 H700 Z"/>

                    <path d="M900 0 H950
                             L1300 900 H1100 Z"/>

                </g>

            `;

        }


        return `

            <svg xmlns="http://www.w3.org/2000/svg"
                 viewBox="0 0 1600 900"
                 preserveAspectRatio="xMidYMid slice">

                <defs>

                    <linearGradient id="worldSky"
                                    x1="0" y1="0"
                                    x2="0" y2="1">

                        <stop offset="0%"
                              stop-color="${world.skyTop}"/>

                        <stop offset="100%"
                              stop-color="${world.skyBottom}"/>

                    </linearGradient>

                </defs>

                <rect width="1600"
                      height="900"
                      fill="url(#worldSky)"/>

                ${scenery}

            </svg>

        `;

    }


    // ======================================
    // 8. LOAD SELECTED ENVIRONMENT
    // ======================================

    function loadWorld(key) {

        const world = worlds[key] || worlds.lowercase;

        area.querySelector(".world-background")?.remove();
        area.querySelector(".world-title")?.remove();

        const background = document.createElement("div");

        background.className = "world-background";

        background.setAttribute("aria-hidden", "true");

        background.innerHTML = createScenery(key, world);

        area.prepend(background);

        const title = document.createElement("div");

        title.className = "world-title";

        title.textContent = world.name;

        area.appendChild(title);

    }


    // ======================================
    // 9. TRACK SELECTED LEVEL
    // ======================================

    let activeWorld = "lowercase";

    document.addEventListener("click", event => {

        const button = event.target.closest(
            "#landingPage .difficulty-btn"
        );

        if (button && worlds[button.dataset.level]) {

            activeWorld = button.dataset.level;

        }

    });


    // ======================================
    // 10. AUTOMATICALLY LOAD BACKGROUND
    // ======================================

    const screenObserver = new MutationObserver(() => {

        if (screen.style.display !== "none") {

            if (!area.querySelector(".world-background")) {

                loadWorld(activeWorld);

            }

        }

    });

    screenObserver.observe(screen, {

        attributes: true,

        attributeFilter: ["style"]

    });


    // ======================================
    // 11. BALLOON POP EFFECTS
    // ======================================

    function createPopEffect(balloon) {

        const balloonRect =
            balloon.getBoundingClientRect();

        const areaRect =
            area.getBoundingClientRect();

        const x =
            balloonRect.left -
            areaRect.left +
            balloonRect.width / 2;

        const y =
            balloonRect.top -
            areaRect.top +
            balloonRect.height / 2;

        const bonus =
            balloon.classList.contains("bonus");

        const colors = bonus

            ? ["#ffd700", "#fff3a0", "#ffffff"]

            : [
                "#ffffff",
                "#60a5fa",
                "#f472b6",
                "#fbbf24",
                "#6ee7b7",
                "#c4b5fd"
            ];


        // Colourful explosion particles.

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

            area.appendChild(particle);

            setTimeout(() => particle.remove(), 750);

        }


        // Floating score.

        const points = document.createElement("div");

        points.className = bonus

            ? "floating-score gold"

            : "floating-score";

        points.textContent = bonus ? "+5" : "+1";

        points.style.left = `${x}px`;
        points.style.top = `${y}px`;

        area.appendChild(points);

        setTimeout(() => points.remove(), 1200);

    }


    // ======================================
    // 12. WATCH FOR BALLOON POPS
    // ======================================

    const processedBalloons = new WeakSet();

    const balloonObserver = new MutationObserver(
        mutations => {

            for (const mutation of mutations) {

                const element = mutation.target;

                if (
                    mutation.type === "attributes" &&
                    element.classList.contains("balloon") &&
                    element.classList.contains("pop") &&
                    !processedBalloons.has(element) &&
                    area.contains(element)
                ) {

                    processedBalloons.add(element);

                    createPopEffect(element);

                }

            }

        }
    );

    balloonObserver.observe(area, {

        subtree: true,

        attributes: true,

        attributeFilter: ["class"]

    });


    // ======================================
    // 13. FULL SCREEN MODE
    // ======================================

    const fullscreenButton =
        document.createElement("button");

    fullscreenButton.className = "fullscreen-btn";

    fullscreenButton.textContent = "Full Screen";

    fullscreenButton.type = "button";

    if (document.documentElement.requestFullscreen) {

        header.appendChild(fullscreenButton);

    }

    fullscreenButton.addEventListener("click", async () => {

        try {

            if (!document.fullscreenElement) {

                await document.documentElement
                    .requestFullscreen();

            } else {

                await document.exitFullscreen();

            }

        } catch (error) {

            console.warn("Full screen unavailable.", error);

        }

        document.getElementById("typeInput")?.focus();

    });

    document.addEventListener("fullscreenchange", () => {

        fullscreenButton.textContent =
            document.fullscreenElement

                ? "Exit Full Screen"

                : "Full Screen";

    });


    // ======================================
    // 14. WINNING CELEBRATION
    // ======================================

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

            piece.className = "adventure-confetti";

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

            setTimeout(() => piece.remove(), 5500);

        }

    }

    const resultObserver = new MutationObserver(() => {

        if (result.style.display !== "none") {

            const title =
                document.getElementById("endTitle");

            if (
                title &&
                title.textContent.toLowerCase().includes("win")
            ) {

                celebrate();

            }

        }

    });

    resultObserver.observe(result, {

        attributes: true,

        attributeFilter: ["style"]

    });

})();
