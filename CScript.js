let play=document.querySelector(".play");
let p1Wickets=document.querySelector("#p1Wickets");
let p1Overs=document.querySelector("#p1Overs");
let p1Score=document.querySelector("#p1Score");
let result=document.querySelector("#result");
let curscr=document.querySelector("#score");
let name1=document.querySelector(".player1sbox");
let reset=document.querySelector("#reset");
let nowickets=document.querySelector(".w");
let noovers=document.querySelector(".o");
let ok=document.querySelector("#ok");
let target=document.querySelector("#target");

let wic;
let ovr;


ok.addEventListener(("click"),()=>
{
    wic=nowickets.value;
    ovr=noovers.value;
    
    if(ovr==2)
    {
        tgt=Math.floor(Math.random()*25);
    }
    else if(ovr==5)
    {
       tgt=Math.floor(Math.random()*70);
    }
    else if(ovr==10)
    {
       tgt=Math.floor(Math.random()*120);
    }
    else if(ovr==15)
    {
       tgt=Math.floor(Math.random()*180);
    }
    else if(ovr==20)
    {
        tgt=Math.floor(Math.random()*250);
    }
    target.innerText=tgt;
    ovr=ovr*6;
    console.log(wic);
    console.log(ovr);
})

let tgt=0;



const arr=[0,1,2,3,4,5,6,7,8];
let scorenum1=0;
let wicketsnum1=0;
let oversnum1=0;


const calculate=(score,wickets,overs)=>
{
    let scr=arr[Math.floor(Math.random()*9)];
    curscr.innerText=scr;
    
    if(wicketsnum1<wic && oversnum1<ovr)
    {
        if(scr==7)
        {
            curscr.innerText="OUT";
            curscr.style.color="red";
            wicketsnum1=wicketsnum1+1;
            wickets.innerText=wicketsnum1;
            oversnum1=oversnum1+1;
            let div= Math.floor(oversnum1/6);
            let rem=oversnum1%6;
            console.log(div+"."+rem);
            overs.innerText=div+"."+rem;
        }
        else if(scr==8)
        {
            curscr.style.color="white";
            curscr.innerText="WIDE BALL";
            scorenum1=scorenum1+1;
            score.innerText=scorenum1;
        }
        else
        {
            curscr.style.color="white";
            curscr.innerText=scr;
            oversnum1=oversnum1+1;
            //overs.innerText=oversnum1;
            scorenum1=scorenum1+scr;
            score.innerText=scorenum1;
            let div= Math.floor(oversnum1/6);
            let rem=oversnum1%6;
            console.log(div+"."+rem);
            overs.innerText=div+"."+rem;
        }
    }
    if(wicketsnum1==wic || oversnum1==ovr)
    {
        if(scorenum1>tgt)
        {
            result.innerText="Congratulations! You Won";
            name2.style.color="white";
        }
        else if(scorenum1==tgt)
        {
            result.innerText="Its a draw";
            name2.style.color="white";
        }
        else
        {
            result.innerText="oops! You Lost";
            name2.style.color="white";
        }
    }
    
}

reset.addEventListener("click",()=>
{
    name1.style.color="white";
    curscr.style.color="white";
    p1Wickets.innerText="0";
    p1Overs.innerText="0";
    p1Score.innerText="00";
    curscr.innerText="SCORE";
    scorenum1=0;
    wicketsnum1=0;
    oversnum1=0;
    wic=0;
    ovr=0;
    tgt=0;
    target.innerText="TARGET";
    result.innerText="WINNER";


})

play.addEventListener("click",()=>
{
    console.log(nowickets.value);
    if(p1Wickets.innerText!=wic && oversnum1<ovr)
    {
        name1.style.color="#ccff00";
        calculate(p1Score,p1Wickets,p1Overs);
    }
    else if(p2Wickets.innerText!=wic && oversnum2<ovr)
    {
        name1.style.color="white";
        name2.style.color="#ccff00";

        calculate(p2Score,p2Wickets,p2Overs);
    }
})