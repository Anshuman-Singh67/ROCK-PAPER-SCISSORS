const userScore = 0
const compScore = 0

choices = document.querySelectorAll(".choice")

const Draw_game = ()=>{
    console.log("THE GAME IS A DRAW")
} 
const winner = (userWin) =>{
    if (userWin ===true){
        console.log(`YOU WIN `)
    } else {
        console.log("YOU LOOSE")
    }
}
const gen_comp_choice = () => {
    options = ['rock', 'paper', 'scissors']
    rand_option = Math.floor(Math.random() * 3)
    comp_choice = options[rand_option]
    console.log("COMPUTER CHOOSES =", comp_choice)
}

const play_game = (UserChoice) => {
    console.log("YOU CHOOSES =", UserChoice)
    gen_comp_choice()

    userWin = true
    if(UserChoice === comp_choice){
        Draw_game()
    } else{
         if (UserChoice == "paper") {
        userWin = comp_choice === "scissors"? false :true
        }
        if (UserChoice == "rock") {
        userWin = comp_choice ==="paper" ? true :false
        }
        if (UserChoice == "scissors") {
        userWin = comp_choice ==="rock" ? false : true
        }
        winner(userWin)
    }

        };

        choices.forEach(choice => {
            const UserChoice = choice.getAttribute("id");

            choice.addEventListener("click", () => {
                play_game(UserChoice);
            });
        })