// ======================================
// Elements
// ======================================

const envelope = document.getElementById("envelope");
const typedMessage = document.getElementById("typed-message");

const popup = document.getElementById("popup");
const surpriseBtn = document.getElementById("surpriseBtn");
const videoBtn = document.getElementById("videoBtn");
const videoPopup = document.getElementById("videoPopup");
const closeVideo = document.getElementById("closeVideo");
const surpriseVideo = document.getElementById("surpriseVideo");
const letterPaper = document.querySelector(".letter-paper");
const closePopup = document.getElementById("closePopup");
const envelopeWrapper = document.querySelector(".envelope-wrapper");

const music = document.getElementById("bgMusic");
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

let opened = false;
let animationId = null;

// ======================================
// Birthday Message
// ======================================

const message = `Happy birthday, my Babi! ❤️

I just want to say how grateful I am to have you in my life. You make my days happier just by being you. I hope you enjoy your special day and always remember how loved and appreciated you are.

I wish you happiness, good health, and success in everything you do. I'll always be here to support you and cheer for you.

Happy birthday, Babi. I love you so much. ❤️`;

// ======================================
// Reveal Letter
// ======================================

function revealLetter() {
    if (opened) return;

    opened = true;

    document.body.classList.add("revealed");
    document.body.classList.add("show");
    envelope.classList.add("gone");
    envelope.classList.add("open");
    envelope.classList.add("expand");

    setTimeout(() => {
        startTyping();
        if (music && typeof music.play === 'function') {
            music.volume = 0.4;
            music.play().catch(() => {});
        }
    }, 450);
}

// ======================================
// Typewriter Effect
// ======================================

function startTyping() {

    let i = 0;

    function type() {

        if (i >= message.length) return;

        const char = message.charAt(i);

        if (char === "\n") {
            typedMessage.innerHTML += "<br>";
        } else {
            typedMessage.innerHTML += char;
        }

        i++;

        setTimeout(type, 35);

    }

    type();

}

// ======================================
// Popup
// ======================================

let surpriseAttempts = 0;
let surpriseReady = false;
let dodgeTimer = null;

function resetSurpriseButton() {
    surpriseBtn.classList.remove("dodging", "surprise-ready");
    surpriseBtn.style.position = "relative";
    surpriseBtn.style.left = "0px";
    surpriseBtn.style.top = "0px";
    surpriseBtn.style.transform = "";
    surpriseBtn.textContent = "🎁 One More Surprise";
    surpriseAttempts = 0;
    surpriseReady = false;
}

function moveSurpriseButton() {
    if (surpriseReady) return;

    const envelopeRect = envelope.getBoundingClientRect();
    const buttonWidth = surpriseBtn.offsetWidth;
    const buttonHeight = surpriseBtn.offsetHeight;
    const maxX = Math.max(0, envelopeRect.width - buttonWidth - 20);
    const maxY = Math.max(0, envelopeRect.height - buttonHeight - 20);
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    surpriseBtn.style.left = `${x}px`;
    surpriseBtn.style.top = `${y}px`;
    surpriseBtn.style.transform = "translate(0, 0)";
    surpriseBtn.classList.add("dodging");
}

function triggerSurpriseGame() {
    if (surpriseReady) return;

    surpriseAttempts += 1;

    if (surpriseAttempts >= 3) {
        surpriseReady = true;
        surpriseBtn.classList.remove("dodging");
        surpriseBtn.classList.add("surprise-ready");
        surpriseBtn.style.left = "50%";
        surpriseBtn.style.top = "50%";
        surpriseBtn.style.transform = "translate(-50%, -50%)";
        surpriseBtn.textContent = "🎁 Ready!";
        return;
    }

    moveSurpriseButton();
}

surpriseBtn.addEventListener("click", () => {
    if (surpriseReady) {
        revealLetter();
        return;
    }

    envelope.classList.remove("shake");
    void envelope.offsetWidth;
    envelope.classList.add("shake");

    document.body.classList.add("message-closing");
    setTimeout(() => {
        document.body.classList.remove("message-closing");
    }, 250);

    triggerSurpriseGame();
});

