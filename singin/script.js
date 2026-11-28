
// Elements

const progressFill = document.getElementById("progressFill");

const progressTrack = document.querySelector(".progress-track");

const statusText = document.getElementById("statusText");

const elapsedTime = document.getElementById("elapsedTime");


// Progress Bar

const progressValue = 34;

window.addEventListener("load", () => {

    setTimeout(() => {

        progressFill.style.width = `${progressValue}%`;

        progressTrack.setAttribute(
            "aria-valuenow",
            progressValue
        );

    }, 250);

});


// Changing Messages

const statusMessages = [

    "جارٍ مطابقة الفرص المناسبة لك",

    "جارٍ تحليل مهاراتك واهتماماتك",

    "بنجهز لك فرص قريبة من أهدافك"

];

let messageIndex = 0;

setInterval(() => {

    messageIndex++;

    if (messageIndex >= statusMessages.length) {
        messageIndex = 0;
    }

    statusText.textContent = statusMessages[messageIndex];

}, 4000);


// Timer

let totalSeconds = 2 * 60 + 34;

function updateTimer() {

    totalSeconds++;

    const minutes = Math.floor(totalSeconds / 60);

    const seconds = totalSeconds % 60;

    const arabicNumbers = (number) => {

        return String(number)
            .padStart(2, "0")
            .replace(/[0-9]/g, digit => "٠١٢٣٤٥٦٧٨٩"[digit]);

    };

    elapsedTime.textContent =
        `${arabicNumbers(minutes)}:${arabicNumbers(seconds)}`;

}

setInterval(updateTimer, 1000);
// Get selected account type
const savedAccountType = localStorage.getItem("accountType");

// Set login type automatically
if (savedAccountType === "company") {

    companySwitch.checked = true;

} else {

    companySwitch.checked = false;

}

// Apply the selected login type
companySwitch.dispatchEvent(new Event("change"));