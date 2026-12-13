let quantity=0;
const qtyText = document.getElementById("quantity");

document.getElementById("plus").addEventListener("click",function(){
    quantity++;
    qtyText.textContent = quantity;
})

document.getElementById("minus").addEventListener("click",function(){
    if(quantity>0){
        quantity--;
        qtyText.textContent = quantity;
    }
})