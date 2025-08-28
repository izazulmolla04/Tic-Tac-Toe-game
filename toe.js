let boxes=document.querySelectorAll(".box");
let restart=document.querySelector(".restart");
let turnX=true;
let boxesArray=Array.from(boxes);
let winingConditions=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]];
boxes.forEach(box=>{
    box.addEventListener("click",()=>{
        if(turnX){
            box.innerText="X";
            turnX=false;

        }else{
            box.innerText="O";
            turnX=true;
        }
    })
})
restart.addEventListener("click",()=>{
    boxesArray.forEach(box=>{
        box.innerText="";
    })
})

checkwin=()=>{
    for(let i=0;i<winingConditions.length;i++){
        let[a,b,c]=winingConditions[i];
        if(boxesArray[a].innerText!=="" && boxesArray[a].innerText===boxesArray[b].innerText && boxesArray[b].innerText===boxesArray[c].innerText){
            alert(boxesArray[a].innerText+" is the winner");
            boxesArray.forEach(box=>{
                box.innerText="";
            })
            return;
        }
    }
}

setInterval(checkwin,100);




