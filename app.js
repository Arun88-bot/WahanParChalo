const exploreBtn = document.querySelector(".hero button");
const destinationSection = document.querySelector("#destinations");

if (exploreBtn && destinationSection) {
    exploreBtn.addEventListener("click", () => {
        destinationSection.scrollIntoView({
            behavior: "smooth"
        });
    });
}

const bookButtons = document.querySelectorAll(".packages button");
const contactSection = document.querySelector("#contact");
const contactForm = document.querySelector("#contactForm");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const subjectInput = document.querySelector("#subject");
const messageInput = document.querySelector("#message");
const formStatus = document.querySelector("#formStatus");

bookButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const packageName = button.closest(".package-card")?.querySelector("h3")?.textContent?.trim();
        if (packageName && subjectInput) {
            subjectInput.value = `Package Inquiry: ${packageName}`;
        }
        contactSection?.scrollIntoView({
            behavior: "smooth"
        });
    });
});

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const nameVal = nameInput.value.trim();
        const emailVal = emailInput.value.trim();
        const subjectVal = subjectInput.value.trim();
        const messageVal = messageInput.value.trim();

        if (!nameVal || !emailVal || !subjectVal || !messageVal) {
            formStatus.textContent = "Please fill out all required fields.";
            return;
        }

        if (!emailPattern.test(emailVal)) {
            formStatus.textContent = "Please enter a valid email address.";
            emailInput.focus();
            return;
        }

        formStatus.textContent = "Inquiry recorded (demo). Connect Formspree or a backend to receive real emails.";
        contactForm.reset();
    });
}