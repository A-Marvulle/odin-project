console.log("Hello There!");

const validChoices = ["rock", "paper", "scissor"];

const MAX_ROUNDS = 5;

let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  return Math.random() < 0.33
    ? "rock"
    : Math.random() < 0.66
      ? "paper"
      : "scissor";
}

function getHumanChoice() {
  const userInput = window
    .prompt(
      "Open the console to see the results\n\nPick:\n Rock\n Paper\n Scissor",
    )
    .toLowerCase();

  if (!validChoices.includes(userInput)) {
    console.error("Invalid choice. Please pick rock, paper, or scissor.");
    return getHumanChoice();
  }
  return userInput;
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) return "tie";
  if (
    (humanChoice === "rock" && computerChoice === "scissor") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissor" && computerChoice === "paper")
  )
    return "human";
  return "computer";
}

function playGame() {
  let humanSelection = getHumanChoice();
  let computerSelection = getComputerChoice();

  const result = playRound(humanSelection, computerSelection);
  if (result === "human") humanScore++;
  if (result === "computer") computerScore++;

  console.log(
    "\n=====\nFinal Score:\nUsers: " +
      humanScore +
      "\nComputer: " +
      computerScore +
      "\n=====",
  );
}

for (let i = 0; i < MAX_ROUNDS; i++) {
  console.warn("ROUND: " + (i + 1) + " of " + MAX_ROUNDS);
  playGame();
}

console.log(
  "Final Score:\nUsers: " + humanScore + "\nComputer: " + computerScore,
);

if (humanScore > computerScore) {
  console.log("You win!");
} else if (humanScore < computerScore) {
  console.log("You lose!");
} else {
  console.log("It's a tie!");
}
