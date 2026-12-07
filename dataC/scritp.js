
const savedData = localStorage.getItem("companyData");

if (savedData) {

    const companyData = JSON.parse(savedData);

    document.getElementById("displayCompanyName").textContent =
        companyData.companyName || "-";

    document.getElementById("displayRegister").textContent =
        companyData.commercialRegister || "-";

    document.getElementById("displayEmail").textContent =
        companyData.email || "-";

} else {
    document.getElementById("displayCompanyName").textContent = "-";
    document.getElementById("displayRegister").textContent = "-";
    document.getElementById("displayEmail").textContent = "-";
}
document.querySelector(".edit-btn").addEventListener("click", function () {
    window.location.href = "../seriesC1/index.html";
});