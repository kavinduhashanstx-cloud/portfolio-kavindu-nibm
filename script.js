// Run when the DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
    initYear();
    initSkillAnimation();
    initContactForm();
});

// Set current year in footer
function initYear() {
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
}

// Animate skill bars when section enters viewport
function initSkillAnimation() {
    const skillLevels = document.querySelectorAll(".skill-level");
    if (!skillLevels.length) return;

    // Use IntersectionObserver if available
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const el = entry.target;
                        const percent = el.getAttribute("data-percent");
                        el.style.width = percent + "%";
                        obs.unobserve(el);
                    }
                });
            },
            { threshold: 0.3 }
        );

        skillLevels.forEach(level => observer.observe(level));
    } else {
        // Fallback: just set widths immediately
        skillLevels.forEach(level => {
            const percent = level.getAttribute("data-percent");
            level.style.width = percent + "%";
        });
    }
}

// Form validation
function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");
    const formSuccess = document.getElementById("formSuccess");

    form.addEventListener("submit", e => {
        e.preventDefault(); // prevent default submit

        // Clear previous messages
        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";
        formSuccess.textContent = "";

        let isValid = true;

        // Name validation
        if (!nameInput.value.trim()) {
            nameError.textContent = "Please enter your name.";
            isValid = false;
        }

        // Email validation
        const emailValue = emailInput.value.trim();
        if (!emailValue) {
            emailError.textContent = "Please enter your email.";
            isValid = false;
        } else if (!isValidEmail(emailValue)) {
            emailError.textContent = "Please enter a valid email address.";
            isValid = false;
        }

        // Message validation
        const messageValue = messageInput.value.trim();
        if (!messageValue) {
            messageError.textContent = "Please enter a message.";
            isValid = false;
        } else if (messageValue.length < 10) {
            messageError.textContent = "Message should be at least 10 characters.";
            isValid = false;
        }

        if (isValid) {
            // Simulate success (no backend in this assignment)
            formSuccess.textContent = "Thank you! Your message has been sent (demo).";
            form.reset();
        }
    });
}

function isValidEmail(email) {
    // Simple email regex
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}