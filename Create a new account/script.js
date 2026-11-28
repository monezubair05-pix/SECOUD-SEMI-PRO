
const registerForm = document.getElementById("registerForm");
const formFields = document.getElementById("formFields");
const accountTabs = document.querySelectorAll(".account-tab");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const submitText = document.getElementById("submitText");
const formMessage = document.getElementById("formMessage");

let accountType = "company";

// Fields for Company and Student
const fields = {

    company: `
        <div class="field">
            <label for="companyName">اسم الشركة</label>
            <input id="companyName" name="companyName" type="text"
                   placeholder="DigiTech" autocomplete="organization" required>
        </div>

        <div class="field">
            <label for="companyEmail">البريد الإلكتروني للعمل</label>
            <input id="companyEmail" name="email" type="email"
                   placeholder="hr@digitech.com.eg" autocomplete="email" required>
        </div>

        <div class="field">
            <label for="commercialRegister">رقم السجل التجاري</label>
            <input id="commercialRegister" name="commercialRegister" type="text"
                   placeholder="مثال: ١٢٣٤٥٦" inputmode="numeric" required>
        </div>

        <div class="field">
            <label for="sector">القطاع</label>
            <select id="sector" name="sector" required>
                <option value="">اختر القطاع</option>
                <option>التكنولوجيا المالية</option>
                <option>تكنولوجيا المعلومات</option>
                <option>التعليم</option>
                <option>الصحة</option>
                <option>التجارة والتجزئة</option>
                <option>الصناعة</option>
                <option>أخرى</option>
            </select>
        </div>

        <div class="field full-width">
            <label for="headquarters">المقر الرئيسي</label>
            <select id="headquarters" name="headquarters" required>
                <option value="">اختر المحافظة</option>
                <option>القاهرة</option>
                <option>الجيزة</option>
                <option>الإسكندرية</option>
                <option>السويس</option>
                <option>الإسماعيلية</option>
                <option>بورسعيد</option>
                <option>محافظة أخرى</option>
            </select>
        </div>
    `,

    student: `
        <div class="field">
            <label for="fullName">الاسم بالكامل</label>
            <input id="fullName" name="fullName" type="text"
                   placeholder="اكتب اسمك بالكامل" autocomplete="name" required>
        </div>

        <div class="field">
            <label for="studentEmail">البريد الإلكتروني</label>
            <input id="studentEmail" name="email" type="email"
                   placeholder="name@example.com" autocomplete="email" required>
        </div>

        <div class="field">
            <label for="university">الجامعة</label>
            <input id="university" name="university" type="text"
                   placeholder="اسم الجامعة أو المعهد" required>
        </div>

        <div class="field">
            <label for="studyStatus">الحالة الدراسية</label>
            <select id="studyStatus" name="studyStatus" required>
                <option value="">اختر الحالة</option>
                <option>طالب</option>
                <option>خريج</option>
            </select>
        </div>

        <div class="field full-width">
            <label for="specialization">التخصص</label>
            <input id="specialization" name="specialization" type="text"
                   placeholder="مثال: نظم المعلومات" required>
        </div>
    `

};


// Change fields depending on account type
function renderFields(type) {

    accountType = type;

    formFields.innerHTML = fields[type];

    accountTabs.forEach((tab) => {

        const isActive = tab.dataset.type === type;

        tab.classList.toggle("active", isActive);

        tab.setAttribute("aria-selected", String(isActive));

    });

    submitText.textContent = type === "company"
        ? "إنشاء حساب شركة"
        : "إنشاء حساب طالب أو خريج";

    formMessage.textContent = "";
    formMessage.className = "form-message";

    registerForm.reset();

    passwordInput.type = "password";

    togglePassword.setAttribute("aria-label", "إظهار كلمة المرور");

}


// Account Type Buttons
accountTabs.forEach((tab) => {

    tab.addEventListener("click", () => {

        renderFields(tab.dataset.type);

    });

});


// Show / Hide Password
togglePassword.addEventListener("click", () => {

    const isHidden = passwordInput.type === "password";

    passwordInput.type = isHidden ? "text" : "password";

    togglePassword.setAttribute(
        "aria-label",
        isHidden ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
    );

});


// Register Form
registerForm.addEventListener("submit", (event) => {

    event.preventDefault();

    formMessage.textContent = "";
    formMessage.className = "form-message";

    // Check required fields
    if (!registerForm.checkValidity()) {

        registerForm.reportValidity();

        return;

    }

    // Check password length
    if (passwordInput.value.trim().length < 8) {

        formMessage.textContent =
            "كلمة المرور يجب أن تكون 8 أحرف على الأقل.";

        formMessage.classList.add("error");

        passwordInput.focus();

        return;

    }

    // Check terms
    const termsAccepted = document.getElementById("terms").checked;

    if (!termsAccepted) {

        formMessage.textContent =
            "يجب الموافقة على الشروط والأحكام أولاً.";

        formMessage.classList.add("error");

        return;

    }

    // Save account type
    localStorage.setItem("accountType", accountType);

    // Save company or student name
    if (accountType === "company") {

        const companyName = document.getElementById("companyName").value.trim();

        localStorage.setItem("companyName", companyName);

    } else {

        const studentName = document.getElementById("fullName").value.trim();

        localStorage.setItem("userName", studentName);

    }

    // Save form data for demo
    const formData = Object.fromEntries(
        new FormData(registerForm).entries()
    );

    console.log("Account type:", accountType);
    console.log("Form data:", formData);

    // Navigate after successful validation
    if (accountType === "company") {

        window.location.href = "../seriesC1/index.html";

    } else {

        window.location.href = "../seriesS1/index.html";

    }

});


// Start with the selected account type
const savedAccountType = localStorage.getItem("accountType");

renderFields(savedAccountType === "company" ? "company" : "student");

