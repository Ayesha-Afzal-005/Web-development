const products = [
    "Wireless Mouse","Running Shoes", "Laptop Bag", "Water Bottle",
    "Desk Lamp", "Headphones", "Smart Watch", "Backpack",
    "Keyboard", "Sunglasses"
];

const list = document.getElementById("list");
const search = document.getElementById("search");

function showProducts(items){
    list.innerHTML = "";
    items.forEach(function(name){
        const li = document.createElement("li");
        li.textContent = name;
        list.appendChild(li);
    });
}

search.addEventListener("input",function(){
    const text = search.value.toLowerCase();
    const filtered = products.filter(function(name){
        return name.toLowerCase().includes(text);
    });
    showProducts(filtered);
})

showProducts(products);