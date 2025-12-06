let userscore = 0;
let compscore = 0;

let choices = document.querySelectorAll(".choice");

const gencompchoice = () => {
  let options = ["rock", "paper", "sissors"];
  const rdmidx = Math.floor(Math.random() * 3);
  return options[rdmidx];
};

const drawgame = () => {
  console.log("game was draw.");
};

const showWinner = (userWin) => {
  if (userWin) {
    console.log("you win!");
  } else {
    console.log("you lose");
  }
};

const playgame = (userchoice) => {
  console.log("User choice =", userchoice);
  //generate computer choice
  const compchoice = gencompchoice();
  console.log("comp choice =", compchoice);

  if (userchoice === compchoice) {
    drawgame();
  } else {
    userWin = true;
    if (userchoice === "rock") {
      //sissors,paper
      userWin = compchoice === "paper" ? false : true;
    } else if (userchoice === "paper") {
      //rock,sissors
      userchoice = compchoice === "sissors" ? false : true;
    } else {
      //paper, rock
      userchoice = compchoice === "rock" ? false : true;
    }
    showWinner();
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userchoice = choice.getAttribute("id");
    playgame(userchoice);
  });
});
