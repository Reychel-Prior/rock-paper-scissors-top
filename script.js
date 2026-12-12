console.log("Hello!")

function getComputerChoice() {
    let randNumb = Math.floor(Math.random() * 3) + 1
    console.log(randNumb)
    if (randNumb == 1) {
        return "rock";
    } else if (randNumb == 2) {
        return "paper";
    } else if (randNumb == 3) {
        return "scissors"
    } else {
        return "Error!";
    }


}

function getHumanChoice() {
    let message = prompt("Choose your thingy: ")
    let humanChoice = message == "1" ? "rock"
                    : message == "2" ? "paper"
                    : message == "3" ? "scissors"
                    : "Bro is just writing nonsense"
    return humanChoice;
}

let humanScore = 0
let computerScore = 0

//let message = getHumanChoice()
console.log(getHumanChoice())