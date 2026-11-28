const chooseButtons = document.querySelectorAll(".choose-btn");
const accountCards = document.querySelectorAll(".account-card");

chooseButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Remove selection from all cards
        accountCards.forEach(function (card) {
            card.classList.remove("selected");
        });

        // Select clicked card
        this.closest(".account-card").classList.add("selected");
        const selectedType = this.dataset.type;

        console.log("Selected:", this.dataset.type);
        // Save selected account type
        localStorage.setItem("accountType", selectedType);

        // Go to Create Account page
        window.location.href = "../Create a new account/index.html";
        

    });

});
