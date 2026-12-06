function showTip() {
  const tip = document.getElementById("websiteTip");

  if (tip.classList.contains("show")) {
    tip.classList.remove("show");
  } else {
    tip.classList.add("show");
  }
}


/* LIGHT / DARK MODE SWITCH */

function toggleTheme() {
  document.body.classList.toggle("dark-mode");

  const switchButton = document.getElementById("themeSwitch");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    switchButton.checked = true;
  } else {
    localStorage.setItem("theme", "light");
    switchButton.checked = false;
  }
}


/* REMEMBER THE USER'S THEME */

window.addEventListener("DOMContentLoaded", function() {

  const savedTheme = localStorage.getItem("theme");
  const switchButton = document.getElementById("themeSwitch");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    switchButton.checked = true;
  }

});


/* BACK TO TOP */

function goToTop() {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


/* NAVBAR SHADOW */

window.addEventListener("scroll", function() {

  const navbar = document.getElementById("navbar");

  if (window.scrollY > 50) {

    navbar.style.boxShadow =
      "0 5px 20px rgba(18, 59, 82, 0.10)";

  } else {

    navbar.style.boxShadow = "none";

  }

});