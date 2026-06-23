console.log("Hello World");

// COMPUTER CHOICE
function getComputerChoice() {
    let randomNumber = Math.random();

    if (randomNumber < 0.33) return "rock";
    else if (randomNumber < 0.66) return "paper";
    else return "scissors";
}

// HUMAN CHOICE
function getHumanChoice() {
    return prompt("Rock, Paper, or Scissors?");
}

// PLAY A SINGLE ROUND
function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    if (humanChoice === computerChoice) {
        return "It's a tie!";
    }

    if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        return `You win! ${humanChoice} beats ${computerChoice}`;
    } else {
        return `You lose! ${computerChoice} beats ${humanChoice}`;
    }
}

// GAME LOOP (5 ROUNDS)
function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        const result = playRound(humanSelection, computerSelection);
        console.log(result);

        if (result.includes("You win")) {
            humanScore++;
        } else if (result.includes("You lose")) {
            computerScore++;
        }
    }

    console.log("Final Score:");
    console.log("Human:", humanScore);
    console.log("Computer:", computerScore);

    if (humanScore > computerScore) {
        console.log("You won the game!");
    } else if (computerScore > humanScore) {
        console.log("You lost the game!");
    } else {
        console.log("It's a tie game!");
    }
}

playGame();