let mouseMoves = 0
let clicks = 0

let scanSound = new Audio("sounds/scan.mp3")

document.addEventListener("mousemove", () => {
mouseMoves++
})

document.addEventListener("click", () => {
clicks++
})

document.getElementById("startBtn").onclick = function(){

scanSound.play()

document.getElementById("status").innerText =
"Collecting behavioral data..."

setTimeout(()=>{

localStorage.setItem("moves",mouseMoves)
localStorage.setItem("clicks",clicks)

window.location="interrogation.html"

},3000)

}