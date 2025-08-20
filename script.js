let userscore = 0;
let computerscore = 0;

const choices = document.querySelectorAll('.choice');
const msg = document.querySelector('#msg');

const userScoreDisplay = document.querySelector('#user-score');
const computerScoreDisplay = document.querySelector('#computer-score');

const compchoice = () =>{
    const ch = ['rock', 'paper', 'scissors'];
    const random = Math.floor(Math.random()*3)
    return ch[random];
}

const playgame = (userchoice) => {
    const comp = compchoice();
    const user = userchoice;
    if(user === comp){ 
        console.log("It's a tie!");
        msg.innerText = "It's a tie!";
        msg.style.backgroundColor = '#081b31';
    }

    else if((user === 'rock' && comp === 'scissors') || 
            (user === 'paper' && comp === 'rock') || 
            (user === 'scissors' && comp === 'paper')) {
        userscore++;
        console.log(`You win! ${user} beats ${comp}`);
        msg.innerText = `You win! ${user} beats ${comp}`;
        msg.style.backgroundColor = 'green';
    } else {
        computerscore++;
        console.log(`You lose! ${comp} beats ${user}`);
        msg.innerText = `You lose! ${comp} beats ${user}`;
        msg.style.backgroundColor = 'red';
    }
}

choices.forEach((choice)=>{
    choice.addEventListener('click', ()=>{
        const userchoice = choice.getAttribute('id');
        playgame(userchoice);  
        userScoreDisplay.innerText = userscore;
        computerScoreDisplay.innerText = computerscore;
    });
})