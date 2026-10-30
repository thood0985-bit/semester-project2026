const form = document.querySelector("#emailForm");
const email = document.querySelector("#email");
const message = document.querySelector("#message");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (email.value.trim() === "") {
        message.textContent = "Please enter your email address.";
        message.style.color = "red";
    } else {
        message.textContent = "Thank you! Check your email.";
        message.style.color = "green";
    }
});