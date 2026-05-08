const title = document.querySelector("h1");
const img1 = document.querySelector(".img1");
const img2 = document.querySelector(".img2");
const btn = document.getElementById("btn");
img1.src = ("./images/dice6.png");
img2.src = ("./images/dice6.png");

function rollDices(){
    btn.disabled = true;
    title.innerHTML = "Rolling...";
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {        
            img1.src = (`./images/dice${Math.floor(Math.random()*6)+1}.png`)
            img2.src = (`./images/dice${Math.floor(Math.random()*6)+1}.png`)
        }, 100*i);
    }   

    setTimeout(() => {
        const number1 = Math.floor(Math.random()*6)+1;
        const number2 = Math.floor(Math.random()*6)+1;

        img1.src = `./images/dice${number1}.png`;
        img2.src = `./images/dice${number2}.png`;

        if (number1 === number2) {
            title.innerHTML = "Draw!";
        } else {
            title.innerHTML = number1 > number2 ? "Player 1 Wins!" : "Player 2 Wins!";
        }
        btn.disabled = false;
    }, 1000);
}

btn.addEventListener("click", rollDices);