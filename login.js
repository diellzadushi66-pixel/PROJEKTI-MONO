const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click",function() {

if(password.type=== "password"){
    password.type = "text";
    togglePassword.textContent = "Hide";
}else{
    password.type = "password";
    togglePassword.textContent = "Show";
}

});

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event){
    
    event.preventDefault();

    const email = document.getElementById("email").value;
    const passwordValue= password.value;

    if (email === "" || passwordValue===""){
        alert("Please fill in all fields!");
        return;
    }

    alert("Login form submitted successfully!");

});