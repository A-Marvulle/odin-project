console.log("Hello There!");

const validChoices = ["rock", "paper", "scissor"];

const MAX_ROUNDS = 5;

let round = 1;

let humanScore = 0;
let computerScore = 0;

const humanChoiceElement = document.getElementById("displayHumanChoice");
const computerChoiceElement = document.getElementById("displayComputerChoice");
const humanScoreElement = document.getElementById("displayHumanScore");
const computerScoreElement = document.getElementById("displayComputerChoice");
const winnerElement = document.getElementById("displayWinner");
const roundElement = document.getElementById("displayRoundNumber");
const buttons = document.querySelectorAll("button");
roundElement.textContent = round + " / " + MAX_ROUNDS;

function getComputerChoice() {
  return Math.random() < 0.33
    ? "rock"
    : Math.random() < 0.66
      ? "paper"
      : "scissor";
}

function getHumanChoice(choice) {
  return choice;
}

function playRound(humanChoice, computerChoice) {
  humanChoiceElement.textContent = humanChoice;
  computerChoiceElement.textContent = computerChoice;

  if (humanChoice === computerChoice) return "tie";
  if (
    (humanChoice === "rock" && computerChoice === "scissor") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissor" && computerChoice === "paper")
  )
    return "human";
  return "computer";
}

function defineWinner() {
  if (humanScore > computerScore) {
    winnerElement.textContent = "Human wins!";
  } else if (computerScore > humanScore) {
    winnerElement.textContent = "Computer wins!";
  } else {
    winnerElement.textContent = "It's a tie!";
  }
  buttons.forEach((button) => {
    button.disabled = true;
  });
}

function playGame(humanChoice) {
  let humanSelection = humanChoice;
  let computerSelection = getComputerChoice();
  const result = playRound(humanSelection, computerSelection);
  if (result === "human") {
    humanScore++;
    humanScoreElement.textContent = humanScore;
  }

  if (result === "computer") {
    computerScore++;
    computerScoreElement.textContent = computerScore;
  }

  round++;
  roundElement.textContent = round + " / " + MAX_ROUNDS;
  if (round >= 5) {
    defineWinner();
    return;
  }
}
