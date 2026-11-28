
const emailForm = document.getElementById("emailForm");

const otpForm = document.getElementById("otpForm");

const passwordForm = document.getElementById("passwordForm");

const emailInput = document.getElementById("email");

const otpInputs = document.querySelectorAll(".otp-input");

const resendBtn = document.getElementById("resendBtn");

const timerElement = document.getElementById("timer");

const sentEmail = document.getElementById("sentEmail");

const newPassword = document.getElementById("newPassword");

const confirmPassword = document.getElementById("confirmPassword");

let verificationCode = "1234";

let verified = false;

let countdown;


// Display message
function showMessage(element, message, type) {

    element.textContent = message;

    element.className = "message " + type;

}


// Start resend timer
function startTimer() {

    let seconds = 30;

    resendBtn.disabled = true;

    timerElement.textContent = seconds;

    clearInterval(countdown);

    countdown = setInterval(function () {

        seconds--;

        timerElement.textContent = seconds;

        if (seconds <= 0) {

            clearInterval(countdown);

            resendBtn.disabled = false;

            timerElement.textContent = "0";

        }

    }, 1000);

}


// Step 1: Send verification code
emailForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = emailInput.value.trim();

    if (!email) {

        emailInput.focus();

        return;

    }

    if (!emailInput.checkValidity()) {

        emailInput.reportValidity();

        return;

    }

    sentEmail.textContent = email;

    showMessage(
        document.getElementById("emailMessage"),
        "تم تجهيز رمز التحقق. في النسخة التجريبية استخدمي 1234.",
        "success"
    );

    // Demo only: the code is not actually sent by email.
    console.log("Demo verification code:", verificationCode);

    startTimer();

});


// OTP input: move to next box
otpInputs.forEach(function (input, index) {

    input.addEventListener("input", function () {

        this.value = this.value.replace(/\D/g, "");

        if (this.value !== "" && index < otpInputs.length - 1) {

            otpInputs[index + 1].focus();

        }

    });


    // Backspace: return to previous box
    input.addEventListener("keydown", function (event) {

        if (event.key === "Backspace" && this.value === "" && index > 0) {

            otpInputs[index - 1].focus();

        }

    });

});


// Step 2: Verify OTP
otpForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const enteredCode = Array.from(otpInputs)
        .map(function (input) {
            return input.value;
        })
        .join("");

    if (!emailInput.value.trim()) {

        showMessage(
            document.getElementById("otpMessage"),
            "أدخل بريدك الإلكتروني أولاً.",
            "error"
        );

        emailInput.focus();

        return;

    }

    if (enteredCode.length !== 4) {

        showMessage(
            document.getElementById("otpMessage"),
            "من فضلك أدخل رمز التحقق المكون من 4 أرقام.",
            "error"
        );

        return;

    }

    if (enteredCode !== verificationCode) {

        showMessage(
            document.getElementById("otpMessage"),
            "رمز التحقق غير صحيح. حاول مرة أخرى.",
            "error"
        );

        return;

    }

    verified = true;

    showMessage(
        document.getElementById("otpMessage"),
        "تم تأكيد هويتك بنجاح.",
        "success"
    );

});


// Resend code
resendBtn.addEventListener("click", function () {

    verificationCode = "1234";

    otpInputs.forEach(function (input) {

        input.value = "";

    });

    showMessage(
        document.getElementById("otpMessage"),
        "تم تجهيز رمز جديد. في النسخة التجريبية استخدمي 1234.",
        "success"
    );

    console.log("Demo verification code:", verificationCode);

    startTimer();

});


// Step 3: Save new password
passwordForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const password = newPassword.value.trim();

    const confirm = confirmPassword.value.trim();

    const passwordMessage = document.getElementById("passwordMessage");


    if (!verified) {

        showMessage(
            passwordMessage,
            "يجب تأكيد رمز التحقق أولاً.",
            "error"
        );

        return;

    }


    if (password.length < 8) {

        showMessage(
            passwordMessage,
            "كلمة المرور يجب أن تكون 8 أحرف على الأقل.",
            "error"
        );

        newPassword.focus();

        return;

    }


    if (password !== confirm) {

        showMessage(
            passwordMessage,
            "كلمتا المرور غير متطابقتين.",
            "error"
        );

        confirmPassword.focus();

        return;

    }


    showMessage(
        passwordMessage,
        "تم التحقق من البيانات بنجاح! اربطي الصفحة بالـ Backend لحفظ كلمة المرور.",
        "success"
    );

});
