const hover = document.querySelectorAll(".square")
let color = "red";

hover.forEach((square) =>{
    square.addEventListener("mouseenter", (event) => {
        event.target.style.backgroundColor = color;
    });
})

const btn = document.querySelector("button");
btn.addEventListener("click", () => {
    color = prompt();
})