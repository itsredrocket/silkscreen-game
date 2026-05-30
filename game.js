const player = document.getElementById("player");
const game = document.getElementById("game");
const scoreDisplay = document.getElementById("score");

let score = 0;

// Move player
function movePlayer(x) {
    player.style.left = x + "px";
}

// Mouse control (PC)
document.addEventListener("mousemove", (e) => {
    movePlayer(e.clientX);
});

// Touch control (Mobile)
document.addEventListener("touchmove", (e) => {
    movePlayer(e.touches[0].clientX);
});

// Create falling shirt
function createShirt() {

    const shirt = document.createElement("div");

    shirt.classList.add("shirt");

    shirt.style.left =
        Math.random() * (window.innerWidth - 50) + "px";

    game.appendChild(shirt);

    let y = 0;

    const fall = setInterval(() => {

        y += 5;

        shirt.style.top = y + "px";

        const shirtRect = shirt.getBoundingClientRect();
        const playerRect = player.getBoundingClientRect();

        // Catch detection
        if (
            shirtRect.bottom >= playerRect.top &&
            shirtRect.left < playerRect.right &&
            shirtRect.right > playerRect.left
        ) {

            score += 10;

            scoreDisplay.innerText =
                "Score: " + score;

            clearInterval(fall);
            shirt.remove();
        }

        // Remove if missed
        if (y > window.innerHeight) {

            clearInterval(fall);
            shirt.remove();
        }

    }, 20);
}

// Create a new shirt every second
setInterval(createShirt, 1000);