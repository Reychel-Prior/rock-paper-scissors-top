console.log("Hello!")

function getComputerChoice(){
    let randNumb = Math.floor(Math.random() * 3) + 1
    console.log(randNumb)
    if (randNumb == 1) {
        console.log("1")
    } else if (randNumb == 2) {
        console.log("2")
    } else if (randNumb == 3) {
        console.log("3")
    } else {
        console.log("Error!")
    }
}

getComputerChoice()