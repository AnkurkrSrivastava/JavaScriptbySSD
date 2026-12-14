let score = JSON.parse(localStorage.getItem('score')) || {
    wins: 0,
    losses: 0,
    ties: 0
};

function resetScore(){
    score.wins = 0;
    score.losses = 0;
    score.ties = 0;
    localStorage.removeItem('score');
    document.querySelector('.js-score').innerHTML = 'SCORE RESET';
    document.querySelector('.moves-each').innerHTML = 'Play your move';
    document.querySelector('.final-result').innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
}
// Creating a default value local storage if score is null i.e. empty
// if (score === null) {
//     score = {
//         wins: 0,
//         losses: 0,
//         ties: 0
//     };
// }

document.querySelector('.rock-button-event').addEventListener('click', () => {
    playGame('paper');
}); //by using eventlistener

//keydown i.e. by pressing s,r,p for scissor, rock and paper respectively.
document.body.addEventListener('keydown', (event) => {
    if(event.key === 'r' || event.key === 'R'){
        playGame('rock');
    }else if(event.key === 'p' || event.key === 'P'){
        playGame('paper');
    }else if(event.key === 's'|| event.key === 'S'){
        playGame('scissor');
    }
});

function playGame(playerMove) {
    const computerMove = pickComputerMove();
    console.log("Computer:", computerMove);
    console.log("Player:", playerMove)
    let result = '';
    if (playerMove === 'scissor') {
        if (computerMove === 'rock') {
            result = 'you lose';
        }
        else if (computerMove === 'paper') {
            result = 'you win';
        }
        else {
            result = 'this is a tie';
        }
    }
    else if (playerMove === 'paper') {
        if (computerMove === 'rock') {
            result = 'you win';
        }
        else if (computerMove === 'paper') {
            result = 'this is a tie';
        }
        else {
            result = 'you lose';
        }
    }
    else {
        if (computerMove === 'rock') {
            result = 'this is a tie';
        }
        else if (computerMove === 'paper') {
            result = 'you lose';
        }
        else {
            result = 'you win';
        }
    }

    if (result === 'you win') {
        score.wins += 1;
    } else if (result === 'you lose') {
        score.losses += 1
    } else {
        score.ties += 1;
    }

    localStorage.setItem('score', JSON.stringify(score));

    document.querySelector('.js-score').innerHTML = `${result.toUpperCase()}`;
    document.querySelector('.moves-each').innerHTML = `You <img src = "${playerMove}.png" class="result-img"> <img src="${computerMove}.png" class="result-img"> Computer`;

    document.querySelector('.final-result').innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
}

function pickComputerMove() {
    let computerMove = '';
    const randomNumber = Math.random();
    if (randomNumber >= 0 && randomNumber < 1 / 3) {
        computerMove = 'rock';
    } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
        computerMove = 'paper';
    } else {
        computerMove = 'scissor';
    }
    return computerMove;
}

let isAutoPlaying = false;
let intervalId;
function autoPlay(){
    if (!isAutoPlaying) {
        intervalId = setInterval(function(){
        const playerMove = pickComputerMove();
        playGame(playerMove);
    }, 1500);
    isAutoPlaying = true;
    }else{
        clearInterval(intervalId);
        isAutoPlaying = false;
    }
}