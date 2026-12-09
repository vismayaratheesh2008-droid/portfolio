// Vismaya's portfolio interactions — plain JavaScript, no libraries.

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Highlight the navigation item for the section currently on screen.
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach((section) => sectionObserver.observe(section));

// Reveal cards and headings as they enter the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

// Simple typing animation for the hero line.
const typingText = document.getElementById("typingText");
const learningTopics = ["Python", "HTML & CSS", "JavaScript", "problem solving"];
let topicIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeLearningTopic() {
  const currentTopic = learningTopics[topicIndex];
  typingText.textContent = currentTopic.substring(0, characterIndex);
  if (!deleting && characterIndex < currentTopic.length) {
    characterIndex++;
    setTimeout(typeLearningTopic, 100);
  } else if (!deleting) {
    deleting = true;
    setTimeout(typeLearningTopic, 1100);
  } else if (characterIndex > 0) {
    characterIndex--;
    setTimeout(typeLearningTopic, 45);
  } else {
    deleting = false;
    topicIndex = (topicIndex + 1) % learningTopics.length;
    setTimeout(typeLearningTopic, 250);
  }
}
typeLearningTopic();

// Dark / light theme. The chosen theme stays for this browser session.
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const lightMode = document.body.classList.contains("light-theme");
  themeToggle.textContent = lightMode ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", lightMode ? "Switch to dark mode" : "Switch to light mode");
});

// Back-to-top button
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Certificate preview dialog: these are previews of placeholder information only.
const previewDialog = document.getElementById("previewDialog");
const dialogTitle = document.getElementById("dialogTitle");
const dialogInfo = document.getElementById("dialogInfo");
document.querySelectorAll(".certificate-preview").forEach((button) => {
  button.addEventListener("click", () => {
    dialogTitle.textContent = button.dataset.title;
    dialogInfo.textContent = button.dataset.info;
    previewDialog.showModal();
  });
});
document.getElementById("dialogClose").addEventListener("click", () => previewDialog.close());
previewDialog.addEventListener("click", (event) => {
  if (event.target === previewDialog) previewDialog.close();
});

// Contact form: validate locally. No message is sent to a server.
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = ["name", "email", "subject", "message"].map((id) => document.getElementById(id));
  let isValid = true;

  fields.forEach((field) => {
    const empty = field.value.trim() === "";
    const badEmail = field.id === "email" && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(field.value.trim());
    field.classList.toggle("invalid", empty || badEmail);
    if (empty || badEmail) isValid = false;
  });

  if (!isValid) {
    formFeedback.textContent = "Please complete every field and enter a valid email address.";
    formFeedback.className = "form-feedback error";
    return;
  }

  formFeedback.textContent = "Looks good! This is a front-end demo only; connect a backend or form service to send messages.";
  formFeedback.className = "form-feedback success";
  contactForm.reset();
  fields.forEach((field) => field.classList.remove("invalid"));
});

// Show the current year automatically.
document.getElementById("year").textContent = new Date().getFullYear();
