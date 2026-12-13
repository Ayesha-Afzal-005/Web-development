const emailInput = document.getElementById("email");
const message = document.getElementById("msg");
const pattern = /\S+@\S+\.\S+/;

emailInput.addEventListener("input",function(){
    if(emailInput.value === ""){
        message.textContent = "Email is required";
    }else if(pattern.test(emailInput.value)){
        message.textContent = "Valid email";
        message.style.color = "green";
    }else{
        message.textContent = "Invalid email";
        message.style.color = "red";
    }
});