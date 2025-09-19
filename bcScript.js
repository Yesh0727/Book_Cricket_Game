let play=document.querySelector(".play");
let p1Wickets=document.querySelector("#p1Wickets");
let p1Overs=document.querySelector("#p1Overs");
let p1Score=document.querySelector("#p1Score");
let p2Wickets=document.querySelector("#p2Wickets");
let p2Overs=document.querySelector("#p2Overs");
let p2Score=document.querySelector("#p2Score");
let result=document.querySelector("#result");
let curscr=document.querySelector("#score");
let name1=document.querySelector(".player1sbox");
let name2=document.querySelector(".player2sbox");
let reset=document.querySelector("#reset");
let nowickets=document.querySelector(".w");
let noovers=document.querySelector(".o");
let ok=document.querySelector("#ok");

let wic;
let ovr;

ok.addEventListener(("click"),()=>
{
    wic=nowickets.value;
    ovr=noovers.value;
    ovr=ovr*6;
    console.log(wic);
    console.log(ovr);
})



const arr=[0,1,2,3,4,5,6,7,8];
let scorenum1=0;
let wicketsnum1=0;
let oversnum1=0;
let scorenum2=0;
let wicketsnum2=0;
let oversnum2=0;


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
    else if(wicketsnum2<wic || oversnum2<ovr)
    {
        if(scr==7)
        {
            curscr.innerText="OUT";
            curscr.style.color="red";
            wicketsnum2=wicketsnum2+1;
            oversnum2=oversnum2+1;
            wickets.innerText=wicketsnum2;
            overs.innerText=oversnum2;
            let div= Math.floor(oversnum2/6);
            let rem=oversnum2%6;
            console.log(div+"."+rem);
            overs.innerText=div+"."+rem;
            
        }
        else if(scr==8)
        {
            curscr.style.color="white";
            curscr.innerText="WIDE BALL";
            scorenum2=scorenum2+1;;
            score.innerText=scorenum2;
        }
        else
        {
            curscr.style.color="white";
            curscr.innerText=scr;
            oversnum2=oversnum2+1;
            overs.innerText=oversnum2;
            scorenum2=scorenum2+scr;
            score.innerText=scorenum2;
            let div= Math.floor(oversnum2/6);
            let rem=oversnum2%6;
            console.log(div+"."+rem);
            overs.innerText=div+"."+rem;
        }
        
        if((oversnum2==ovr || wicketsnum2==wic) && scorenum1>scorenum2)
        {
            result.innerText="Congratulations! Player 1 Won";
            name2.style.color="white";
        }
        else if((wicketsnum2==wic || oversnum2>=ovr) && scorenum2>scorenum1)
        {
            result.innerText="Congratulations! Player 2 Won";
            name2.style.color="white";
        }
        else if(wicketsnum2==wic || oversnum2>=ovr)
        {
            result.innerText="Its a draw";
            name2.style.color="white";
        }

    }
    
}

reset.addEventListener("click",()=>
{
    result.innerText="WINNER";
    name2.style.color="white";
    name1.style.color="white";
    curscr.style.color="white";
    p1Wickets.innerText="0";
    p1Overs.innerText="0";
    p1Score.innerText="00";
    p2Wickets.innerText="0";
    p2Overs.innerText="0";
    p2Score.innerText="00";
    curscr.innerText="SCORE";
    scorenum1=0;
    wicketsnum1=0;
    oversnum1=0;
    scorenum2=0;
    wicketsnum2=0;
    oversnum2=0;
    wic=0;
    ovr=0;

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