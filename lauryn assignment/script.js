// ==========================
// PAGE LOAD
// ==========================
console.log("Website loaded successfully");

// ==========================
// 1. BUTTON INTERACTION
// ==========================
const changeTextBtn = document.querySelector("#change-text-btn");
const mainHeading = document.querySelector("#main-heading");

if (changeTextBtn) {
  changeTextBtn.addEventListener("click", () => {
    mainHeading.textContent = "Welcome to Lauryn's Amazing Restaurant 🍽️";
    document.body.style.backgroundColor = "#f0f8ff";

    console.log("Text and background changed");
  });
}

// ==========================
// 2. DYNAMIC TEXT UPDATE
// ==========================
let userName = "Guest";

if (mainHeading) {
  mainHeading.textContent = `Welcome, ${userName}`;
  console.log("Heading updated with username");
}

// ==========================
// 3. DARK/LIGHT MODE
// ==========================
const themeToggle = document.querySelector("#theme-toggle");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    console.log("Theme toggled");

    // BONUS: Save preference
    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }
  });
}

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
}

// ==========================
// 4. DROPDOWN MENU
// ==========================
const menuLinks = document.querySelectorAll("a");

menuLinks.forEach(link => {
  link.addEventListener("mouseover", () => {
    link.style.color = "red";
  });

  link.addEventListener("mouseout", () => {
    link.style.color = "";
  });
});

console.log("Navigation menu interactive");

// ==========================
// 5. FORM HANDLING
// ==========================
const form = document.querySelector("#contact-form");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // stop page refresh

    const name = document.querySelector("#name").value;
    const email = document.querySelector("#email").value;
    const message = document.querySelector("#message").value;
    const formMessage = document.querySelector("#form-message");

    // VALIDATION
    if (name === "" || email === "" || message === "") {
      formMessage.textContent = "Please fill in all fields!";
      formMessage.style.color = "red";

      console.log("Form submission failed - empty fields");
    } else {
      formMessage.textContent = "Message sent successfully!";
      formMessage.style.color = "green";

      console.log("Form submitted successfully");
      console.log("Name:", name);
      console.log("Email:", email);
      console.log("Message:", message);

      form.reset();
    }
  });
}