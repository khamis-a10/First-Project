const img1 = document.getElementById("img1");
const img2 = document.getElementById("img2");
const img3 = document.getElementById("img3");

const player = document.getElementById("player");
const computer = document.getElementById("computer");
const result = document.getElementById("result");

const choices = {
    img1: "rock",
    img2: "paper",
    img3: "scissors"
};

function playGame(choice) {
    const computerChoice =
        ["rock", "paper", "scissors"][Math.floor(Math.random() * 3)];
        computer.textContent = `Computer: ${computerChoice}`;

    player.src = `img/${choice}.png`;
    computer.src = `img/${computerChoice}.png`;

    if (choice === computerChoice) {
        result.textContent = "It's a tie!";
    } else if (
        (choice === "rock" && computerChoice === "scissors") ||
        (choice === "paper" && computerChoice === "rock") ||
        (choice === "scissors" && computerChoice === "paper")
    ) {
        result.textContent = "You win!";
    } else {
        result.textContent = "Computer wins!";
    }
}

[img1, img2, img3].forEach((image) => {
    image.addEventListener("click", () => {
        playGame(choices[image.id]);
    });
});