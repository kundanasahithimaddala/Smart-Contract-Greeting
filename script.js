function updateGreeting() {
    let text = document.getElementById("newGreeting").value;

    if(text !== ""){
        document.getElementById("greeting").innerText = text;
    }
}