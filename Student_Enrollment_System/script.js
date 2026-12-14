const form = document.getElementById("enrollmentForm");

// Component 1: Student Information
const studentFields = ["studentId", "fullName", "course", "yearLevel"];
// Component 2: Enrollment Information
const enrollmentFields = ["subjectName", "enrollmentStatus"];

// Read the values of a component's fields into an object
function collect(fields) {
  const data = {};
  fields.forEach(function (id) {
    data[id] = document.getElementById(id).value.trim();
  });
  return data;
}

// Check that every required field has a value
function validate(fields) {
  let isValid = true;
  fields.forEach(function (id) {
    const input = document.getElementById(id);
    const empty = input.value.trim() === "";
    input.classList.toggle("invalid", empty);
    document.getElementById(id + "Error").textContent = empty ? "This field is required." : "";
    if (empty) isValid = false;
  });
  return isValid;
}

// Integration: display both components together as one record
function displayRecord(record) {
  Object.keys(record).forEach(function (key) {
    const id = "show" + key.charAt(0).toUpperCase() + key.slice(1);
    document.getElementById(id).textContent = record[key];
  });

  const status = document.getElementById("showEnrollmentStatus");
  status.className = "badge " + record.enrollmentStatus.toLowerCase();

  document.getElementById("emptyMessage").hidden = true;
  document.getElementById("studentRecord").hidden = false;
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  if (!validate(studentFields.concat(enrollmentFields))) return;

  const student = collect(studentFields);
  const enrollment = collect(enrollmentFields);

  // Combine the two components into a single record
  const record = Object.assign({}, student, enrollment);
  displayRecord(record);
});

form.addEventListener("reset", function () {
  studentFields.concat(enrollmentFields).forEach(function (id) {
    document.getElementById(id).classList.remove("invalid");
    document.getElementById(id + "Error").textContent = "";
  });
  document.getElementById("studentRecord").hidden = true;
  document.getElementById("emptyMessage").hidden = false;
});
