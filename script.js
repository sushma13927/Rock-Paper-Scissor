let playerScore = 0;
let computerScore = 0;
let round = 1;
const maxRounds = 3;

function startGame() {
    const name = document.getElementById("username").value;
    if (name === "") {
        alert("Please enter your name");
        return;
    }

    document.getElementById("playerName").innerText = "Player: " + name;
    document.getElementById("startSection").classList.add("hidden");
    document.getElementById("gameSection").classList.remove("hidden");
    updateRound();
}

function play(playerChoice) {
    if (round > maxRounds) return;

    const choices = ["rock", "paper", "scissor"];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    let resultText = `You chose ${playerChoice}, Computer chose ${computerChoice}. `;

    if (playerChoice === computerChoice) {
        resultText += "It's a tie!";
    } 
    else if (
        (playerChoice === "rock" && computerChoice === "scissor") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissor" && computerChoice === "paper")
    ) {
        resultText += "You win this round!";
        playerScore++;
    } 
    else {
        resultText += "Computer wins this round!";
        computerScore++;
    }

    document.getElementById("result").innerText = resultText;
    document.getElementById("playerScore").innerText = playerScore;
    document.getElementById("computerScore").innerText = computerScore;

    round++;
    updateRound();

    if (round > maxRounds) {
        setTimeout(showFinalResult, 500);
    }
}

function updateRound() {
    document.getElementById("roundInfo").innerText =
        "Round " + Math.min(round, maxRounds) + " of " + maxRounds;
}

function showFinalResult() {
    if (playerScore > computerScore) {
        alert("🎉 You Win the Game!");
    } else if (playerScore < computerScore) {
        alert("💻 Computer Wins the Game!");
    } else {
        alert("🤝 It's a Tie!");
    }
}

function resetGame() {
    location.reload();
}
