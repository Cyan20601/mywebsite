function showMessage() {
    alert("Welcome to NexPlay!");
}

document.addEventListener("DOMContentLoaded", function () {
    const greeting = document.getElementById("greeting");

    if (greeting) {
        greeting.innerHTML =
            "Today is " + new Date().toDateString();
    }

    const form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const name = document.getElementById("name").value;
            const email = document.getElementById("email").value;
            const message = document.getElementById("message").value;

            if (name === "" || email === "" || message === "") {
                alert("Please fill out all fields.");
            } else {
                alert("Message sent successfully!");
                form.reset();
            }
        });
    }
});