videoBtn.addEventListener("click", () => {
    // stop background music when opening the video
    if (music && !music.paused) {
        try { music.pause(); } catch(e){}
        try { music.currentTime = 0; } catch(e){}
    }
    videoPopup.classList.add("active");
    videoPopup.setAttribute("aria-hidden", "false");
    if (surpriseVideo && typeof surpriseVideo.play === 'function') {
        surpriseVideo.play().catch(() => {});
    }
});

// Ensure music is paused if the video starts by any means
if (surpriseVideo) {
    surpriseVideo.addEventListener('play', () => {
        if (music && !music.paused) {
            try { music.pause(); } catch(e){}
            try { music.currentTime = 0; } catch(e){}
        }
    });
}

closeVideo.addEventListener("click", closeVideoPopup);

videoPopup.addEventListener("click", (e) => {
    if (e.target === videoPopup) {
        closeVideoPopup();
    }
});

closePopup.addEventListener("click", closePopupCard);

popup.addEventListener("click", (e) => {
    if (e.target === popup) {
        closePopupCard();
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closePopupCard();
        closeVideoPopup();
    }
});

function closePopupCard() {
    popup.classList.remove("active");
}

function closeVideoPopup() {
    videoPopup.classList.remove("active");
    videoPopup.setAttribute("aria-hidden", "true");
    // pause and reset the video when closing
    if (surpriseVideo) {
        try { surpriseVideo.pause(); } catch(e){}
        try { surpriseVideo.currentTime = 0; } catch(e){}
    }
}

// ======================================
// Confetti
// ======================================

function startConfetti() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = [
        "#ff4d6d",
        "#ffb703",
        "#8ecae6",
        "#b5179e",
        "#90be6d",
        "#ffffff"
    ];

    const particles = [];
    const sideParticles = [];

    for (let i = 0; i < 180; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            radius: Math.random() * 5 + 2,
            speed: Math.random() * 4 + 2,
            drift: Math.random() * 2 - 1,
            tilt: Math.random() * 0.6,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }

    // side-focused confetti: left and right edge streams
    for (let i = 0; i < 120; i++) {
        const fromLeft = Math.random() < 0.5;
        sideParticles.push({
            x: fromLeft ? (Math.random() * 120) : (canvas.width - Math.random() * 120),
            y: -Math.random() * canvas.height,
            radius: Math.random() * 4 + 1.5,
            speed: Math.random() * 3 + 1.5,
            drift: fromLeft ? (Math.random() * 1.2) : -(Math.random() * 1.2),
            color: colors[Math.floor(Math.random() * colors.length)],
            opacity: 0.95
        });
    }

    function animate() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {
            ctx.beginPath();
            ctx.fillStyle = p.color;
            ctx.globalAlpha = 1;
            ctx.ellipse(p.x, p.y, p.radius, p.radius * (1 + p.tilt), 0, 0, Math.PI * 2);
            ctx.fill();

            p.y += p.speed;
            p.x += p.drift;

            if (p.y > canvas.height) {
                p.y = -20 - Math.random() * 60;
                p.x = Math.random() * canvas.width;
            }
        });

        sideParticles.forEach(p => {
            ctx.beginPath();
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.opacity;
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();

            p.y += p.speed + Math.random() * 1.2;
            p.x += p.drift * (Math.random() * 0.7 + 0.6);

            // gentle horizontal wander
            p.drift += (Math.random() - 0.5) * 0.08;

            if (p.y > canvas.height) {
                const fromLeft = Math.random() < 0.5;
                p.y = -10 - Math.random() * 140;
                p.x = fromLeft ? (Math.random() * 120) : (canvas.width - Math.random() * 120);
                p.drift = fromLeft ? (Math.random() * 1.2) : -(Math.random() * 1.2);
            }
        });

        ctx.globalAlpha = 1;
        animationId = requestAnimationFrame(animate);
    }

    animate();

    // Stop confetti after 9 seconds
    setTimeout(() => {
        cancelAnimationFrame(animationId);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 9000);

}

// ======================================
// Resize
// ======================================

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});