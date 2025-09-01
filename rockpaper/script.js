let userscore=0;
let compscore=0;

const choices=document.querySelectorAll('.choice');
const msg = document.querySelector("#msg");

const userScorePara=document.querySelector("#user-id");
const compScorePara=document.querySelector("#comp-id")

const genComChoice= () => {
    const options=["rock","paper","scissor"];
    const randIndx = Math.floor(Math.random() * 3);
    return options[randIndx];
}

drawgame=() =>{
    msg.innerText="Game was Draw,Play again";
    msg.style.backgroundColor="rgb(19, 15, 15)";
}

showWinner=(userwin,userChoice,compChoice)=>{
    if(userwin){
        userscore++;
        userScorePara.innerText=userscore;
        msg.innerText=`You Win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green"
    }
    else{
        compscore++;
        compScorePara.innerText=compscore;
        msg.innerText=`You Lost! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor="red"
    }
}

const playgame = (userChoice)=>{
    // generate computer choice
    const compChoice= genComChoice();
    // conditions of checking of who wins

    if(userChoice === compChoice){
        //  draw
        drawgame();
    }
    else{
        let userwin=true;
        if(userChoice === "rock"){
            // scissor,paper
            userwin= compChoice === "paper" ? false : true;
        }
        else if(userChoice === "paper"){
            // rock,scissor
            userwin= compChoice === "scissor" ? false : true;
        }
        else{
            userwin= compChoice === "rock" ? false : true;
        }
        showWinner(userwin,userChoice,compChoice);
    }

}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
      const userChoice = choice.getAttribute("id");
      playgame(userChoice);
    });
  });