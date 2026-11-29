const startBtn = document.querySelector("#begin");

const button = document.querySelector("#drawPrescript");

const msg = document.querySelector("#paperSlip");

const image = document.querySelector("#index");

const audio = new Audio("audio/Prescript_Sound.mp3");


button.addEventListener("click", () => {

    // button.textContent = button.textContent === "Draw Prescript"? "Acknowledge Prescript" : "Draw Prescript"; fast if statement  if? true: false 

    if (button.textContent === "Draw Prescript") {
        newPrescriptDisplay();
        button.textContent = "Acknowledge Prescript";

    } else {

        button.textContent = "Draw Prescript";
        clean();
        msg.classList.toggle("hide");
    }

});

        //  MAKE COOL BUTTON
startBtn.addEventListener("click", () =>{
    const backgroundAudio = new Audio("audio/Index_Theme.mp3");

    msg.classList.remove("hide");
    button.classList.remove("hide");
    image.classList.remove("hide");
    document.body.style.backgroundImage = "url('images/the_weaver_room.png')";
    startBtn.classList.add("hide");
    

    backgroundAudio.play();
    
    backgroundAudio.loop = true;
    backgroundAudio.volume = 0.3;
});

function clean() {
    msg.textContent = "";
}

function newPrescriptDisplay() {
    const prescriptGiven = prescriptOptions();
    typeText(msg, prescriptGiven, 35);
    
    audio.play();
    audio.volume = 0.5;
}

function typeText(elementId, text, speed) {
    const element = document.getElementById("paperSlip");

    let i = 0;
    
    audio.volume = 0.8;
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

