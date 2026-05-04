const form = document.getElementById("contactForm");
const msg = document.getElementById("formMsg");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let terms = document.getElementById("terms").checked;

    if (name === "" || email === "" || phone === "") {
        msg.style.color = "red";
        msg.textContent = "Please fill in all required fields.";
        return;
    }

    if (!email.includes("@")) {
        msg.style.color = "red";
        msg.textContent = "Enter a valid email.";
        return;
    }

    if (!terms) {
        msg.style.color = "red";
        msg.textContent = "You must accept the terms.";
        return;
    }

    msg.style.color = "green";
    msg.textContent = "Message sent successfully!";

    form.reset();
});
// Character counter
const messageField = document.getElementById("message");
const charCount = document.getElementById("charCount");

messageField.addEventListener("input", () => {
    charCount.textContent = `${messageField.value.length} / 200`;
});