const contactForm = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

contactForm.addEventListener("submit", function(event){

    event.preventDefault();

    const name = document.getElementById("name").value;

    successMessage.textContent =
    "Thank you, " + name + "! Your message has been received.";

    contactForm.reset();
});