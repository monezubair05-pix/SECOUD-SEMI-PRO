
const toast = document.getElementById("toast");

const messageInput = document.getElementById("messageInput");

const sendBtn = document.getElementById("sendBtn");

const editProfileBtn = document.getElementById("editProfileBtn");

const skillsBtn = document.getElementById("skillsBtn");

const searchInput = document.getElementById("searchInput");


// Show Notification
function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(function () {

        toast.classList.remove("show");

    }, 2500);

}


// Send Message
sendBtn.addEventListener("click", function () {

    const message = messageInput.value.trim();

    if (message === "") {

        showToast("اكتب رسالتك أولاً.");

        messageInput.focus();

        return;

    }

    showToast("تم إرسال رسالتك بنجاح.");

    messageInput.value = "";

});


// Enter to Send
messageInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        sendBtn.click();

    }

});


// Edit Profile
editProfileBtn.addEventListener("click", function () {

    showToast("سيتم فتح صفحة تعديل الملف الشخصي قريبًا.");

});


// Skills Button
skillsBtn.addEventListener("click", function () {

    showToast("سيتم فتح تقييم المهارات قريبًا.");

});


// Search Messages
searchInput.addEventListener("input", function () {

    const searchValue = this.value.toLowerCase().trim();

    const messageItems = document.querySelectorAll(
        ".message-item, .message-note"
    );

    messageItems.forEach(function (item) {

        const itemText = item.innerText.toLowerCase();

        item.style.display =
            itemText.includes(searchValue) ? "block" : "none";

    });

});
