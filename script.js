let userScore =0;
let computerScore =0;

// DOM = Document object Model
// Treelike structure that is a clone of the HTML sctructure

const userChoice= document.getElementById('userChoice');
const computerChoice= document.getElementById('computerChoice');
const roundResulr= document.getElementById('roundResult');
const score= document.getElementById('score');


const rockButton =document.getElementById("rock");
const paperButton=document.getElementById("paper");
const scissorsButton=document.getElementById("scissors");
const resetButton=document.getElementById("reset");

// Randomly generate a move by the computer

function computerMove(){
const moves = ['rock ', 'paper', 'scissors'];
// 0,1,2
const randomMoveGenerator= Math.floor(Math.random()* moves.length );
return moves [randomMovesGenerator];



}


// main game logic:who wins


function getroundresult(user, computer){
    if(user === computer) return 'tie';

const userWins=
(user === 'rock' && computer === 'scissors') ||
(user ==='paper' && computer ==='rock') ||
(user === 'scissors' && computer=== 'paper'); 

return userWins ? 'win' : 'lose';

}

