const p = document.getElementById("result");

function getArray() {
    const input = document.getElementById("user_input").value;
    const arr = input
        .split(",")
        .map(item => item.trim())
        .filter(item => item !== "");
    return arr;
}

function drawLuckyPerson() {
    const arr = getArray();
    
    if (arr.length === 0) {
        alert("Please enter at least one name.");
        return;
    }

    const randomIndex = Math.floor(Math.random() * arr.length);
    const luckyPerson = arr[randomIndex];

    document.getElementById("result_heading").style.display = "block";
    document.getElementById("result").style.display = "block";

    p.innerText = luckyPerson;

    changeColor();
}

document.getElementById("draw_button").addEventListener("click", drawLuckyPerson);

function changeColor() {
    const colors = ["#FF5733", "#33FF57", "#3357FF", "#F333FF", "#33FFF5", "#F5FF33"];

    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    p.style.backgroundColor = randomColor;
    p.style.color = "#000";
    p.style.padding = "12px 25px";
    p.style.fontSize = "26px";
    p.style.fontWeight = "bold";
    p.style.borderRadius = "12px";
    p.style.boxShadow = "0 6px 12px rgba(0,0,0,0.3)";
    p.style.transition = "0.3s ease";
}
