
let elements = [];
let typingTimeout = null;
let isAcknowledging = false;

const startBtn = document.querySelector("#begin");
const button = document.querySelector("#drawPrescript");
const msg = document.querySelector("#paperSlip");
const image = document.querySelector("#index");
const ruina = document.querySelector("#ruina");
const prescriptGif = document.querySelector("#prescriptGif");

const prescriptAudio = new Audio("audio/Prescript_Sound.mp3");
const backgroundAudio = new Audio("audio/Index_theme.mp3");

// Background music settings
backgroundAudio.loop = true;
backgroundAudio.volume = 0.3;

prescriptAudio.volume = 0.8;

async function prescriptList() {
    try {
        const result = await fetch("./options.json");

        if (!result.ok) {
            throw new Error(`Error in connection to json: ${result.status}`);
        }

        elements = await result.json();

    } catch (error) {
        console.error(error);
    }
}

// START BUTTON
startBtn.addEventListener("click", async () => {
    if (elements.length === 0) {
        await prescriptList();
    }

    if (!Array.isArray(elements) || elements.length === 0) {
        alert("Failed to load prescripts!");
        return;
    }

    msg.classList.remove("hide");
    button.classList.remove("hide");
    image.classList.remove("hide");
    nintendoSwitch();

    document.body.style.backgroundImage =
        "url('images/the_weaver_room.png')";

    startBtn.classList.add("hide");

    // Play background music
    backgroundAudio.play().catch(error => {
        console.error("Background audio error:", error);
    });
});

// DRAW RANDOM PRESCRIPT
function drawPrescript() {
    if (!Array.isArray(elements) || elements.length === 0) {
        return null;
    }

    const index = Math.floor(Math.random() * elements.length);

    return elements[index];
}

// CLEAR TEXT
function clean() {
    clearTimeout(typingTimeout);
    typingTimeout = null;
    msg.textContent = "";
    prescriptGif.classList.add("hide");
    prescriptGif.removeAttribute("src");

}

// STOP PRESCRIPT AUDIO
function stopPrescriptAudio() {
    prescriptAudio.pause();
    prescriptAudio.currentTime = 0;
}

// DISPLAY PRESCRIPT
async function newPrescriptDisplay() {
    const chosenPrescript = drawPrescript();

    if (!chosenPrescript) return;

    clean();
    msg.classList.remove("hide");

    typeText(msg, chosenPrescript.text || "", 35);

    // Restart prescript sound
    prescriptAudio.pause();
    prescriptAudio.currentTime = 0;

    try {
        await prescriptAudio.play();
    } catch (error) {
        console.error("Prescript audio error:", error);
    }

    if (chosenPrescript.gif){
        prescriptGif.src = chosenPrescript.gif;
        prescriptGif.classList.remove("hide");
    }
    else{
        prescriptGif.src = "";
        prescriptGif.classList.add("hide");
    }
}

// ACKNOWLEDGE BUTTON
button.addEventListener("click", () => {
    if (!isAcknowledging) {

        newPrescriptDisplay();

        button.textContent = "Acknowledge Prescript";
        isAcknowledging = true;

    } else {

        button.textContent = "Draw Prescript";
        isAcknowledging = false;

        clean();
        stopPrescriptAudio();
    }
});

// TYPING EFFECT
function typeText(targetElement, text, speed) {
    let i = 0;

    function type() {
        if (i < text.length) {
            targetElement.textContent += text.charAt(i);

            i++;

            typingTimeout = setTimeout(type, speed);
        }
    }

    type();
}
function nintendoSwitch(){
    const min = 1;
    const max = 20;

    const hehe = Math.floor(Math.random() * (max - min) + min);

    if (hehe === 7){
        ruina.classList.remove("hide");
    }
}

// INITIALIZE
prescriptList();
