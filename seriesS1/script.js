
document.addEventListener("DOMContentLoaded", function () {

    // Get logged-in student's name
    const welcomeName = document.getElementById("welcomeName");

    const userName = localStorage.getItem("userName");

    if (userName && userName.trim() !== "") {
        const firstName = userName.trim().split(" ")[0];
        welcomeName.textContent = firstName;
    }

    // Explore opportunities button
    const exploreBtn = document.getElementById("exploreBtn");

    exploreBtn.addEventListener("click", function () {
        document.getElementById("recommendedJobs")
            .scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
    });

});
document.addEventListener("DOMContentLoaded", () => {
    // 1. تحريك شريط التقدم العام بسلاسة عند تحميل الصفحة
    const progressFill = document.querySelector(".overall-progress-fill");
    if (progressFill) {
        const targetWidth = progressFill.getAttribute("data-progress");
        setTimeout(() => {
            progressFill.style.width = targetWidth;
        }, 200);
    }

    // 2. تفاعل عند النقر على المهارة المغلقة (الخطوة القادمة)
    const lockedSkills = document.querySelectorAll(".locked-skill");
    lockedSkills.forEach(skill => {
        skill.addEventListener("click", () => {
            const statusText = skill.querySelector(".skill-status");
            const originalText = statusText.textContent;
            
            statusText.textContent = "أكمل مهارة TypeScript أولاً لفتح هذا المسار";
            statusText.style.color = "#4f46e5";

            setTimeout(() => {
                statusText.textContent = originalText;
                statusText.style.color = "#828ca0";
            }, 2500);
        });
    });
});
