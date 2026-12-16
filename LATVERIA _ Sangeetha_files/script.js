/* =====================================================
   LATVERIA — THE ARCHITECT'S WORLD
   FINAL FUTURISTIC 3D CORE
===================================================== */

console.log("SCRIPT STARTED");

document.addEventListener("DOMContentLoaded", () => {

    /* =================================================
       LOADER
    ================================================= */

    const loader = document.getElementById("loader");

    setTimeout(() => {
        if (loader) {
            loader.classList.add("hidden");
        }
    }, 1800);


    /* =================================================
       ENTER MY WORLD
    ================================================= */

    const enterButton = document.getElementById("enterButton");

    if (enterButton) {

        enterButton.addEventListener("click", () => {

            const projects =
                document.querySelector(".projects-section");

            if (projects) {

                projects.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    }


    /* =================================================
       SIDE NAVIGATION
       FIXED FOR YOUR CURRENT HTML
    ================================================= */

    const navItems =
        document.querySelectorAll(".nav-item");

    const navigationTargets = {
        home: "#home",
        about: "#about",
        projects: "#projects",
        skills: ".ai-section",
        contact: ".contact-section"
    };


    console.log(
        "NAV ITEMS FOUND:",
        navItems.length
    );


    navItems.forEach(item => {

        item.addEventListener("click", () => {

            const target =
                item.getAttribute("data-target");

            const selector =
                navigationTargets[target];

            if (!selector) {

                console.warn(
                    "NAVIGATION TARGET UNKNOWN:",
                    target
                );

                return;
            }


            const section =
                document.querySelector(selector);


            if (!section) {

                console.warn(
                    "SECTION NOT FOUND:",
                    selector
                );

                return;
            }


            /* ACTIVE BUTTON */

            navItems.forEach(nav => {
                nav.classList.remove("active");
            });

            item.classList.add("active");


            /* SMOOTH SCROLL */

            section.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    /* =================================================
       PROJECT DATA
    ================================================= */

    const projectData = {

        "TROJANGUARD": {

            category: "AI SECURITY",

            description:
                "An AI-powered hardware security analysis system designed to detect suspicious logic and prioritize potential Trojan threats.",

            tech:
                "Python · Graph Neural Networks · PyTorch · GraphSAGE · Yosys",

            focus:
                "Hardware security, graph learning, resource-aware detection",

            status:
                "PROTOTYPE ONLINE"

        },


        "GOALCONNECT": {

            category: "AI / SOCIAL",

            description:
                "A goal-oriented social platform designed to connect people around meaningful collaboration instead of passive scrolling.",

            tech:
                "React · Vite · JavaScript · CSS · AI-assisted concepts",

            focus:
                "Goal discovery, collaboration, social interaction",

            status:
                "INTERFACE ONLINE"

        },


        "TIME DEBT": {

            category: "3D / STORY",

            description:
                "A cinematic mobile 3D story concept about lifespan, time travel, mystery and the consequences of manipulating time.",

            tech:
                "Unity · C# · Blender/Mixamo workflow · 3D design",

            focus:
                "World building, storytelling, character design",

            status:
                "WORLD IN DEVELOPMENT"

        }

    };


    /* =================================================
       PROJECT CARDS
    ================================================= */

    const cards =
        document.querySelectorAll(".project-card");


    console.log(
        "PROJECT CARDS FOUND:",
        cards.length
    );


    cards.forEach((card, index) => {


        /* ---------------------------------------------
           MAKE SURE CARD CAN HOLD HUD ELEMENTS
        --------------------------------------------- */

        card.style.position =
            card.style.position || "relative";


        /* ---------------------------------------------
           FUTURISTIC HUD
        --------------------------------------------- */

        if (!card.querySelector(".card-hud")) {

            const hud =
                document.createElement("div");

            hud.className = "card-hud";

            hud.innerHTML = `
                <span class="hud-node">NODE</span>
                <span class="hud-status">ONLINE</span>
            `;

            hud.style.cssText = `
                position:absolute;
                right:18px;
                top:16px;
                z-index:20;
                display:flex;
                align-items:center;
                gap:8px;
                font-family:monospace;
                font-size:8px;
                letter-spacing:1.8px;
                color:rgba(0,255,156,0.48);
                pointer-events:none;
                white-space:nowrap;
                transition:transform 0.15s ease;
            `;

            card.appendChild(hud);

        }


        /* ---------------------------------------------
           PROJECT NODE NUMBER
        --------------------------------------------- */

        if (!card.querySelector(".project-node-number")) {

            const number =
                document.createElement("div");

            number.className =
                "project-node-number";

            number.textContent =
                `0${index + 1}`;

            number.style.cssText = `
                position:absolute;
                left:18px;
                top:16px;
                z-index:20;
                font-family:monospace;
                font-size:9px;
                letter-spacing:2px;
                color:rgba(0,255,156,0.32);
                pointer-events:none;
            `;

            card.appendChild(number);

        }


        /* ---------------------------------------------
           SCAN LINE
        --------------------------------------------- */

        if (!card.querySelector(".card-scan-line")) {

            const scan =
                document.createElement("div");

            scan.className =
                "card-scan-line";

            scan.style.cssText = `
                position:absolute;
                left:8%;
                right:8%;
                top:0;
                height:1px;
                z-index:15;
                background:linear-gradient(
                    90deg,
                    transparent,
                    rgba(0,255,156,0.65),
                    transparent
                );
                opacity:0;
                pointer-events:none;
                transition:opacity 0.15s ease;
            `;

            card.appendChild(scan);

        }


        /* ---------------------------------------------
           CORNER MARKERS
        --------------------------------------------- */

        if (!card.querySelector(".card-corner-frame")) {

            const corners =
                document.createElement("div");

            corners.className =
                "card-corner-frame";

            corners.innerHTML = `
                <i class="corner tl"></i>
                <i class="corner tr"></i>
                <i class="corner bl"></i>
                <i class="corner br"></i>
            `;

            corners.style.cssText = `
                position:absolute;
                inset:10px;
                z-index:14;
                pointer-events:none;
            `;

            const cornerStyle = `
                position:absolute;
                width:16px;
                height:16px;
                opacity:0.35;
                border-color:rgba(0,255,156,0.6);
            `;

            const tl =
                corners.querySelector(".tl");

            const tr =
                corners.querySelector(".tr");

            const bl =
                corners.querySelector(".bl");

            const br =
                corners.querySelector(".br");


            [tl, tr, bl, br].forEach(corner => {

                corner.style.cssText =
                    cornerStyle;

            });


            tl.style.top = "0";
            tl.style.left = "0";
            tl.style.borderTop = "1px solid rgba(0,255,156,0.6)";
            tl.style.borderLeft = "1px solid rgba(0,255,156,0.6)";


            tr.style.top = "0";
            tr.style.right = "0";
            tr.style.borderTop = "1px solid rgba(0,255,156,0.6)";
            tr.style.borderRight = "1px solid rgba(0,255,156,0.6)";


            bl.style.bottom = "0";
            bl.style.left = "0";
            bl.style.borderBottom = "1px solid rgba(0,255,156,0.6)";
            bl.style.borderLeft = "1px solid rgba(0,255,156,0.6)";


            br.style.bottom = "0";
            br.style.right = "0";
            br.style.borderBottom = "1px solid rgba(0,255,156,0.6)";
            br.style.borderRight = "1px solid rgba(0,255,156,0.6)";


            card.appendChild(corners);

        }


        /* ---------------------------------------------
           CLICK
        --------------------------------------------- */

        card.addEventListener("click", () => {

            const titleElement =
                card.querySelector("h3");

            if (!titleElement) {
                return;
            }


            const title =
                titleElement.textContent
                    .trim()
                    .toUpperCase();


            const data =
                projectData[title];


            if (!data) {

                console.warn(
                    "PROJECT DATA NOT FOUND:",
                    title
                );

                return;
            }


            console.log(
                "PROJECT CARD CLICKED:",
                title
            );


            openProject(
                title,
                data
            );

        });


        /* ---------------------------------------------
           3D CARD TILT
        --------------------------------------------- */

        card.addEventListener(
            "mousemove",
            event => {

                const rect =
                    card.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left;


                const y =
                    event.clientY -
                    rect.top;


                const centerX =
                    rect.width / 2;


                const centerY =
                    rect.height / 2;


                const rotateX =
                    ((y - centerY) /
                        centerY) * -4.5;


                const rotateY =
                    ((x - centerX) /
                        centerX) * 4.5;


                card.style.transform =
                    `perspective(1000px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-5px)`;


                /* SCAN LINE */

                const scan =
                    card.querySelector(
                        ".card-scan-line"
                    );


                if (scan) {

                    const percent =
                        (y / rect.height) * 100;

                    scan.style.top =
                        `${percent}%`;

                    scan.style.opacity =
                        "1";

                }


                /* HUD PARALLAX */

                const hud =
                    card.querySelector(
                        ".card-hud"
                    );


                if (hud) {

                    hud.style.transform =
                        `translate(
                            ${(x - centerX) * 0.025}px,
                            ${(y - centerY) * 0.025}px
                        )`;

                }

            }
        );


        /* ---------------------------------------------
           CARD RESET
        --------------------------------------------- */

        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform =
                    "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";


                const scan =
                    card.querySelector(
                        ".card-scan-line"
                    );


                if (scan) {
                    scan.style.opacity = "0";
                }


                const hud =
                    card.querySelector(
                        ".card-hud"
                    );


                if (hud) {

                    hud.style.transform =
                        "translate(0,0)";

                }

            }
        );

    });


    /* =================================================
       PROJECT DETAIL PANEL
    ================================================= */

    function openProject(title, data) {

    const existing =
        document.querySelector(".project-details");

    if (existing) {
        existing.remove();
    }

    const grid =
        document.querySelector(".projects-grid");

    if (!grid) {
        return;
    }

    const panel =
        document.createElement("div");

    panel.className = "project-details";

    panel.innerHTML = `

        <div class="project-details-inner">

            <!-- TOP SYSTEM BAR -->

            <div class="project-command-bar">

                <div class="command-left">

                    <span class="command-dot"></span>

                    <span>
                        PROJECT NODE // ACTIVE
                    </span>

                </div>

                <div class="command-right">

                    <span>
                        LATVERIA / ARCHITECT SYSTEM
                    </span>

                    <span class="command-id">
                        ${title}
                    </span>

                </div>

            </div>


            <!-- PROJECT HEADER -->

            <div class="project-main-header">

                <div class="project-index-large">
                    0${title === "TROJANGUARD"
                        ? "1"
                        : title === "GOALCONNECT"
                        ? "2"
                        : "3"}
                </div>

                <div class="project-heading">

                    <div class="project-category-line">

                        <span class="category-pulse"></span>

                        ${data.category}

                    </div>

                    <h2>
                        ${title}
                    </h2>

                    <div class="project-subtitle">
                        ARCHITECTURE / SYSTEM / EXECUTION
                    </div>

                </div>

            </div>


            <!-- SEPARATOR -->

            <div class="project-system-line">

                <span></span>

                <small>
                    SYSTEM ANALYSIS
                </small>

                <span></span>

            </div>


            <!-- DESCRIPTION -->

            <div class="project-description-zone">

                <div class="description-label">

                    <span class="mini-number">
                        01
                    </span>

                    SYSTEM DESCRIPTION

                </div>

                <p>
                    ${data.description}
                </p>

            </div>


            <!-- DATA MODULES -->

            <div class="project-details-grid">


                <!-- TECHNOLOGY -->

                <div class="project-data-module">

                    <div class="module-top">

                        <span class="module-number">
                            02
                        </span>

                        <span class="module-status">
                            VERIFIED
                        </span>

                    </div>

                    <span class="module-label">
                        TECHNOLOGY
                    </span>

                    <strong>
                        ${data.tech}
                    </strong>

                    <div class="module-line"></div>

                </div>


                <!-- CORE FOCUS -->

                <div class="project-data-module">

                    <div class="module-top">

                        <span class="module-number">
                            03
                        </span>

                        <span class="module-status">
                            ACTIVE
                        </span>

                    </div>

                    <span class="module-label">
                        CORE FOCUS
                    </span>

                    <strong>
                        ${data.focus}
                    </strong>

                    <div class="module-line"></div>

                </div>


            </div>


            <!-- SYSTEM STATUS -->

            <div class="project-status-panel">

                <div class="status-symbol">

                    <span></span>

                </div>

                <div class="status-information">

                    <span>
                        NODE STATUS
                    </span>

                    <strong>
                        ${data.status}
                    </strong>

                </div>

                <div class="status-bars">

                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>

                </div>

            </div>


            <!-- FOOTER -->

            <div class="project-command-footer">

                <div>

                    <span class="footer-marker">
                        ◆
                    </span>

                    ARCHITECT SYSTEM

                </div>


                <button
                    class="project-details-close"
                    type="button"
                >

                    <span>
                        EXIT NODE
                    </span>

                    <b>×</b>

                </button>

            </div>


            <!-- DECORATIVE CORNERS -->

            <div class="detail-corner detail-tl"></div>
            <div class="detail-corner detail-tr"></div>
            <div class="detail-corner detail-bl"></div>
            <div class="detail-corner detail-br"></div>

            <div class="detail-scan"></div>

        </div>

    `;


    grid.after(panel);


    /* =================================================
       CLOSE NODE
    ================================================= */

    const close =
        panel.querySelector(
            ".project-details-close"
        );


    if (close) {

        close.addEventListener(
            "click",
            () => {

                panel.classList.add(
                    "closing"
                );

                setTimeout(() => {

                    panel.remove();

                }, 450);

            }
        );

    }


    /* =================================================
       ENTRANCE ANIMATION
    ================================================= */

    panel.style.opacity = "0";

    panel.style.transform =
        "translateY(35px) scale(0.98)";


    requestAnimationFrame(() => {

        panel.style.transition =
            "opacity 0.6s ease, transform 0.6s cubic-bezier(.2,.8,.2,1)";

        panel.style.opacity = "1";

        panel.style.transform =
            "translateY(0) scale(1)";

    });


    /* =================================================
       SCROLL TO NODE
    ================================================= */

    setTimeout(() => {

        panel.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 100);

}

    /* =================================================
       AI DIAGNOSTIC
    ================================================= */

    const diagnosticButton =
        document.getElementById(
            "diagnosticButton"
        );


    const diagnosticResult =
        document.getElementById(
            "diagnostic-result"
        );


    if (diagnosticButton) {

        diagnosticButton.addEventListener(
            "click",
            () => {

                if (!diagnosticResult) {
                    return;
                }


                diagnosticResult.innerHTML = `
                    <span>
                        SCANNING SYSTEM...
                    </span>
                `;


                setTimeout(() => {

                    diagnosticResult.innerHTML = `

                        <span>
                            ✓ NEURAL CORE: ONLINE
                        </span><br>

                        <span>
                            ✓ 3D ENGINE: STABLE
                        </span><br>

                        <span>
                            ✓ INTERFACE: RESPONSIVE
                        </span><br>

                        <span>
                            ✓ ARCHITECT SYSTEM: OPERATIONAL
                        </span>

                    `;

                }, 900);

            }
        );

    }


    /* =================================================
       CONTACT BUTTON
    ================================================= */

    const contactButton =
        document.querySelector(
            ".contact-button"
        );


    if (contactButton) {

        contactButton.addEventListener(
            "click",
            () => {

                const contact =
                    document.querySelector(
                        "#contact"
                    ) ||
                    document.querySelector(
                        ".contact-section"
                    );


                if (contact) {

                    contact.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }

            }
        );

    }


    /* =================================================
       THREE.JS CHECK
    ================================================= */

    if (typeof THREE === "undefined") {

        console.error(
            "THREE.JS NOT FOUND"
        );

        return;
    }


    console.log(
        "THREE CHECK:",
        typeof THREE
    );


    /* =================================================
       SCENE CONTAINER
    ================================================= */

    const sceneContainer =
        document.getElementById(
            "scene"
        );


    if (!sceneContainer) {

        console.error(
            "SCENE CONTAINER NOT FOUND"
        );

        return;
    }


    /* =================================================
       SCENE
    ================================================= */

    const scene =
        new THREE.Scene();


    scene.fog =
        new THREE.FogExp2(
            0x020504,
            0.045
        );


    /* =================================================
       CAMERA
    ================================================= */

    const camera =
        new THREE.PerspectiveCamera(
            55,
            sceneContainer.clientWidth /
            sceneContainer.clientHeight,
            0.1,
            100
        );


    camera.position.set(
        0,
        0,
        8
    );


    /* =================================================
       RENDERER
    ================================================= */

    const renderer =
        new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            powerPreference:
                "high-performance"
        });


    renderer.setPixelRatio(
        Math.min(
            window.devicePixelRatio,
            1.8
        )
    );


    renderer.setSize(
        sceneContainer.clientWidth,
        sceneContainer.clientHeight
    );


    renderer.setClearColor(
        0x000000,
        0
    );


    sceneContainer.appendChild(
        renderer.domElement
    );


    /* =================================================
       LIGHTING
    ================================================= */

    const ambientLight =
        new THREE.AmbientLight(
            0x00ff9c,
            0.35
        );


    scene.add(
        ambientLight
    );


    const pointLight =
        new THREE.PointLight(
            0x00ff9c,
            18,
            25
        );


    pointLight.position.set(
        0,
        0,
        3
    );


    scene.add(
        pointLight
    );


    /* =================================================
       CORE GROUP
    ================================================= */

    const coreGroup =
        new THREE.Group();


    scene.add(
        coreGroup
    );


    /* =================================================
       OUTER GEOMETRIC SHELL
    ================================================= */

    const outerGeometry =
        new THREE.IcosahedronGeometry(
            2.35,
            2
        );


    const outerMaterial =
        new THREE.MeshBasicMaterial({
            color: 0x00ff9c,
            wireframe: true,
            transparent: true,
            opacity: 0.16
        });


    const outerShell =
        new THREE.Mesh(
            outerGeometry,
            outerMaterial
        );


    coreGroup.add(
        outerShell
    );


    /* =================================================
       SECONDARY SHELL
    ================================================= */

    const shellGeometry =
        new THREE.IcosahedronGeometry(
            1.75,
            2
        );


    const shellMaterial =
        new THREE.MeshBasicMaterial({
            color: 0x39ffd0,
            wireframe: true,
            transparent: true,
            opacity: 0.25
        });


    const shell =
        new THREE.Mesh(
            shellGeometry,
            shellMaterial
        );


    coreGroup.add(
        shell
    );


    /* =================================================
       INNER CORE
    ================================================= */

    const coreGeometry =
        new THREE.IcosahedronGeometry(
            1.15,
            2
        );


    const coreMaterial =
        new THREE.MeshBasicMaterial({
            color: 0x00ff9c,
            wireframe: true,
            transparent: true,
            opacity: 0.75
        });


    const core =
        new THREE.Mesh(
            coreGeometry,
            coreMaterial
        );


    coreGroup.add(
        core
    );


    /* =================================================
       CORE GLOW
    ================================================= */

    const glowGeometry =
        new THREE.SphereGeometry(
            0.72,
            32,
            32
        );


    const glowMaterial =
        new THREE.MeshBasicMaterial({
            color: 0x00ff9c,
            transparent: true,
            opacity: 0.18
        });


    const glow =
        new THREE.Mesh(
            glowGeometry,
            glowMaterial
        );


    coreGroup.add(
        glow
    );


    /* =================================================
       ORBIT RINGS
    ================================================= */

    const rings = [];


    const ringConfigurations = [

        {
            radius: 2.8,
            rotationX: Math.PI / 2.7,
            rotationY: 0.3,
            opacity: 0.55
        },

        {
            radius: 3.1,
            rotationX: 1.1,
            rotationY: 0.8,
            opacity: 0.32
        },

        {
            radius: 3.35,
            rotationX: 0.45,
            rotationY: 1.2,
            opacity: 0.20
        }

    ];


    ringConfigurations.forEach(config => {

        const geometry =
            new THREE.TorusGeometry(
                config.radius,
                0.018,
                8,
                160
            );


        const material =
            new THREE.MeshBasicMaterial({
                color: 0x00ff9c,
                transparent: true,
                opacity: config.opacity
            });


        const ring =
            new THREE.Mesh(
                geometry,
                material
            );


        ring.rotation.x =
            config.rotationX;

        ring.rotation.y =
            config.rotationY;


        coreGroup.add(
            ring
        );


        rings.push(
            ring
        );

    });


    /* =================================================
       SCANNING RING
    ================================================= */

    const scanGeometry =
        new THREE.TorusGeometry(
            2.05,
            0.035,
            8,
            120
        );


    const scanMaterial =
        new THREE.MeshBasicMaterial({
            color: 0x39ffd0,
            transparent: true,
            opacity: 0.7
        });


    const scanRing =
        new THREE.Mesh(
            scanGeometry,
            scanMaterial
        );


    scanRing.rotation.x =
        Math.PI / 2;


    coreGroup.add(
        scanRing
    );


    /* =================================================
       SATELLITE NODES
    ================================================= */

    const satellites = [];


    for (let i = 0; i < 12; i++) {

        const nodeGeometry =
            new THREE.SphereGeometry(
                0.045,
                10,
                10
            );


        const nodeMaterial =
            new THREE.MeshBasicMaterial({
                color: 0x00ff9c
            });


        const node =
            new THREE.Mesh(
                nodeGeometry,
                nodeMaterial
            );


        const angle =
            (i / 12) *
            Math.PI *
            2;


        const radius =
            2.9 +
            (i % 3) *
            0.25;


        node.userData = {

            angle: angle,

            radius: radius,

            speed:
                0.15 +
                (i % 4) *
                0.025,

            offset:
                i * 0.4

        };


        coreGroup.add(
            node
        );


        satellites.push(
            node
        );

    }


    /* =================================================
       PARTICLE FIELD
    ================================================= */

    const particleCount =
        850;


    const particleGeometry =
        new THREE.BufferGeometry();


    const particlePositions =
        new Float32Array(
            particleCount * 3
        );


    for (
        let i = 0;
        i < particleCount;
        i++
    ) {

        const i3 =
            i * 3;


        particlePositions[i3] =
            (Math.random() - 0.5) *
            18;


        particlePositions[i3 + 1] =
            (Math.random() - 0.5) *
            12;


        particlePositions[i3 + 2] =
            (Math.random() - 0.5) *
            14;

    }


    particleGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(
            particlePositions,
            3
        )
    );


    const particleMaterial =
        new THREE.PointsMaterial({
            color: 0x00ff9c,
            size: 0.025,
            transparent: true,
            opacity: 0.55,
            depthWrite: false
        });


    const particles =
        new THREE.Points(
            particleGeometry,
            particleMaterial
        );


    scene.add(
        particles
    );


    /* =================================================
       CENTRAL ENERGY PARTICLES
    ================================================= */

    const energyCount =
        180;


    const energyGeometry =
        new THREE.BufferGeometry();


    const energyPositions =
        new Float32Array(
            energyCount * 3
        );


    for (
        let i = 0;
        i < energyCount;
        i++
    ) {

        const i3 =
            i * 3;


        const angle =
            Math.random() *
            Math.PI *
            2;


        const radius =
            1.1 +
            Math.random() *
            1.7;


        energyPositions[i3] =
            Math.cos(angle) *
            radius;


        energyPositions[i3 + 1] =
            (Math.random() - 0.5) *
            1.8;


        energyPositions[i3 + 2] =
            Math.sin(angle) *
            radius;

    }


    energyGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(
            energyPositions,
            3
        )
    );


    const energyMaterial =
        new THREE.PointsMaterial({
            color: 0x39ffd0,
            size: 0.045,
            transparent: true,
            opacity: 0.7,
            depthWrite: false
        });


    const energyParticles =
        new THREE.Points(
            energyGeometry,
            energyMaterial
        );


    coreGroup.add(
        energyParticles
    );


    /* =================================================
       CURSOR CONTROL
       STRONGER + SMOOTHER 3D RESPONSE
    ================================================= */

    let mouseX = 0;
    let mouseY = 0;

    let targetMouseX = 0;
    let targetMouseY = 0;


    const hero =
        document.querySelector(
            ".hero"
        );


    window.addEventListener(
        "mousemove",
        event => {

            /* NORMALIZED CURSOR */

            targetMouseX =
                (event.clientX /
                    window.innerWidth) -
                0.5;


            targetMouseY =
                (event.clientY /
                    window.innerHeight) -
                0.5;


            /* HERO LIGHT */

            if (hero) {

                hero.style.setProperty(
                    "--mx",
                    `${event.clientX}px`
                );

                hero.style.setProperty(
                    "--my",
                    `${event.clientY}px`
                );

            }

        }
    );


    /* =================================================
       RESIZE
    ================================================= */

    window.addEventListener(
        "resize",
        () => {

            const width =
                sceneContainer.clientWidth;


            const height =
                sceneContainer.clientHeight;


            if (height === 0) {
                return;
            }


            camera.aspect =
                width / height;


            camera.updateProjectionMatrix();


            renderer.setSize(
                width,
                height
            );

        }
    );


    /* =================================================
       ANIMATION
    ================================================= */

    const clock =
        new THREE.Clock();


    function animate() {

        requestAnimationFrame(
            animate
        );


        const elapsed =
            clock.getElapsedTime();


        /* ---------------------------------------------
           SMOOTH CURSOR
        --------------------------------------------- */

        mouseX +=
            (
                targetMouseX -
                mouseX
            ) * 0.055;


        mouseY +=
            (
                targetMouseY -
                mouseY
            ) * 0.055;


        /* ---------------------------------------------
           OUTER SHELL
        --------------------------------------------- */

        outerShell.rotation.x =
            elapsed * 0.045;


        outerShell.rotation.y =
            elapsed * 0.065;


        /* ---------------------------------------------
           SECONDARY SHELL
        --------------------------------------------- */

        shell.rotation.x =
            -elapsed * 0.08;


        shell.rotation.y =
            elapsed * 0.11;


        /* ---------------------------------------------
           INNER CORE
        --------------------------------------------- */

        core.rotation.x =
            elapsed * 0.12;


        core.rotation.y =
            -elapsed * 0.16;


        /* ---------------------------------------------
           ORBIT RINGS
        --------------------------------------------- */

        rings[0].rotation.z =
            elapsed * 0.09;


        rings[1].rotation.z =
            -elapsed * 0.065;


        rings[2].rotation.z =
            elapsed * 0.045;


        /* ---------------------------------------------
           SCANNING RING
        --------------------------------------------- */

        scanRing.rotation.z =
            elapsed * 0.8;


        scanRing.scale.setScalar(
            1 +
            Math.sin(
                elapsed * 2.2
            ) * 0.035
        );


        /* ---------------------------------------------
           ENERGY PARTICLES
        --------------------------------------------- */

        energyParticles.rotation.y =
            elapsed * 0.18;


        energyParticles.rotation.x =
            Math.sin(
                elapsed * 0.3
            ) * 0.15;


        /* ---------------------------------------------
           SATELLITES
        --------------------------------------------- */

        satellites.forEach(node => {

            const data =
                node.userData;


            const angle =
                data.angle +
                elapsed *
                data.speed;


            node.position.x =
                Math.cos(angle) *
                data.radius;


            node.position.z =
                Math.sin(angle) *
                data.radius;


            node.position.y =
                Math.sin(
                    elapsed * 0.6 +
                    data.offset
                ) * 0.65;

        });


        /* ---------------------------------------------
           PARTICLE FIELD
        --------------------------------------------- */

        particles.rotation.y =
            elapsed * 0.012;


        particles.rotation.x =
            Math.sin(
                elapsed * 0.08
            ) * 0.03;


        /* ---------------------------------------------
           CORE FLOAT
        --------------------------------------------- */

        coreGroup.position.y =
            Math.sin(
                elapsed * 0.8
            ) * 0.08;


        /* =============================================
           IMPORTANT:
           CURSOR → 3D CORE MOVEMENT
        ============================================= */


        /* ROTATE ENTIRE CORE TOWARD CURSOR */

        const targetRotationY =
            mouseX * 0.55;


        const targetRotationX =
            -mouseY * 0.38;


        /* ---------------------------------------------
   CURSOR-REACTIVE 3D CORE
--------------------------------------------- */

const cursorIntensity =
    Math.min(
        Math.sqrt(
            mouseX * mouseX +
            mouseY * mouseY
        ),
        1
    );


const targetCoreRotationY =
    targetRotationY +
    mouseX * 0.12;


const targetCoreRotationX =
    targetRotationX -
    mouseY * 0.08;


coreGroup.rotation.y +=
    (
        targetCoreRotationY -
        coreGroup.rotation.y
    ) * 0.055;


coreGroup.rotation.x +=
    (
        targetCoreRotationX -
        coreGroup.rotation.x
    ) * 0.055;


/* Subtle breathing effect */

const breathingScale =
    1 +
    cursorIntensity * 0.035;


coreGroup.scale.x +=
    (breathingScale - coreGroup.scale.x) * 0.035;


coreGroup.scale.y +=
    (breathingScale - coreGroup.scale.y) * 0.035;


coreGroup.scale.z +=
    (breathingScale - coreGroup.scale.z) * 0.035;


        /* ---------------------------------------------
           CAMERA PARALLAX
        --------------------------------------------- */

        const targetCameraX =
            mouseX * 0.65;


        const targetCameraY =
            -mouseY * 0.45;


        camera.position.x +=
            (
                targetCameraX -
                camera.position.x
            ) * 0.035;


        camera.position.y +=
            (
                targetCameraY -
                camera.position.y
            ) * 0.035;


        camera.lookAt(
            0,
            0,
            0
        );


        /* ---------------------------------------------
           POINT LIGHT FOLLOWS CURSOR
        --------------------------------------------- */

        pointLight.position.x +=
            (
                mouseX * 3 -
                pointLight.position.x
            ) * 0.035;


        pointLight.position.y +=
            (
                -mouseY * 2 -
                pointLight.position.y
            ) * 0.035;


        /* ---------------------------------------------
           CORE PULSE
        --------------------------------------------- */

        const pulse =
            1 +
            Math.sin(
                elapsed * 2.5
            ) * 0.045;


        glow.scale.setScalar(
            pulse
        );


        glowMaterial.opacity =
            0.14 +
            Math.sin(
                elapsed * 2.5
            ) * 0.035;


        /* ---------------------------------------------
           RENDER
        --------------------------------------------- */

        renderer.render(
            scene,
            camera
        );

    }


    /* =================================================
       START 3D ENGINE
    ================================================= */

    animate();


    console.log(
        "LATVERIA 3D CORE ONLINE"
    );

});
/* =====================================================
   LIVE SYSTEM CLOCK
===================================================== */

function updateSystemClock() {
    const clock = document.getElementById("systemClock");

    if (!clock) return;

    const now = new Date();

    clock.textContent = now.toLocaleTimeString("en-IN", {
        hour12: false
    });
}

updateSystemClock();

setInterval(updateSystemClock, 1000);