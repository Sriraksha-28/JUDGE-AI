let mouseMoves = 0
let clicks = 0

let scanSound = new Audio("scan.mp3")
let glitchSound = new Audio("glitch.mp3")

let startTime = Date.now()


// Track mouse movement

document.addEventListener("mousemove", () => {

mouseMoves++

})


// Track clicks

document.addEventListener("click", () => {

clicks++

})


// AI scanning messages

let messages=[

"Scanning behavioral patterns...",
"Analyzing curiosity levels...",
"Detecting hesitation...",
"Tracking mouse activity...",
"Consulting the algorithm...",
"Observing suspicious activity..."

]


setInterval(()=>{

let random=messages[Math.floor(Math.random()*messages.length)]

document.getElementById("status").innerText=random

},2000)


// Start button

document.getElementById("startBtn").onclick=function(){

scanSound.play()

document.querySelector(".scanBar").style.width="100%"

setTimeout(analyzeUser,5000)

}



// Analysis

function analyzeUser(){

glitchSound.play()

let result=""

if(mouseMoves>200){

result+="Curiosity Level: HIGH <br>"

}else{

result+="Curiosity Level: LOW <br>"

}


if(clicks>10){

result+="Aggression Detected <br>"

}else{

result+="Calm Behaviour <br>"

}


let timeSpent=(Date.now()-startTime)/1000

result+="Time Observed: "+timeSpent+" seconds <br><br>"


// Funny personalities

let personalities=[

"You are chaotic but interesting.",
"You don't trust technology.",
"You are definitely procrastinating.",
"You enjoy clicking random things.",
"You are curious but slightly suspicious.",
"You probably opened this instead of studying."

]

let random=personalities[Math.floor(Math.random()*personalities.length)]

result+="Final Verdict: "+random


document.getElementById("result").innerHTML=result

}