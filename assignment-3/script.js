let cart = JSON.parse(localStorage.getItem("cart")) || [];
let products =[];



const form = document.getElementById("checkout-form");
if(form){
    form.addEventListener("submit",e=>{
        e.preventDefault();   // stop the form from submitting

        const name = check("name",/^[A-Za-z\s]+$/,"Enter your name(letter only)!");
        const email = check("email",/^\S+@\S+\.\S+$/,"Enter a valid email,Enter a valid email, like ali@gmail.com");
        const phone = check("phone",/^\d{11}$/,"Enter a valid phone number, like 03001234567");
        const address = check("address", /^.{5,}$/,"Enter your address (at least 5 characters).");

        if(name && email && phone && address){
            alert("Order placed! Thank you.");
        }
    })
}