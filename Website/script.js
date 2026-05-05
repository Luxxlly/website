function sayHello() {
    const element = document.getElementById("text");

    element.classList.add("animate_animated", "animate_bounce", "animate_fast");
}

let score = 0;

function increaseScore() {
    score++;
    document.getElementById("score").textContent = score;
}