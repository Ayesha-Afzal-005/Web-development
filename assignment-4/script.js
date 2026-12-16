let cart = JSON.parse(localStorage.getItem("cart")) || [];
let products =[];


function saveCart(){
    localStorage.setItem("cart",JSON.stringify(cart));
    showCount();
}

function addToCart(id,qty){
    const item = cart.find(i => i.id === id);
    if(item){
        item.qty += qty;
    }else{
        cart.push({id:id, qty:qty});
    }
    saveCart();
}
showCount();

function showCount(){
    const count =  cart.reduce((sum,item)=>sum+item.qty,0);
    document.getElementById("cart-count").innerText = count;
}

fetch("/api/products")
    .then(res=>res.json())
    .then(data=>{
        products = data;
        showProducts();
        showCount();
        showCart();
});

 function showProducts() {
  const list = document.getElementById("product-list");
  if (!list) return; // not the home page

  list.innerHTML = products.map(p => `
    <div class="col-6 col-md-3">
      <div class="collection-card d-flex flex-column h-100">
        <a href="product.html">
          <div class="card-image-wrapper">
            <img src="${p.image}" alt="${p.name}" class="card-img">
          </div>
        </a>
        <div class="pt-2 d-flex flex-column flex-grow-1">
          <h3 class="h6 fw-bold text-dark mb-1">${p.name}</h3>
          <p class="fw-bold text-dark mb-2">Rs.${p.price}</p>
          <button class="btn btn-dark w-100 mt-auto text-uppercase fw-bold" onclick="addToCart(${p.id}, 1)">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join("");
}

const detailAdd = document.getElementById("detail-add");
if(detailAdd){
    detailAdd.addEventListener("click",()=>{
        const qty = Number(document.getElementById("qty").value);
        addToCart(1,qty);
    });
}
// ===== CART PAGE: show items and total =====
function showCart() {
  const table = document.getElementById("cart-items");
  if (!table) return; // not the cart page

  if (cart.length === 0) {
    table.innerHTML = '<tr><td colspan="5">Your cart is empty.</td></tr>';
    document.getElementById("cart-total").textContent = 0;
    return;
  }

  // one row for each item
  table.innerHTML = cart.map(item => {
    const p = products.find(prod => prod.id === item.id);
    return `
      <tr>
        <td>${p.name}</td>
        <td>Rs.${p.price}</td>
        <td><input type="number" min="1" value="${item.qty}" class="form-control" style="width: 80px;" onchange="changeQty(${item.id}, this.value)"></td>
        <td>Rs.${p.price * item.qty}</td>
        <td><button class="btn btn-sm btn-outline-danger" onclick="removeItem(${item.id})">Remove</button></td>
      </tr>`;
  }).join("");

  // running total
  const total = cart.reduce((sum, item) => {
    const p = products.find(prod => prod.id === item.id);
    return sum + p.price * item.qty;
  }, 0);
  document.getElementById("cart-total").textContent = total;
}
function changeQty(id,qty){
    const item = cart.find(i => i.id === id);
    item.qty = Number(qty) >=1 ? Number(qty) : 1;
    showCart();
    saveCart();
}
function removeItem(id){
    cart= cart.filter(item=>item.id!==id);
    showCart();
    saveCart();
}
// ===== CHECKOUT FORM =====
// returns true if the input matches the pattern, otherwise shows the error
function check(id, pattern, message) {
  const ok = pattern.test(document.getElementById(id).value.trim());
  document.getElementById(id + "-error").textContent = ok ? "" : message;
  return ok;
}

const form = document.getElementById("checkout-form");
if(form){
    form.addEventListener("submit",e=>{
        e.preventDefault();   // stop the form from submitting

        const name = check("name",/^[A-Za-z\s]+$/,"Enter your name(letter only)!");
        const email = check("email",/^\S+@\S+\.\S+$/,"Enter a valid email,Enter a valid email, like ali@gmail.com");
        const phone = check("phone",/^\d{11}$/,"Enter a valid phone number, like 03001234567");
        const address = check("address", /^.{5,}$/,"Enter your address (at least 5 characters).");

        if(name && email && phone && address){
            document.getElementById("success").textContent = "Order placed! Thank you.";
            cart = [];
            saveCart();
            showCart();
            form.reset();
        }
    })
}