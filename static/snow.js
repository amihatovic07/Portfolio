
const canvas = document.getElementById('snow-canvas');
const ctx = canvas.getContext('2d');

let snowflakes = [];
let animationId = null;

const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
);

function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createSnowflakes();
}

function createSnowflakes() {
    snowflakes = [];

    const count = Math.min(
        130,
        Math.floor(window.innerWidth / 10)
    );

    for (let i = 0; i < count; i++) {
        snowflakes.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            radius: Math.random() * 2.5 + 0.7,
            speed: Math.random() * 0.8 + 0.3,
            drift: Math.random() * 0.6 + 0.2,
            phase: Math.random() * Math.PI * 2,
            opacity: Math.random() * 0.5 + 0.3
        });
    }
}

function animateSnow() {
    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    snowflakes.forEach(flake => {
        const darkMode =
        document.documentElement.getAttribute('data-theme') === 'dark';

        ctx.fillStyle = darkMode
            ? `rgba(255,255,255,${flake.opacity})`
            : `rgba(85,65,140,${flake.opacity})`;
        ctx.beginPath();
        ctx.arc(
            flake.x,
            flake.y,
            flake.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(255,0,0,${flake.opacity})`;
        ctx.fill();

        flake.phase += 0.01;
        flake.x += Math.sin(flake.phase) * flake.drift;
        flake.y += flake.speed;

        if (flake.y > window.innerHeight + 5) {
            flake.y = -5;
            flake.x = Math.random() * window.innerWidth;
        }

        if (flake.x < -5) flake.x = window.innerWidth + 5;
        if (flake.x > window.innerWidth + 5) flake.x = -5;
    });

    animationId = requestAnimationFrame(animateSnow);
}

function updateMotionPreference() {
    if (animationId !== null) {
        cancelAnimationFrame(animationId);
        animationId = null;
    }

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    if (!reducedMotion.matches) {
        animateSnow();
    }
}

window.addEventListener('resize', resizeCanvas);
reducedMotion.addEventListener('change', updateMotionPreference);

resizeCanvas();
updateMotionPreference();
