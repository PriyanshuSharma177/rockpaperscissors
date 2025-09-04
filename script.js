const choices = document.querySelectorAll(".choice");
const resultContainer = document.querySelector(".result-container");
const gameContainer = document.querySelector(".game");
const scoreEl = document.getElementById("score");
const playerChoiceEl = document.getElementById("player-choice");
const computerChoiceEl = document.getElementById("computer-choice");
const resultText = document.getElementById("result-text");
const playAgainBtn = document.getElementById("play-again");
const rulesBtn = document.querySelector(".rules-btn");
const modal = document.getElementById("rules-modal");
const closeModalBtn = document.getElementById("close-modal");


let score = localStorage.getItem('rpslsScore') ? parseInt(localStorage.getItem('rpslsScore')) : 12;
scoreEl.textContent = score;

const options = ["rock", "paper", "scissors", "lizard", "spock"];


const outcomes = {
  rock: { beats: ["scissors", "lizard"], message: "Rock crushes Scissors, Rock crushes Lizard" },
  paper: { beats: ["rock", "spock"], message: "Paper covers Rock, Paper disproves Spock" },
  scissors: { beats: ["paper", "lizard"], message: "Scissors cuts Paper, Scissors decapitates Lizard" },
  lizard: { beats: ["spock", "paper"], message: "Lizard poisons Spock, Lizard eats Paper" },
  spock: { beats: ["scissors", "rock"], message: "Spock smashes Scissors, Spock vaporizes Rock" }
};


choices.forEach(choice => {
  choice.addEventListener("click", () => {
    const playerChoice = choice.dataset.choice;
    const computerChoice = getComputerChoice();
    determineWinner(playerChoice, computerChoice);
  });
});


function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * options.length);
  return options[randomIndex];
}


function determineWinner(player, computer) {
  gameContainer.classList.add("hidden");
  resultContainer.classList.remove("hidden");


  playerChoiceEl.innerHTML = `<div class="inner"><img src="images/icon-${player}.svg" alt="${player}" /></div>`;
  playerChoiceEl.className = `choice large ${player}`;
  
  computerChoiceEl.innerHTML = `<div class="inner"><img src="images/icon-${computer}.svg" alt="${computer}" /></div>`;
  computerChoiceEl.className = `choice large ${computer}`;

 
  if (player === computer) {
    resultText.textContent = "IT'S A DRAW";
  } 
  else if (outcomes[player].beats.includes(computer)) {
    resultText.textContent = "YOU WIN";
    score++;
    scoreEl.textContent = score;
    localStorage.setItem('rpslsScore', score);
  } 
  else {
    resultText.textContent = "YOU LOSE";
    if (score > 0) {
      score--;
      scoreEl.textContent = score;
      localStorage.setItem('rpslsScore', score);
    }
  }
}

playAgainBtn.addEventListener("click", () => {
  gameContainer.classList.remove("hidden");
  resultContainer.classList.add("hidden");
});

rulesBtn.addEventListener("click", () => {
  modal.classList.remove("hidden");
});

closeModalBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
  }
});