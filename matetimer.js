let winter = 0;
let hotter = 0;
const regularPot = 240;
const electricPot = 90;
let options;
let weather;
let choice;
let startTimer;
let question;

//make a start timer button

function finishSound(){
    let audio = new Audio("timerend.mp3");
    audio.play();
}

function timer(duration, display){
    var timer = duration, minutes, seconds;
    var interval = setInterval(function (){
        minutes = parseInt(timer / 60, 10)
        seconds = parseInt(timer % 60, 10);

        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        display.textContent = minutes + ":" + seconds;

        if (--timer < 0){
            timer = 0;
            clearInterval(interval);
            finishSound();
        }
    }, 1000);
}

function choosePot(value){
    if(value == "Regular"){
        return 240;
    } else{
        return 90;
    }
}

function considerWeather(weType, time){
    if(weType == "Colder")
        time += 30;
    return time;
}

function considerChoice(choType, time){
    if(choType == "Hotter")
        time += 15;
    return time;
}

window.onload = function (){
    var time;

    options = this.document.querySelectorAll(".option-timer");

    options.forEach(option => {
        option.addEventListener("click", function(){
            options.forEach(option => {
                option.classList.remove("pointed-option");
            })
            let potType = this.textContent;
            time = choosePot(potType);
            option.classList.add("pointed-option");
        })
    })

    weather = this.document.querySelectorAll(".weather-timer");

    weather.forEach(we => {
        we.addEventListener("click", function(){
            weather.forEach(we => {
                we.classList.remove("weather-option");
            })
            let weType = this.textContent;
            time = considerWeather(weType, time);
            we.classList.add("weather-option");
        })
    })

    choice = this.document.querySelectorAll(".choice-timer");

    choice.forEach(cho => {
        cho.addEventListener("click", function(){
            choice.forEach(cho => {
                cho.classList.remove("choice-option");
            })
            let choType = this.textContent;
            time = considerChoice(choType, time);
            cho.classList.add("choice-option");
        })
    })

    display = this.document.querySelector('#base-timer-display');
    
    startTimer = document.getElementById("start-timer");
    startTimer.addEventListener("click", () => timer(time, display));
}