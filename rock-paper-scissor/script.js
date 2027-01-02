function getComputerChoice() {

    const choices = ["rock","paper","scissor"];
    const randomIndex = Math.floor(Math.random()*choices.length);
    const ComputerChoice = choices[randomIndex];
    return ComputerChoice;
    
}

function getHumanChoice() {

    const humanChoice = prompt("Enter your choice : Rock, Paper, Scissor : ");

    if(!humanChoice){
        return "Invalid";
    }
    else if(humanChoice.toLowerCase() == "rock"){
        return humanChoice.toLowerCase();
    }
    else if(humanChoice.toLowerCase() == "paper"){
        return humanChoice.toLowerCase();
    }
    else if(humanChoice.toLowerCase() == "scissor"){
        return humanChoice.toLowerCase();
    }

    else{
        return "Invalid"
    }

}





function playGame() {
    
let humanScore = 0;
let computerScore = 0;

function playRound(humanC,ComputerC) {

    if(humanC === "rock" && ComputerC === "paper" ||
         humanC === "paper" && ComputerC === "scissor" ||
          humanC === "scissor" && ComputerC === "rock"){
        console.log(`You chose ${humanC} and Computer chose ${ComputerC}`);
        computerScore+=1;
        console.log("Computer Wins the round!!");
    }

    else if(humanC === ComputerC){
        console.log(`You chose ${humanC} and Computer chose ${ComputerC}`);
        console.log("Tie !!");
        
    }

    else if(humanC === "Invalid"){
        return;
    }

    else{
        console.log(`You chose ${humanC} and Computer chose ${ComputerC}`);
        humanScore+=1;
        console.log("You Win the round!!");
    }

    
}
    for(let i =0; i<5;i++){
        const humanSelection =  getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);

    }

    console.log(`You Won ${humanScore} time(s)`);
    console.log(`Computer Won ${computerScore} time(s)`);


    if(humanScore > computerScore){

        console.log("You Win the Game :)");

    }

    else if(computerScore > humanScore){
        console.log("Computer Wins the Game :(");
    }

    else{
        console.log("Tie !!");
    }
    
}