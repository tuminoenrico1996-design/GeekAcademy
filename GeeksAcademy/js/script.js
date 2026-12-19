document.querySelectorAll(".bookmark").forEach(function(button) {
  button.addEventListener("click", function() {
    const saved = button.getAttribute("aria-pressed") === "true";
    button.setAttribute("aria-pressed", String(!saved));
    button.title = saved ? "Save course" : "Remove saved course";
  });
});
function showMessage(message) {const toastElement = document.getElementById("infoToast");document.getElementById("toastMessage").textContent = message;if (window.bootstrap) {bootstrap.Toast.getOrCreateInstance(toastElement, {delay: 2800}).show();}}
document.getElementById("notificationButton").addEventListener("click", function() {showMessage("You're all caught up!");});
document.getElementById("signOutButton").addEventListener("click", function() {showMessage("This is a demo profile.");});
document.querySelectorAll(".slide-prev, .slide-next").forEach(function(button) {button.addEventListener("click", function() {const section = document.getElementById(button.dataset.target);const columns = [...section.querySelectorAll(".course-column")];const ordered = button.classList.contains("slide-next") ? [columns[0], ...columns.slice(1)] : [columns.at(-1), ...columns.slice(0, -1)];if (button.classList.contains("slide-next")) {section.querySelector(".course-grid").appendChild(ordered[0]);} else {section.querySelector(".course-grid").prepend(ordered[0]);}});});
