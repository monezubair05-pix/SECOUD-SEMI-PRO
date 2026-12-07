var studentForm = document.getElementById("studentForm");
var companyForm = document.getElementById("companyForm");
var tabs = document.querySelectorAll(".tab");
var socialBox = document.getElementById("socialBox");
var registerText = document.getElementById("registerText");
var registerLink = document.getElementById("registerLink");

var emailInput = document.getElementById("email");
var passwordInput = document.getElementById("password");
var rememberBox = document.getElementById("remember");
var studentMessage = document.getElementById("studentMessage");

var companyRegister = document.getElementById("companyRegister");
var companyEmail = document.getElementById("companyEmail");
var companyPassword = document.getElementById("companyPassword");
var companyRemember = document.getElementById("companyRemember");
var companyMessage = document.getElementById("companyMessage");

var panelTitle = document.getElementById("panelTitle");
var panelText = document.getElementById("panelText");
var feature1 = document.getElementById("feature1");
var feature2 = document.getElementById("feature2");
var feature3 = document.getElementById("feature3");

var accountType = "student";

// ---------- نصوص الجزء الأيسر ----------
var panelContent = {
  student: {
    title: "طالب أو خريج باحث عن عمل",
    text: "استكشف آلاف الوظائف والتدريب، واكتشف قوة مهاراتك مع نظام المطابقة الذكية بالذكاء الاصطناعي.",
    f1: "سيرة ذاتية ذكية",
    f2: "تدريب ومقابلات AI",
    f3: "مسارات مهنية مخصصة"
  },
  company: {
    title: "شركة أو جهة عمل",
    text: "انشر فرصك الوظيفية، وتواصل مع أفضل المواهب المصرية بمساعدة الذكاء الاصطناعي.",
    f1: "نشر الوظائف بسهولة",
    f2: "ترشيح ذكي للمتقدمين",
    f3: "إدارة المقابلات"
  }
};

// ---------- تغيير نوع الحساب ----------
function changeType(type) {
  accountType = type;

  // لون التبويب
  for (var i = 0; i < tabs.length; i++) {
    if (tabs[i].getAttribute("data-type") === type) {
      tabs[i].classList.add("active");
    } else {
      tabs[i].classList.remove("active");
    }
  }

  // إظهار الفورم المناسب
  studentForm.hidden = (type === "company");
  companyForm.hidden = (type !== "company");
  socialBox.hidden = (type === "company");

  // الجملة اللي تحت
  if (type === "company") {
    registerText.textContent = "ليس لشركتك حساب؟";
    registerLink.textContent = "إنشاء حساب شركة جديد";
  } else {
    registerText.textContent = "ليس لديك حساب؟";
    registerLink.textContent = "إنشاء حساب جديد";
  }

  // الجزء الأيسر
  var content = panelContent[type];
  panelTitle.textContent = content.title;
  panelText.textContent = content.text;
  feature1.textContent = content.f1;
  feature2.textContent = content.f2;
  feature3.textContent = content.f3;

  studentMessage.textContent = "";
  companyMessage.textContent = "";
}

for (var i = 0; i < tabs.length; i++) {
  tabs[i].addEventListener("click", function () {
    changeType(this.getAttribute("data-type"));
  });
}

// ---------- رسالة خطأ ----------
function showError(element, message) {
  element.textContent = message;
  element.className = "form-message error";
}

// ---------- الانتقال بعد الدخول ----------
function goToHome() {
  if (accountType === "company") {
    window.location.href = "../seriesC1/index.html";
  } else {
    window.location.href = "../seriesS1/index.html";
  }
}

// ---------- دخول الطالب ----------
studentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  var email = emailInput.value.trim();
  var password = passwordInput.value;

  if (email === "" || password === "") {
    showError(studentMessage, "من فضلك اكتب البريد الإلكتروني وكلمة المرور.");
    return;
  }

  var savedEmail = localStorage.getItem("userEmail");
  var savedPassword = localStorage.getItem("userPassword");
  var savedType = localStorage.getItem("accountType");

  if (savedEmail === null) {
    showError(studentMessage, "لا يوجد حساب بهذا البريد، أنشئ حساباً جديداً أولاً.");
    return;
  }

  if (email !== savedEmail || password !== savedPassword) {
    showError(studentMessage, "البريد الإلكتروني أو كلمة المرور غير صحيحة.");
    return;
  }

  if (savedType !== "student") {
    showError(studentMessage, "هذا الحساب مسجّل كشركة، اختر تبويب (شركة / جهة عمل).");
    return;
  }

  if (rememberBox.checked) {
    localStorage.setItem("rememberedEmail", email);
  } else {
    localStorage.removeItem("rememberedEmail");
  }

  goToHome();
});

// ---------- دخول الشركة ----------
companyForm.addEventListener("submit", function (event) {
  event.preventDefault();

  var register = companyRegister.value.trim();
  var email = companyEmail.value.trim();
  var password = companyPassword.value;

  if (register === "" || email === "" || password === "") {
    showError(companyMessage, "من فضلك املأ كل الحقول.");
    return;
  }

  var savedRegister = localStorage.getItem("commercialRegister");
  var savedEmail = localStorage.getItem("userEmail");
  var savedPassword = localStorage.getItem("userPassword");
  var savedType = localStorage.getItem("accountType");

  if (savedEmail === null) {
    showError(companyMessage, "لا يوجد حساب لهذه الشركة، أنشئ حساب شركة جديد أولاً.");
    return;
  }

  if (register !== savedRegister || email !== savedEmail || password !== savedPassword) {
    showError(companyMessage, "رقم السجل أو البريد أو كلمة المرور غير صحيحة.");
    return;
  }

  if (savedType !== "company") {
    showError(companyMessage, "هذا الحساب مسجّل كطالب، اختر تبويب (طالب / خريج).");
    return;
  }

  if (companyRemember.checked) {
    localStorage.setItem("rememberedCompanyEmail", email);
  } else {
    localStorage.removeItem("rememberedCompanyEmail");
  }

  goToHome();
});

// ---------- تجهيز الصفحة عند الفتح ----------
var rememberedEmail = localStorage.getItem("rememberedEmail");
if (rememberedEmail) {
  emailInput.value = rememberedEmail;
}

var rememberedCompanyEmail = localStorage.getItem("rememberedCompanyEmail");
if (rememberedCompanyEmail) {
  companyEmail.value = rememberedCompanyEmail;
}

if (localStorage.getItem("accountType") === "company") {
  changeType("company");
}