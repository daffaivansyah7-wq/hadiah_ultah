const canvas = document.getElementById("galaxy");
const ctx = canvas.getContext("2d");

let width = 0;
let height = 0;
let centerX = 0;
let centerY = 0;

let rotation = 0;
let tilt = 0;

let zoom = 1;
let targetZoom = 1;

let dragging = false;
let lastX = 0;
let lastY = 0;

let touchDistance = 0;

const particles = [];
const stars = [];

const colors = [
    "#e60046",
    "#f20d55",
    "#ff1744",
    "#ff245f",
    "#ff3975",
    "#ff4f86",
    "#ff6495",
    "#ff79a5",
    "#ff91b5",
    "#ffabc4"
];

function resize() {
    const dpr = Math.min(
        window.devicePixelRatio || 1,
        1.5
    );

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx.setTransform(
        dpr,
        0,
        0,
        dpr,
        0,
        0
    );

    centerX = width / 2;
    centerY = height / 2;
}

resize();

window.addEventListener(
    "resize",
    () => {
        resize();
        createGalaxy();
        createStars();
    }
);

function createGalaxy() {
    particles.length = 0;

    const mobile =
        window.innerWidth <= 600;

    const amount =
        mobile ? 1000 : 1600;

    const arms = 4;

    for (
        let i = 0;
        i < amount;
        i++
    ) {
        const arm =
            i % arms;

        const radius =
            Math.pow(
                Math.random(),
                .65
            );

        const angle =
            radius *
                Math.PI *
                3.8 +
            (arm / arms) *
                Math.PI *
                2;

        const spiral =
            angle +
            (Math.random() - .5) *
                .7;

        let x =
            Math.cos(spiral) *
            radius;

        let y =
            Math.sin(spiral) *
            radius;

        const heartShape =
            Math.sin(
                spiral
            );

        const heartPull =
            Math.pow(
                Math.max(
                    0,
                    heartShape
                ),
                2
            ) *
            radius *
            .25;

        y -= heartPull;

        const spread =
            (Math.random() - .5) *
            (
                .08 +
                radius *
                    .35
            );

        x += spread;
        y +=
            (Math.random() - .5) *
            (
                .08 +
                radius *
                    .25
            );

        const distance =
            Math.sqrt(
                x * x +
                y * y
            );

        const size =
            distance < .18
                ? Math.random() * 2.4 + .8
                : Math.random() * 1.7 + .35;

        particles.push({
            x,
            y,
            radius,
            angle: spiral,
            size,
            alpha:
                Math.random() *
                    .75 +
                .15,
            color:
                colors[
                    Math.floor(
                        Math.random() *
                            colors.length
                    )
                ],
            speed:
                .0003 +
                Math.random() *
                    .001,
            phase:
                Math.random() *
                Math.PI *
                2,
            depth:
                Math.random() *
                    .8 +
                .2
        });
    }

    particles.sort(
        (a, b) =>
            a.radius -
            b.radius
    );
}

function createStars() {
    stars.length = 0;

    const mobile =
        window.innerWidth <= 600;

    const amount =
        mobile ? 100 : 180;

    for (
        let i = 0;
        i < amount;
        i++
    ) {
        stars.push({
            x:
                Math.random() *
                width,
            y:
                Math.random() *
                height,
            size:
                Math.random() *
                    1.5 +
                .2,
            alpha:
                Math.random() *
                    .55 +
                .15,
            phase:
                Math.random() *
                Math.PI *
                2
        });
    }
}

createGalaxy();
createStars();

function drawBackground() {
    ctx.fillStyle =
        "#050003";

    ctx.fillRect(
        0,
        0,
        width,
        height
    );

    const backgroundGlow =
        ctx.createRadialGradient(
            centerX,
            centerY,
            0,
            centerX,
            centerY,
            Math.min(
                width,
                height
            ) * .65
        );

    backgroundGlow.addColorStop(
        0,
        "rgba(120,0,55,.16)"
    );

    backgroundGlow.addColorStop(
        .3,
        "rgba(70,0,35,.09)"
    );

    backgroundGlow.addColorStop(
        .65,
        "rgba(30,0,20,.04)"
    );

    backgroundGlow.addColorStop(
        1,
        "rgba(0,0,0,0)"
    );

    ctx.fillStyle =
        backgroundGlow;

    ctx.fillRect(
        0,
        0,
        width,
        height
    );

    const now =
        performance.now();

    for (
        let i = 0;
        i < stars.length;
        i++
    ) {
        const star =
            stars[i];

        const pulse =
            Math.sin(
                now * .001 +
                star.phase
            ) * .15;

        ctx.globalAlpha =
            Math.max(
                .04,
                star.alpha +
                    pulse
            );

        ctx.fillStyle =
            "#ffffff";

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.size,
            0,
            Math.PI * 2
        );

        ctx.fill();
    }

    ctx.globalAlpha = 1;
}

