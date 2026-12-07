
const toast = document.getElementById("toast");

const menuToggle = document.querySelector(".menu-toggle");

const nav = document.querySelector(".main-nav");

let toastTimer;


// Show Toast Message

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


// Calendar Days

const days = document.querySelectorAll(".day");

days.forEach((day) => {

    day.addEventListener("click", () => {

        days.forEach((item) => {

            item.classList.remove("active");

        });

        day.classList.add("active");

        const selectedDay = day.querySelector("strong").textContent;

        showToast(`تم اختيار يوم ${selectedDay} أكتوبر`);

    });

});


// Add New Interview

document.getElementById("addInterview").addEventListener("click", () => {

    showToast("تم فتح نموذج إضافة مقابلة جديدة");

});


// Join Meeting

document.querySelectorAll(".meeting-link").forEach((button) => {

    button.addEventListener("click", () => {

        showToast("جاري تجهيز غرفة المقابلة");

    });

});


// Meeting Details

document.querySelectorAll(".meeting-info").forEach((button) => {

    button.addEventListener("click", () => {

        showToast("جاري عرض تفاصيل المقابلة");

    });

});


// Send Reminder

document.querySelectorAll(".reminder-btn").forEach((button) => {

    button.addEventListener("click", () => {

        showToast("تم تجهيز التذكير للمرشح");

    });

});


// Edit Meeting Time

document.querySelectorAll(".edit-btn").forEach((button) => {

    button.addEventListener("click", () => {

        showToast("جاري فتح تعديل موعد المقابلة");

    });

});


// AI Assistant

document.getElementById("assistantBtn").addEventListener("click", () => {

    showToast("جاري تجهيز التوصيات الذكية");

});


// Calendar Sync

document.getElementById("syncBtn").addEventListener("click", () => {

    showToast("ميزة مزامنة التقويم تحتاج إلى ربط الحساب");

});


// Mobile Menu

menuToggle.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.textContent = isOpen ? "×" : "☰";

});


// Navbar Links

document.querySelectorAll(".main-nav a").forEach((link) => {

    link.addEventListener("click", (event) => {

        event.preventDefault();

        document.querySelectorAll(".main-nav a").forEach((item) => {

            item.classList.remove("active");

        });

        link.classList.add("active");

        nav.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});

