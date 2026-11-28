
// Elements

const progressFill = document.getElementById("progressFill");
const progressTrack = document.querySelector(".progress-track");
const statusText = document.getElementById("statusText");
const elapsedTime = document.getElementById("elapsedTime");


// Progress Bar

let progressValue = 0;

const nextPage = "../singin/index.html";

const progressInterval = setInterval(() => {

    // Increase Progress
    progressValue++;

    // Update Width
    progressFill.style.width = progressValue + "%";

    // Update Progress Number
    progressTrack.setAttribute("aria-valuenow", progressValue);


    // Change Messages

    if (progressValue === 25) {
        statusText.textContent = "جارٍ تحليل مهاراتك واهتماماتك";
    }

    else if (progressValue === 50) {
        statusText.textContent = "جارٍ البحث عن الفرص المناسبة";
    }

    else if (progressValue === 75) {
        statusText.textContent = "اقتربنا من الانتهاء!";
    }


    // When Progress Reaches 100%

    if (progressValue >= 100) {

        clearInterval(progressInterval);

        statusText.textContent = "تم تجهيز فرصك بنجاح!";

        setTimeout(() => {

            window.location.href = nextPage;

        }, 1000);

    }

}, 100);


// Timer

let totalSeconds = 0;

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
