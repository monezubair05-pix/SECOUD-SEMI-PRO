var searchInput = document.getElementById("search");
var jobs = document.querySelectorAll(".job");
var roleBoxes = document.querySelectorAll(".role");
var locationBoxes = document.querySelectorAll(".location");
var count = document.getElementById("count");
var empty = document.getElementById("empty");
var saveButtons = document.querySelectorAll(".save-btn");

// ---------- حفظ الوظيفة ----------
for (var i = 0; i < saveButtons.length; i++) {
  saveButtons[i].addEventListener("click", function () {
    var icon = this.querySelector("i");
    this.classList.toggle("saved");
    icon.classList.toggle("fa-regular");
    icon.classList.toggle("fa-solid");
  });
}

// ---------- الفلترة ----------
function getChecked(boxes) {
  var values = [];
  for (var i = 0; i < boxes.length; i++) {
    if (boxes[i].checked) {
      values.push(boxes[i].value);
    }
  }
  return values;
}

function filterJobs() {
  var text = searchInput.value.toLowerCase();
  var selectedRoles = getChecked(roleBoxes);
  var selectedLocations = getChecked(locationBoxes);
  var visible = 0;

  for (var i = 0; i < jobs.length; i++) {
    var job = jobs[i];
    var title = job.getAttribute("data-title");
    var location = job.getAttribute("data-location");
    var jobText = job.textContent.toLowerCase();

    var matchSearch = jobText.includes(text);
    var matchRole = selectedRoles.length === 0 || selectedRoles.includes(title);
    var matchLocation = selectedLocations.length === 0 || selectedLocations.includes(location);

    if (matchSearch && matchRole && matchLocation) {
      job.style.display = "block";
      visible++;
    } else {
      job.style.display = "none";
    }
  }

  count.textContent = visible + " نتائج";

  if (visible === 0) {
    empty.style.display = "block";
  } else {
    empty.style.display = "none";
  }
}

searchInput.addEventListener("input", filterJobs);

for (var j = 0; j < roleBoxes.length; j++) {
  roleBoxes[j].addEventListener("change", filterJobs);
}

for (var k = 0; k < locationBoxes.length; k++) {
  locationBoxes[k].addEventListener("change", filterJobs);
}
