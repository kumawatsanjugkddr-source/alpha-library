// ===== Welcome Message =====

window.addEventListener("load", function () {
    alert("Welcome to My Website!");
});


// ===== Contact Form =====

const form = document.querySelector("form");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.querySelector("#name").value;
    const email = document.querySelector("#email").value;
    const password = document.querySelector("#password").value;

    if (name === "" || email === "" || password === "") {

        alert("Please fill all the fields.");

    } else {

        alert("Form submitted successfully! Welcome " + name + " 🎉");

        form.reset();
    }
});