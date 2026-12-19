// JavaScript enhancements for Jenary's personal website.

// Feature 1: Switch between the light and dark colour themes.
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
  const savedTheme = localStorage.getItem("jenary-theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "Light mode";
    themeToggle.setAttribute("aria-pressed", "true");
  }

  themeToggle.addEventListener("click", function () {
    const darkModeIsOn = document.body.classList.toggle("dark-mode");

    themeToggle.textContent = darkModeIsOn ? "Light mode" : "Dark mode";
    themeToggle.setAttribute("aria-pressed", String(darkModeIsOn));
    localStorage.setItem("jenary-theme", darkModeIsOn ? "dark" : "light");
  });
}

// Feature 2: Display a greeting based on the visitor's local time.
const timeGreeting = document.getElementById("timeGreeting");

function updateGreeting() {
  if (!timeGreeting) return;

  const currentHour = new Date().getHours();
  let greeting = "Good evening";

  if (currentHour < 12) {
    greeting = "Good morning";
  } else if (currentHour < 18) {
    greeting = "Good afternoon";
  }

  timeGreeting.textContent = greeting + " and welcome!";
}

updateGreeting();

// Feature 3: Show a live digital clock using the visitor's local time.
const liveClock = document.getElementById("liveClock");

function updateClock() {
  if (!liveClock) return;

  const now = new Date();
  liveClock.textContent = "Your local time: " + now.toLocaleTimeString();
}

if (liveClock) {
  updateClock();
  setInterval(updateClock, 1000);
}

// Feature 4: Filter the hobby cards as the visitor types in the search box.
const hobbySearch = document.getElementById("hobbySearch");

if (hobbySearch) {
  const hobbyCards = Array.from(document.querySelectorAll(".hobby-card"));
  const hobbyCount = document.getElementById("hobbyCount");
  const noHobbies = document.getElementById("noHobbies");

  hobbySearch.addEventListener("input", function () {
    const searchTerm = hobbySearch.value.trim().toLowerCase();
    let visibleCount = 0;

    hobbyCards.forEach(function (card) {
      const cardText = card.textContent.toLowerCase();
      const matches = cardText.includes(searchTerm);

      card.hidden = !matches;
      if (matches) visibleCount++;
    });

    hobbyCount.textContent = "Showing " + visibleCount + " of " + hobbyCards.length + " interests.";
    noHobbies.hidden = visibleCount !== 0;
  });
}

// Feature 5: Expand or collapse an extra paragraph on the About page.
const moreAboutButton = document.getElementById("moreAboutButton");
const moreAboutPanel = document.getElementById("moreAboutPanel");

if (moreAboutButton && moreAboutPanel) {
  moreAboutButton.addEventListener("click", function () {
    const isExpanded = moreAboutButton.getAttribute("aria-expanded") === "true";

    moreAboutPanel.hidden = isExpanded;
    moreAboutButton.setAttribute("aria-expanded", String(!isExpanded));
    moreAboutButton.textContent = isExpanded ? "Show more" : "Show less";
  });
}
