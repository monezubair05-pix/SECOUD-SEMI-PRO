var uploadBtn = document.getElementById("uploadBtn");
var cvFile = document.getElementById("cvFile");
var fileNameEl = document.getElementById("fileName");
var fileInfo = document.getElementById("fileInfo");
var shareBtn = document.getElementById("shareBtn");
var nextBtn = document.getElementById("nextBtn");
var userNameEl = document.getElementById("userName");

// ---------- عرض اسم المستخدم ----------
var savedName = localStorage.getItem("userName");

if (savedName) {
  userNameEl.textContent = savedName;
}

// ---------- لو رفع ملف قبل كده ----------
var savedFile = localStorage.getItem("cvFileName");

if (savedFile) {
  fileNameEl.textContent = savedFile;
  fileInfo.textContent = "تم الرفع سابقاً";
}

// ---------- رفع السيرة الذاتية PDF ----------
uploadBtn.addEventListener("click", function () {
  cvFile.click();   // يفتح نافذة اختيار الملف
});

cvFile.addEventListener("change", function () {
  var file = cvFile.files[0];

  if (!file) {
    return;
  }

  // لازم يكون PDF
  if (file.type !== "application/pdf") {
    alert("من فضلك اختر ملف PDF فقط");
    cvFile.value = "";
    return;
  }

  // الحد الأقصى 5 ميجا
  var sizeInMB = file.size / (1024 * 1024);

  if (sizeInMB > 5) {
    alert("حجم الملف كبير، الحد الأقصى 5 ميجا");
    cvFile.value = "";
    return;
  }

  // عرض اسم الملف وحجمه
  fileNameEl.textContent = file.name;
  fileInfo.textContent = "تم الرفع الآن • " + sizeInMB.toFixed(2) + " ميجا";

  // حفظ اسم الملف
  localStorage.setItem("cvFileName", file.name);
});

// ---------- مشاركة الرابط ----------
shareBtn.addEventListener("click", function () {
  navigator.clipboard.writeText(window.location.href);
  alert("تم نسخ الرابط");
});

// ---------- ابدأ تقييم Next.js ----------
nextBtn.addEventListener("click", function () {
  alert("هيبدأ تقييم Next.js");
});