const form=document.getElementById("registerForm");
const password=document.getElementById("password");
const togglePassword=document.getElementById("togglePassword");
const message=document.getElementById("message");

togglePassword.addEventListener("click" , function(){
if(password.type === "password"){
    password.type = "text";
 }else{
    password.type = "password";
}
});

form.addEventListener("submit", function(event){
    event.preventDefault();

    const fullname=document.getElementById("fullname").value;
    const email=document.getElementById("email").value;
    const terms=document.getElementById("terms").checked;

    if(!terms){
        message.textContent = "Please accept the Terms and Conditions.";
        message.style.color= "red";
        return;
    }

    if(password.value.length < 8){
        message.textContent="Password must contain at least 8 characters.";
        message.style.color="red";
        return;
    }

    message.textContent="Welcome to MONO, " + fullname + "!";
    message.style.color="green";

    window.location.href = "index.html";
});