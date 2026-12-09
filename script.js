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
    return message
}

let humanScore = 0
let computerScore = 0

//let message = getHumanChoice()
console.log(getHumanChoice())