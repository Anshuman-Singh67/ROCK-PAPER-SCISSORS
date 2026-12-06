let userScore = 0
let compScore = 0

userS = document.querySelector("#user-score")
compS = document.querySelector("#comp-score")
choices = document.querySelectorAll(".choice")
msg = document.querySelector("#msg")
msg_box = document.querySelector(".msg")
comp_choosen = document.querySelector("#choosen-comp")   
user_choosen = document.querySelector("#choosen-user")
reset_box = document.querySelector(".reset")
reset = document.querySelector("#reset") 

const Draw_game = ()=>{
    console.log("THE GAME IS A DRAW")
    msg.innerHTML = "<b>DRAW !!</b>"
    msg_box.style.backgroundColor = "#005f73"
    msg.style.color = "white"
} 

const res = () => {
    reset.addEventListener("click", () => {
        userScore = 0
        compScore = 0
        comp_choosen.hidden = true
        user_choosen.hidden = true
        userS.innerText = userScore
        compS.innerText = compScore
        msg.innerHTML = "<b>PLAY YOUR MOVE</b>"
        msg_box.style.backgroundColor = "#4a4e69"
        msg.style.color = "#f2e9e4"

    })
}

const winner = (userWin) =>{
    if (userWin ===true){
        console.log(`YOU WIN `)
        msg.innerHTML = "<B>YOU WIN</B>"
        userScore ++
        userS.innerText = userScore
        msg_box.style.backgroundColor = "#ccd5ae"
        msg.style.color = "#22223b"
        

    } else {
        console.log("YOU LOOSE")
        msg.innerHTML = "<B>YOU LOOSE<B/>"
        compScore ++
        compS.innerText = compScore
        msg_box.style.backgroundColor = "#9e2a2b"
        msg.style.color = "white"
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

    user_choosen.hidden = false
    user_choosen.innerText = UserChoice
    comp_choosen.hidden = false 
    comp_choosen.innerText = comp_choice

        };

choices.forEach(choice => {
    const UserChoice = choice.getAttribute("id");

    choice.addEventListener("click", () => {
    play_game(UserChoice);
    res()
     });
})