// Get the button:
let mybutton = document.getElementById("topbutton");

// When the user scrolls down 20px from the top of the document, show the button
window.onscroll = function() {scrollFunction()};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}

// When the user clicks on the button, scroll to the top of the document
function topFunction() {
  document.body.scrollTop = 0; // For Safari
  document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
}

// When the user clicks on the button, switch between the normal and Christmas themes
function switchFunction() {
  var element = document.documentElement;
  var natal = element.dataset.theme !== "christmas";
  element.dataset.theme = natal ? "christmas" : "normal";
  localStorage.setItem("tema", element.dataset.theme);
  updateIcon();
}

// Show the icon of the theme the user can switch to
function updateIcon() {
  var natal = document.documentElement.dataset.theme === "christmas";
  var button = document.getElementById("temabtn");
  button.firstElementChild.textContent = natal ? "pets" : "featured_seasonal_and_gifts";
  button.ariaLabel = natal ? "Ativar tema normal" : "Ativar tema de Natal";
}

// When the page loads, restore the saved theme
document.documentElement.dataset.theme = localStorage.getItem("tema") || "normal";
updateIcon();