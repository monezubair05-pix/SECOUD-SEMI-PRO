var requests = document.querySelectorAll(".request");
var total = document.getElementById("total");
var buttons = document.querySelectorAll(".main-btn");

// عدد الطلبات
total.textContent = requests.length;

// الضغط على زرار عرض الرد والمقابلة
for (var i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    alert("هنا هتفتح تفاصيل الرد والمقابلة");
  });
}
