let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const gencompchoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randInx = Math.floor(Math.random() * 3);
    return options[randInx];
}
const drawgame = () => {
    msg.innerText = "game was draw! play again";
     msg.style.backgroundColor = "orange";
}


const showwinner = (userwin) => {
    if (userwin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = "you win!";
        msg.style.backgroundColor ="green";

    } else {
        compScore++;
        compScorePara.innerText = compScore;

        msg.innerText = "you lose!";
                msg.style.backgroundColor ="red";

    }
}

const playGame = (userchoice) => {
    // console.log("user choice =", userchoice);
    const compchoice = gencompchoice();
    // console.log("comp choice =", compchoice);
    if (userchoice === compchoice) {
        drawgame();
    } else {
        let userwin = true;
        if (userchoice === "rock") {
            //paper,scissor
            userwin = compchoice === "paper" ? false : true;
        } else if (userchoice === "paper") {
            //rock,scissor
            userwin = compchoice === "scissors" ? false : true;
        } else {
            //paper,rock
            userwin = compchoice === "rock" ? false : true;
        }
        showwinner(userwin);
    }
};


choices.forEach((choice) => {
    // console.log(choice);
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});