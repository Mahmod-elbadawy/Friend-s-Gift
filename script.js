
const giftBox = document.getElementById("giftBox");
const surprise = document.getElementById("surprise");
const yesBtn = document.getElementById("yesBtn");
const finalMessage = document.getElementById("finalMessage");

const confettiContainer = document.getElementById("confetti-container");

// ألوان الاحتفال
const colors = [
    "#ff3366",
    "#ffcc00",
    "#00e5ff",
    "#cc66ff",
    "#ffffff",
    "#00ff99",
    "#ff8c42"
];

// عند فتح الهدية: قصاصات ورق
giftBox.addEventListener("click", function () {

    giftBox.style.display = "none";
    surprise.style.display = "block";
    welcometext.style.display = "none"; 
    createConfetti();

});

// عند الضغط على عجبتك: ألعاب نارية
yesBtn.addEventListener("click", function () {

    surprise.style.display = "none";
    finalMessage.style.display = "block";
    

    createFireworks();

});

// تأثير القصاصات
function createConfetti() {

    for (let i = 0; i < 180; i++) {

        const piece = document.createElement("span");

        piece.classList.add("confetti-piece");

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.width = (5 + Math.random() * 9) + "px";
        piece.style.height = (8 + Math.random() * 13) + "px";

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.setProperty(
            "--duration",
            (3 + Math.random() * 2) + "s"
        );

        piece.style.setProperty(
            "--drift",
            (Math.random() * 300 - 150) + "px"
        );

        piece.style.setProperty(
            "--rotation",
            (Math.random() * 1200 - 600) + "deg"
        );

        if (Math.random() > 0.5) {
            piece.style.borderRadius = "50%";
        }

        confettiContainer.appendChild(piece);

        setTimeout(() => piece.remove(), 5500);

    }

}

// تأثير الألعاب النارية
function createFireworks() {

    let screen = document.getElementById("fireworks-screen");

    if (!screen) {
        screen = document.createElement("div");
        screen.id = "fireworks-screen";
        document.body.appendChild(screen);
    }

    // إطلاق 12 انفجار في أماكن مختلفة
    for (let burst = 0; burst < 12; burst++) {

        setTimeout(() => {

            const explosion = document.createElement("div");

            explosion.className = "firework-burst";

            explosion.style.left = (10 + Math.random() * 80) + "vw";
            explosion.style.top = (15 + Math.random() * 65) + "vh";

            screen.appendChild(explosion);

            // 45 شرارة في كل انفجار
            for (let i = 0; i < 45; i++) {

                const particle = document.createElement("span");

                particle.className = "firework-particle";

                const angle = (Math.PI * 2 * i) / 45;
                const distance = 70 + Math.random() * 110;

                particle.style.setProperty(
                    "--x",
                    Math.cos(angle) * distance + "px"
                );

                particle.style.setProperty(
                    "--y",
                    Math.sin(angle) * distance + "px"
                );

                particle.style.backgroundColor =
                    colors[Math.floor(Math.random() * colors.length)];

                explosion.appendChild(particle);

            }

            setTimeout(() => explosion.remove(), 1600);

        }, burst * 300);

    }

}

const noBtn = document.getElementById("noBtn");
const sadMessage = document.getElementById("sadMessage");
const sorryBtn = document.getElementById("sorryBtn");

// لما يضغط لا محبتهاش
noBtn.addEventListener("click", function () {

    surprise.style.display = "none";

    sadMessage.style.display = "block";

});

// لما يضغط خلاص خلاص عجبتني
sorryBtn.addEventListener("click", function () {

    sadMessage.style.display = "none";

    finalMessage.style.display = "block";

    createFireworks();

});