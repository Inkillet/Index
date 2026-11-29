let elements = [];
let typingTimeout = null;
let isAcknowledging = false;

const startBtn = document.querySelector("#begin");
const button = document.querySelector("#drawPrescript");
const msg = document.querySelector("#paperSlip");
const image = document.querySelector("#index");

const prescriptAudio = new Audio();
const backgroundAudio = new Audio("audio/Index_theme.mp3");
backgroundAudio.loop = true;
backgroundAudio.volume = 0.3;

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
    document.body.style.backgroundImage = "url('images/the_weaver_room.png')";
    startBtn.classList.add("hide");

    try {
        await backgroundAudio.play();
    } catch (error) {
        console.warn("Background audio blocked:", error);
    }
});

function drawPrescript() {
    if (!Array.isArray(elements) || elements.length === 0) return null;

    const index = Math.floor(Math.random() * elements.length);
    return elements[index];
}

function clean() {
    clearTimeout(typingTimeout);
    msg.textContent = "";
}

function stopPrescriptAudio() {
    prescriptAudio.pause();
    prescriptAudio.currentTime = 0;
}

async function newPrescriptDisplay() {
    const chosenPrescript = drawPrescript();
    if (!chosenPrescript) return;

    clean();
    msg.classList.remove("hide");
    typeText(msg, chosenPrescript.text || "", 35);

    stopPrescriptAudio();

    if (chosenPrescript.audio) {
        prescriptAudio.src = chosenPrescript.audio;
        prescriptAudio.volume = 0.8;

        try {
            await prescriptAudio.play();
        } catch (error) {
            console.warn("Prescript audio failed:", error);
        }
    }
}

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

prescriptList();
