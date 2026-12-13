const emailInput = document.getElementById("email");
const message = document.getElementById("msg");

emailInput.addEventListener("input",function(){
    if(emailInput.value === ""){
        message.textContent = "Email is required";
    }else if(emailInput.value.includes("@") && emailInput.value.includes(".")){
        message.textContent = "Valid email";
        message.style.color = "green";
    }else{
        message.textContent = "Invalid email";
        message.style.color = "red";
    }
});