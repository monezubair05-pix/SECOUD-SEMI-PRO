
const toast = document.getElementById("toast");

const editBtn = document.getElementById("editBtn");
const previewBtn = document.getElementById("previewBtn");

const editModal = document.getElementById("editModal");
const closeModal = document.getElementById("closeModal");
const cancelEdit = document.getElementById("cancelEdit");

const profileForm = document.getElementById("profileForm");


// Show Notification
function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(function () {

        toast.classList.remove("show");

    }, 2500);

}


// Load Saved Company Data
const savedCompanyName = localStorage.getItem("companyName");

if (savedCompanyName) {

    document.getElementById("navCompanyName").textContent = savedCompanyName;

    document.getElementById("companyTitle").textContent = savedCompanyName;

}

const savedDescription = localStorage.getItem("companyDescription");

if (savedDescription) {

    document.getElementById("companyDescription").textContent = savedDescription;

}

const savedEmail = localStorage.getItem("companyEmail");

if (savedEmail) {

    document.getElementById("companyEmail").textContent = savedEmail;

}


// Open Edit Modal
editBtn.addEventListener("click", function () {

    document.getElementById("editName").value =
        document.getElementById("companyTitle").textContent;

    document.getElementById("editDescription").value =
        document.getElementById("companyDescription").textContent;

    document.getElementById("editEmail").value =
        document.getElementById("companyEmail").textContent;

    editModal.classList.add("show");

});


// Close Modal
function hideModal() {

    editModal.classList.remove("show");

}

closeModal.addEventListener("click", hideModal);

cancelEdit.addEventListener("click", hideModal);


// Save Profile Changes
profileForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const companyName = document.getElementById("editName").value.trim();

    const description = document.getElementById("editDescription").value.trim();

    const email = document.getElementById("editEmail").value.trim();

    if (!companyName || !description || !email) {

        showToast("من فضلك املئي جميع البيانات.");

        return;

    }

    document.getElementById("companyTitle").textContent = companyName;

    document.getElementById("navCompanyName").textContent = companyName;

    document.getElementById("companyDescription").textContent = description;

    document.getElementById("companyEmail").textContent = email;

    localStorage.setItem("companyName", companyName);

    localStorage.setItem("companyDescription", description);

    localStorage.setItem("companyEmail", email);

    hideModal();

    showToast("تم تحديث بيانات الشركة بنجاح.");

});


// Preview Public Profile
previewBtn.addEventListener("click", function () {

    showToast("معاينة الملف العام ستكون متاحة قريبًا.");

});


// Close Modal When Clicking Outside
editModal.addEventListener("click", function (event) {

    if (event.target === editModal) {

        hideModal();

    }

});
