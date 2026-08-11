const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const submitBtn = document.getElementById("submitBtn");
const confirmation = document.getElementById("confirmation");
const title = document.getElementById("title");

submitBtn.addEventListener("click", function() {

    let name = nameInput.value;
    let email = emailInput.value;
    let message = messageInput.value;

    if (name === "" || email === "" || message === "") {

        confirmation.textContent = "Please complete all fields.";
        confirmation.style.color = "red";

    } else {

        confirmation.textContent =
            "Thank you! Your message has been submitted.";

        confirmation.style.color = "green";

        title.textContent = "Thanks!";
        title.style.color = "blue";
        title.style.fontSize = "40px";
    }

});
