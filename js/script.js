console.log("script.js is connected!");

const bioHeading = document.querySelector("#bio-heading");

console.log(bioHeading);


const factBtn = document.querySelector("#fact-btn");
const funFact = document.querySelector("#fun-fact");

if (factBtn && funFact) {

  factBtn.addEventListener("click", function () {
    funFact.style.display = "block";
  });

}


const skillPills = document.querySelectorAll(".skill-pill");

skillPills.forEach(function (pill) {

  pill.addEventListener("click", function () {

    const detail = pill.querySelector(".skill-detail");

    if (detail) {
      detail.style.display = "inline";
    }

  });

});


const darkModeToggle = document.querySelector("#dark-mode-toggle");

if (darkModeToggle) {

  // Check if dark mode was saved
  const savedDarkMode = localStorage.getItem("darkMode");

  if (savedDarkMode === "enabled") {

    document.body.classList.add("dark-mode");
    darkModeToggle.checked = true;

  }


 
  darkModeToggle.addEventListener("change", function () {

    if (darkModeToggle.checked) {

      document.body.classList.add("dark-mode");

      localStorage.setItem("darkMode", "enabled");

    } else {

      document.body.classList.remove("dark-mode");

      localStorage.setItem("darkMode", "disabled");

    }

  });

}
