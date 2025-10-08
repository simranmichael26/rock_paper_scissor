let userScore = 0;
let compScore = 0;
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const computerScorePara = document.querySelector("#computer-score");
const playGame = (userChoice) =>{
    console.log("user choice  = " , userChoice);
    //computer choice
    const compChoice  = computerChoice();
    console.log("computer choice  = " , compChoice)
    if(userChoice === compChoice){
        drawGame();
    }
    else{
        let userWin = true;
        if(userChoice === "rock"){
            // computer choice can be = scissor , paper
           userWin = compChoice === "paper" ? false : true;
        }
        else if(userChoice === "paper"){
            // computer choice can be = rock , scissor
            compChoice === "rock" ? true : false;
        }
        else{
            // computer choice can be = rock , paper
            userWin = compChoice === "rock" ?  false : true;
        }
        showWinner(userWin , userChoice,compChoice);
    }

};
    //generate computer choice
  const computerChoice = () =>{
    const options = ["rock" , "paper" , "scissor"];
    const randomIndex = Math.floor(Math.random()*3);
    return options[randomIndex];
    

  }


choices.forEach((choice) =>{
choice.addEventListener("click" , () =>{
    const userChoice = choice.getAttribute("id");  //tells user choice
    playGame(userChoice)

});
});
//function for draw condition 
const drawGame = () => {
    console.log("game was draw");
    msg.innerText = " Game was Draw . Play again";
    msg.style.backgroundColor = "yellow";
}
//function for show winner
const showWinner = (userWin, userChoice ,compChoice ) => {
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        console.log("you win");
        msg.innerText =  `You Win . your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }
    else{
        compScore++;
        computerScorePara.innerText = compScore;
        console.log("you lose");
         msg.innerText =  `You Lose . ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";

    }
}