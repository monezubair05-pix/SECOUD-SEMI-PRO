
const toast = document.getElementById("toast");

const searchInput = document.getElementById("searchInput");

const experienceItems = document.querySelectorAll(
    ".experience-item, .education-item"
);

const shareBtn = document.getElementById("shareBtn");

const downloadBtn = document.getElementById("downloadBtn");


// Show Notification
function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(function () {

        toast.classList.remove("show");

    }, 2500);

}


// Search in Profile
searchInput.addEventListener("input", function () {

    const searchValue = this.value.toLowerCase().trim();

    experienceItems.forEach(function (item) {

        const itemText = item.innerText.toLowerCase();

        item.style.display =
            itemText.includes(searchValue) ? "block" : "none";

    });

});


// Share Profile
shareBtn.addEventListener("click", async function () {

    try {

        await navigator.clipboard.writeText(window.location.href);

        showToast("تم نسخ رابط الملف المهني بنجاح.");

    } catch (error) {

        showToast("تعذر نسخ الرابط. انسخي الرابط من شريط العنوان.");

    }

});


// Download CV as PDF
downloadBtn.addEventListener("click", function () {

    window.print();

});
