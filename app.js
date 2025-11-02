let gameseq =[];
let userseq = [];

let btns =["pink","yellow","red","blue"];

let h3 = document.querySelector("h3");

let level =0; // for leveling
let started = false; // for starting the game



document.addEventListener("keypress",function(){
    if(started == false){
        console.log("game is started");
        started = true;
    }

    levelup();
});

function levelup(){
    level++;
    h3.innerText = `Level${level}`;
    let randidx = Math.floor(Math.random()*4);
    let randomcolor = btns[randidx];
    let randbtn = document.querySelector(`${randomcolor}`);
    gameseq.push(randomcolor);
    console.log(gameseq);
    gameflash(randbtn);
}

function gameflash(btn){
    btn.classList.add("flash"); 
    setTimeout(function(){
        btn.classList.remove("flash");
    }, 500);
}

function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    }, 250);
}

function btnpress(event) {
    let btn = event.currentTarget;
    userflash(btn);

    usercolor = btn.getAttribute("id");
    userseq.push(usercolor);
    console.log(userseq);

    checkans(userseq.length -1);
}

let allbtn = document.querySelectorAll(".btn");
    for (btn of allbtn){
    btn.addEventListener("click", btnpress);
}


function checkans(idx) {
    if(userseq[idx] == gameseq[idx]){
        if(userseq.length == gameseq.length){
            setTimeout(levelup(), 1000);
        }
    }
    else{
        h3.innerHTML = `Game Over ! Your score was <b> ${level}</b> <br> Press any key to start `;
        document.querySelector("body").style.backgroundColor ="red";
        setTimeout(function() {
            document.querySelector("body").style.backgroundColor = "White";
        }, 150);
        reset();
    }
}

function reset() {
    started = false;
    gameseq = [];
    userseq = [];
    level =0;
}
