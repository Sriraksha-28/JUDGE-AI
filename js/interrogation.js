let boing = new Audio("sounds/boing.mp3")
let typing = new Audio("sounds/typing.mp3")

function answer(choice){

boing.play()

let response=""

if(choice==="procrastinating"){
response="Honesty detected. Suspicious."
}

else if(choice==="curious"){
response="Curiosity level increasing..."
}

else if(choice==="mistake"){
response="You clicked by mistake but stayed."
}

else{
response="Confusion confirmed."
}

typing.play()

document.getElementById("aiResponse").innerText=response

setTimeout(()=>{

window.location="lie.html"

},3000)

}