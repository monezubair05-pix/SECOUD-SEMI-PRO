var userNameEl = document.getElementById("userName");
var editBtn = document.getElementById("editName");
var completeBtn = document.getElementById("completeBtn");
var logoutBtn = document.getElementById("logoutBtn");

var matchToggle = document.getElementById("matchToggle");
var matchText = document.getElementById("matchText");
var interviewToggle = document.getElementById("interviewToggle");
var interviewText = document.getElementById("interviewText");
var langSelect = document.getElementById("langSelect");

// صفحة تسجيل الدخول (غيّر المسار لو مختلف عندك)
var loginPage = "../singin/index.html";

// ---------- عرض اسم المستخدم ----------
var savedName = localStorage.getItem("userName");

if (savedName) {
  userNameEl.textContent = savedName;
}

// ---------- تعديل الاسم ----------
editBtn.addEventListener("click", function () {
  var newName = prompt("اكتب اسمك الجديد", userNameEl.textContent);

  if (newName && newName.trim() !== "") {
    userNameEl.textContent = newName.trim();
    localStorage.setItem("userName", newName.trim());
  }
});

// ---------- الإشعارات (Toggle) ----------
function setupToggle(checkbox, textEl, key) {
  // استرجاع الحالة المحفوظة
  if (localStorage.getItem(key) === "off") {
    checkbox.checked = false;
  }

  function updateText() {
    textEl.textContent = checkbox.checked ? "مفعّلة" : "معطّلة";
  }

  updateText();

  checkbox.addEventListener("change", function () {
    updateText();
    localStorage.setItem(key, checkbox.checked ? "on" : "off");
  });
}

setupToggle(matchToggle, matchText, "matchAlerts");
setupToggle(interviewToggle, interviewText, "interviewAlerts");

// ---------- اللغة ----------
var savedLang = localStorage.getItem("appLang");

if (savedLang) {
  langSelect.value = savedLang;
}

langSelect.addEventListener("change", function () {
  localStorage.setItem("appLang", langSelect.value);
});

// ---------- استكمال البيانات ----------
completeBtn.addEventListener("click", function () {
  window.location.href = "cv.html";
});

// ---------- تسجيل الخروج ----------
logoutBtn.addEventListener("click", function () {
  var sure = confirm("هل تريد تسجيل الخروج؟");

  if (sure) {
    localStorage.removeItem("userName");
    localStorage.removeItem("companyName");
    localStorage.removeItem("accountType");
    window.location.href = loginPage;
  }
});
