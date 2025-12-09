let userscore = 0;
let compscore = 0;

let choices = document.querySelectorAll(".choice");
let winnermsg = document.querySelector("#msg");
const gencompchoice = () => {
  let options = ["rock", "paper", "sissors"];
  const rdmidx = Math.floor(Math.random() * 3);
  return options[rdmidx];
};

const drawgame = () => {
  console.log("game was draw.");
  winnermsg.innerHTML = "Game was draw";
};

let compscorepara = document.querySelector("#comp-score");
let userscorepara = document.querySelector("#user-score");

const showWinner = (userWin) => {
  if (userWin) {
    userscore++;
    userscorepara.innerHTML = userscore;
    console.log("you win!");
    winnermsg.innerHTML = "You win";
  } else {
    compscore++;
    compscorepara.innerHTML = compscore;
    console.log("you lose");
    winnermsg.innerHTML = "You lose";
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
      userWin = compchoice === "sissors" ? false : true;
    } else {
      //paper, rock
      userWin = compchoice === "rock" ? false : true;
    }
    showWinner(userWin);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userchoice = choice.getAttribute("id");
    playgame(userchoice);
  });
});

//   else if (userchoice === "rock" && compchoice === "paper") {
//     userWin = false;
//     showWinner();
//   } else if (userchoice === "rock" && compchoice === "sissors") {
//     userWin = true;
//     showWinner();
//   } else if (userchoice === "paper" && compchoice === "sissors") {
//     userWin = false;
//     showWinner();
//   } else if (userchoice === "paper" && compchoice === "rock") {
//     userWin = true;
//     showWinner();
//   } else if (userchoice === "sissors" && compchoice === "paper") {
//     userWin = true;
//     showWinner();
//   } else if (userchoice === "sissors" && compchoice === "rock") {
//     userWin = false;
//     showWinner();
//   }
