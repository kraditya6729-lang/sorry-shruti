/* =========================
   PAGE NAVIGATION
========================= */

function showLogin() {

    const music = document.getElementById("bgMusic");

    music.play().catch(() => {});

    document.getElementById("welcomePage").style.display = "none";

    document.getElementById("loginPage").style.display = "flex";
}

/* =========================
   LOGIN
========================= */

function login() {

    const user =
        document.getElementById("username").value.trim();

    const pass =
        document.getElementById("password").value.trim();

    if (
        user === "mybestie@gmail.com" &&
        pass === "sorryshruti"
    ) {

        document.getElementById("loginPage").style.display = "none";

        document.getElementById("apologyPage").style.display = "flex";

        startTyping();

    } else {

        alert("Wrong Login Details 🌸");

    }
}

/* =========================
   TYPEWRITER
========================= */

const apologyMessage = `

Dear Shruti,

You have always been one of the most important people in my life.

I know I made mistakes.

I know I hurt someone who never deserved it.

This website isn't meant to justify anything.

It's simply my way of saying that I am genuinely sorry.

Thank you for taking the time to read this.

— Aditya

`;

let typingIndex = 0;

function startTyping() {

    const area =
        document.getElementById("typingText");

    area.innerHTML = "";

    typingIndex = 0;

    function type() {

        if (typingIndex < apologyMessage.length) {

            area.innerHTML +=
                apologyMessage.charAt(typingIndex);

            typingIndex++;

            setTimeout(type, 35);

        }

    }

    type();
}

/* =========================
   PLAY VOICE NOTE
========================= */

function playVoice() {

    const bgMusic =
        document.getElementById("bgMusic");

    bgMusic.volume = 0.2;

    document.getElementById("voiceNote").play();
}

/* =========================
   AFTER VOICE NOTE
========================= */

document
    .getElementById("voiceNote")
    .addEventListener("ended", () => {

        document.getElementById("bgMusic").volume = 0.5;

        document.getElementById("apologyPage").style.display = "none";

        document.getElementById("forgivePage").style.display = "flex";

    });

/* =========================
   YES BUTTON
========================= */

document
    .getElementById("yesBtn")
    .addEventListener("click", () => {

        document.getElementById("forgivePage").style.display = "none";

        document.getElementById("thankYouPage").style.display = "flex";

    });

/* =========================
   RUNNING NO BUTTON
========================= */

const noBtn =
    document.getElementById("noBtn");

function moveNoButton() {

    const container =
        document.querySelector(".buttonArea");

    const maxX =
        container.clientWidth -
        noBtn.offsetWidth -
        20;

    const maxY =
        container.clientHeight -
        noBtn.offsetHeight -
        20;

    const randomX =
        Math.random() * maxX;

    const randomY =
        Math.random() * maxY;

    noBtn.style.left =
        randomX + "px";

    noBtn.style.top =
        randomY + "px";
}

/* Desktop */

noBtn.addEventListener(
    "mouseenter",
    moveNoButton
);

/* Mobile */

noBtn.addEventListener(
    "touchstart",
    function (e) {

        e.preventDefault();

        moveNoButton();
    }
);

/* Extra Protection */

noBtn.addEventListener(
    "click",
    function (e) {

        e.preventDefault();

        moveNoButton();
    }
);

/* =========================
   FLOATING HEARTS
========================= */

for (let i = 0; i < 45; i++) {

    const heart =
        document.createElement("span");

    heart.innerHTML = "❤️";

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.fontSize =
        (18 + Math.random() * 18) + "px";

    heart.style.animationDuration =
        (6 + Math.random() * 8) + "s";

    document
        .getElementById("hearts")
        .appendChild(heart);
}

/* =========================
   FLOATING STARS
========================= */

for (let i = 0; i < 150; i++) {

    const star =
        document.createElement("span");

    star.innerHTML = "✨";

    star.style.left =
        Math.random() * 100 + "%";

    star.style.top =
        Math.random() * 100 + "%";

    star.style.fontSize =
        (8 + Math.random() * 10) + "px";

    document
        .getElementById("stars")
        .appendChild(star);
}

/* =========================
   FLOATING SORRY SHRUTI
========================= */

for (let i = 0; i < 20; i++) {

    const text =
        document.createElement("span");

    text.innerHTML =
        "Sorry Shruti";

    text.style.left =
        Math.random() * 100 + "%";

    text.style.fontSize =
        (16 + Math.random() * 12) + "px";

    text.style.animationDuration =
        (8 + Math.random() * 10) + "s";

    document
        .getElementById("sorryText")
        .appendChild(text);
}