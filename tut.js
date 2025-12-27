let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const user = document.querySelector("#user-score");
const comp = document.querySelector("#comp-score");

const genComputerChoice = () => {
    const options = ["Rock","Paper","Scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

const drawGame = () => {
    msg.innerText = "Game was draw. Play again!";
    msg.style.backgroundColor = "#081b31"
};

const showWinner = (userWin,userchoice,compchoice) => {
    if(userWin){
        userscore++;
        user.innerText = userscore;
        msg.innerText = `You win! Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor = "green";        
    }else {
        compscore++;
        comp.innerText = compscore;
        msg.innerText = `You lose! ${compchoice} beats your ${userchoice}`;
        msg.style.backgroundColor = "red";
    }
};

const playGame = (userchoice) => {
    console.log("user choice = ",userchoice);
    const compchoice = genComputerChoice();
    console.log("comp chioce = ",compchoice);

    if(userchoice === compchoice){
        drawGame();
    }else{
        let userWin = true;
        if(userchoice === "Rock"){
            userWin = compchoice === "Paper" ? false : true;
        }else if(userchoice === "Paper"){
            userWin = compchoice === "Scissors" ? false : true;
        }else{
            userWin = compchoice === "Rock" ? false : true;
        }
        showWinner(userWin,userchoice,compchoice);
    }
};

choices.forEach((choice) => {
    console.log(choice);
    choice.addEventListener("click", () =>{
        const userchoice = choice.getAttribute("id");
        playGame(userchoice);
    });
});