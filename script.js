console.log("Hello!")

function getComputerChoice() {
    let randNumb = Math.floor(Math.random() * 3) + 1
    if (randNumb == 1) {
        return "rock";
    } else if (randNumb == 2) {
        return "paper";
    } else if (randNumb == 3) {
        return "scissors";
    } else {
        return "Error!";
    }
}

function getHumanChoice() {
    let message = prompt("Choose your thingy: ")
    return message;
}

function playGame(){

    function playRound(humanChoice, computerChoice){
        humanChoice = humanChoice.toLowerCase()
        console.log(humanChoice)
        console.log(computerChoice)
        if (humanChoice == computerChoice){
            return "It's a tie! No points";
        }
        switch (humanChoice) {
            case "rock":
                if (computerChoice == "paper"){
                    computerScore += 1;
                    return "You lose! Paper beats Rock";
                } else if (computerChoice == "scissors"){
                    humanScore += 1
                    return "You win! Rock beats Scissors";
                }
                break;
            case "paper":
                if (computerChoice == "rock") {
                    humanScore += 1;
                    return "You win! Paper beats Rock";
                } else if (computerChoice == "scissors") {
                    computerScore += 1
                    return "You lose! Scissors beat Paper"
                }
                break;
            case "scissors":
                if (computerChoice == "rock") {
                    computerScore += 1;
                    return "You lose! Rock beats Scissors";
                } else if (computerChoice == "paper") {
                    humanScore += 1
                    return "You win! Scissors beat paper";
                }
                break;
            default:
                return "Error, option not found.";
        }
    }

    let humanScore = 0;
    let computerScore = 0;

    console.log(playRound(getHumanChoice(), getComputerChoice()));
    console.log(`Current score: \nHuman: ${humanScore}\nComputer: ${computerScore}`)

    console.log(playRound(getHumanChoice(), getComputerChoice()));
    console.log(`Current score: \nHuman: ${humanScore}\nComputer: ${computerScore}`)

    console.log(playRound(getHumanChoice(), getComputerChoice()));
    console.log(`Current score: \nHuman: ${humanScore}\nComputer: ${computerScore}`)

    console.log(playRound(getHumanChoice(), getComputerChoice()));
    console.log(`Current score: \nHuman: ${humanScore}\nComputer: ${computerScore}`)

    console.log(playRound(getHumanChoice(), getComputerChoice()));
    console.log(`Final score: \nHuman: ${humanScore}\nComputer: ${computerScore}`)
}

playGame();