let time= 10;
lettimer;
function updateTimer(){
    document.getElementById("timer").innerText= time;
    if (time === 0){
        clearInterval(timer);
        alert("Time's up!");
    }
    time--;
}
function startcountdown(){
    time=10;
    timer= setInterval(updateTimer, 1000);
}
