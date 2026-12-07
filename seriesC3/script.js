
const searchInput = document.getElementById("candidateSearch");

const candidateCards = [
    ...document.querySelectorAll(".candidate-card")
];

const emptyState = document.getElementById("emptyState");

const toast = document.getElementById("toast");

const menuToggle = document.querySelector(".menu-toggle");

const nav = document.querySelector(".main-nav");

let toastTimer;


// Show Notification
function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2600);

}


// Search Candidates
searchInput.addEventListener("input", (event) => {

    const query = event.target.value.trim().toLocaleLowerCase("ar");

    let visibleCount = 0;

    candidateCards.forEach((card) => {

        const searchableText =
            `${card.dataset.name} ${card.dataset.skills}`.toLocaleLowerCase("ar");

        const matches = searchableText.includes(query);

        card.hidden = !matches;

        if (matches) {
            visibleCount++;
        }

    });

    emptyState.hidden = visibleCount !== 0;

});


// Interview Button
document.querySelectorAll(".interview-btn").forEach((button) => {

    button.addEventListener("click", () => {

        const candidateName =
            button.closest(".candidate-card").dataset.name;

        showToast(`تم تجهيز دعوة مقابلة لـ ${candidateName}`);

    });

});


// CV Button
document.querySelectorAll(".details-btn").forEach((button) => {

    button.addEventListener("click", () => {

        const candidateName =
            button.closest(".candidate-card").dataset.name;

        showToast(`سيتم فتح السيرة الذاتية لـ ${candidateName}`);

    });

});


// More Options Button
document.querySelectorAll(".more-btn").forEach((button) => {

    button.addEventListener("click", () => {

        const candidateName =
            button.closest(".candidate-card").dataset.name;

        showToast(`المزيد من الخيارات: ${candidateName}`);

    });

});


// Refresh Results
document.getElementById("refreshBtn").addEventListener("click", () => {

    searchInput.value = "";

    candidateCards.forEach((card) => {
        card.hidden = false;
    });

    emptyState.hidden = true;

    showToast("تم تحديث قائمة المرشحين");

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


