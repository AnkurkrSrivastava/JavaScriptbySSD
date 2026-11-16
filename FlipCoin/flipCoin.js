function flip(){
    let flip = '';
    const randomNumber = Math.random();
    console.log(randomNumber);
    if (randomNumber >= 0 && randomNumber < 1/2) {
        flip = 'HEADS';
        console.log(flip);
    }
    else{
        flip = 'TAILS';
        console.log(flip);
    }
    //alert(`You got ${flip}`);
    document.querySelector('.result').innerHTML = `You got ${flip}`;
}