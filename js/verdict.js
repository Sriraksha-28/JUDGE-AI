// sounds
let glitch = new Audio("sounds/glitch.mp3")
let success = new Audio("sounds/success.mp3")
let errorSound = new Audio("sounds/error.mp3")

window.onload = function(){

// play sounds
glitch.play()

setTimeout(()=>{
success.play()
},600)

// get stored values
let moves = localStorage.getItem("moves")
let clicks = localStorage.getItem("clicks")

// determine curiosity
let curiosity = moves > 200 ? "HIGH" : "LOW"

// funny roasts
let roasts = [

"You opened this website instead of studying.",

"You clearly don't trust buttons.",

"Your mouse movement suggests confusion.",

"Diagnosis: Chronic Internet Curiosity.",

"You clicked like someone expecting magic.",

"You are either curious or completely lost."

]

// random roast
let roast = roasts[Math.floor(Math.random()*roasts.length)]

// display verdict

document.getElementById("verdictBox").innerHTML = `

<div class="verdictItem">
Curiosity Level: <span class="highlight">${curiosity}</span>
</div>

<div class="verdictItem">
Click Aggression: <span class="highlight">${clicks}</span> clicks
</div>

<div class="verdictItem conclusion">
Conclusion: ${roast}
</div>

`

}


// appeal button

function appeal(){

errorSound.play()

let messages = [

"Appeal rejected. The AI is always right.",

"Nice try. But this system is never wrong.",

"Appeal denied. Accept your fate.",

"System response: Stop arguing with the algorithm."

]

let random = messages[Math.floor(Math.random()*messages.length)]

document.getElementById("verdictBox").innerHTML += `

<div class="verdictItem conclusion">
${random}
</div>

`

}