function drawCore(scale) {
    const coreSize =
        scale *
        .22 *
        zoom;

    const glow =
        ctx.createRadialGradient(
            0,
            0,
            0,
            0,
            0,
            coreSize
        );

    glow.addColorStop(
        0,
        "rgba(255,255,255,.95)"
    );

    glow.addColorStop(
        .08,
        "rgba(255,180,215,.95)"
    );

    glow.addColorStop(
        .2,
        "rgba(255,70,145,.8)"
    );

    glow.addColorStop(
        .45,
        "rgba(255,20,110,.25)"
    );

    glow.addColorStop(
        1,
        "rgba(255,0,90,0)"
    );

    ctx.fillStyle =
        glow;

    ctx.beginPath();

    ctx.arc(
        0,
        0,
        coreSize,
        0,
        Math.PI * 2
    );

    ctx.fill();

    ctx.fillStyle =
        "rgba(255,220,235,.95)";

    ctx.beginPath();

    ctx.arc(
        0,
        0,
        scale *
            .025 *
            zoom,
        0,
        Math.PI * 2
    );

    ctx.fill();
}

function drawGalaxy() {
    const scale =
        Math.min(
            width,
            height
        ) *
        .72 *
        zoom;

    ctx.save();

    ctx.translate(
        centerX,
        centerY
    );

    ctx.rotate(
        rotation
    );

    const tiltScale =
        Math.cos(tilt);

    const now =
        performance.now();

    for (
        let i = 0;
        i < particles.length;
        i++
    ) {
        const p =
            particles[i];

        p.phase +=
            p.speed;

        const pulse =
            1 +
            Math.sin(
                now * .001 +
                    p.phase
            ) *
                .035;

        const swirl =
            Math.sin(
                p.radius *
                    12 +
                    p.phase
            ) *
            .015;

        const x =
            (
                p.x +
                swirl
            ) *
            scale *
            pulse;

        const y =
            (
                p.y +
                swirl
            ) *
            scale *
            pulse *
            tiltScale;

        const alpha =
            p.alpha *
            (
                .65 +
                p.depth *
                    .35
            );

        ctx.globalAlpha =
            alpha;

        ctx.fillStyle =
            p.color;

        ctx.beginPath();

        ctx.arc(
            x,
            y,
            p.size *
                zoom,
            0,
            Math.PI * 2
        );

        ctx.fill();
    }

    ctx.globalAlpha = 1;

    drawCore(scale);

    ctx.restore();
}

function draw() {
    rotation +=
        .00065;

    zoom +=
        (
            targetZoom -
            zoom
        ) *
        .08;

    drawBackground();

    drawGalaxy();

    requestAnimationFrame(
        draw
    );
}

draw();

function getDistance(a, b) {
    const dx =
        a.clientX -
        b.clientX;

    const dy =
        a.clientY -
        b.clientY;

    return Math.sqrt(
        dx * dx +
        dy * dy
    );
}

canvas.addEventListener(
    "pointerdown",
    event => {
        dragging = true;

        lastX =
            event.clientX;

        lastY =
            event.clientY;

        try {
            canvas.setPointerCapture(
                event.pointerId
            );
        }
        catch (error) {}
    }
);

canvas.addEventListener(
    "pointermove",
    event => {
        if (!dragging) return;

        const dx =
            event.clientX -
            lastX;

        const dy =
            event.clientY -
            lastY;

        rotation +=
            dx * .008;

        tilt +=
            dy * .002;

        tilt =
            Math.max(
                -.65,
                Math.min(
                    .65,
                    tilt
                )
            );

        lastX =
            event.clientX;

        lastY =
            event.clientY;
    }
);

canvas.addEventListener(
    "pointerup",
    event => {
        dragging = false;

        try {
            canvas.releasePointerCapture(
                event.pointerId
            );
        }
        catch (error) {}
    }
);

canvas.addEventListener(
    "pointercancel",
    () => {
        dragging = false;
    }
);

canvas.addEventListener(
    "wheel",
    event => {
        event.preventDefault();

        targetZoom +=
            event.deltaY *
            -.001;

        targetZoom =
            Math.max(
                .55,
                Math.min(
                    2.5,
                    targetZoom
                )
            );
    },
    {
        passive: false
    }
);

canvas.addEventListener(
    "touchstart",
    event => {
        if (
            event.touches.length === 2
        ) {
            touchDistance =
                getDistance(
                    event.touches[0],
                    event.touches[1]
                );
        }
    },
    {
        passive: true
    }
);

canvas.addEventListener(
    "touchmove",
    event => {
        if (
            event.touches.length !== 2
        ) {
            return;
        }

        event.preventDefault();

        const currentDistance =
            getDistance(
                event.touches[0],
                event.touches[1]
            );

        if (
            touchDistance > 0
        ) {
            const change =
                currentDistance -
                touchDistance;

            targetZoom +=
                change *
                .003;

            targetZoom =
                Math.max(
                    .55,
                    Math.min(
                        2.5,
                        targetZoom
                    )
                );
        }

        touchDistance =
            currentDistance;
    },
    {
        passive: false
    }
);

canvas.addEventListener(
    "touchend",
    () => {
        touchDistance = 0;
    }
);