let alertSound = new Audio("sounds/alert.mp3")
let typing = new Audio("sounds/typing.mp3")

function detectLie(){

alertSound.play()

let val=document.getElementById("studyInput").value

let lieChance=Math.floor(Math.random()*100)

let msg="Lie probability: "+lieChance+"%"

if(lieChance>70){
msg+="\nReason: typing hesitation detected."
}
else{
msg+="\nResult uncertain. User looks suspicious."
}

typing.play()

document.getElementById("result").innerText=msg

setTimeout(()=>{

window.location="verdict.html"

},3000)

}