const products = [
    { id: 1, name: "Instincts Longsleeve", price: 49, category: "instincts", image: "https://picsum.photos/400?1" },
    { id: 2, name: "Goddess Leggings", price: 59, category: "goddess", image: "https://picsum.photos/400?2" },
    { id: 3, name: "Pump Cover", price: 39, category: "instincts", image: "https://picsum.photos/400?3" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productContainer = document.getElementById("productContainer");
const cartSidebar = document.getElementById("cartSidebar");
const cartList = document.getElementById("cartList");
const totalDisplay = document.getElementById("total");
const cartCount = document.getElementById("cartCount");

function displayProducts() {
    productContainer.innerHTML = "";

    products.forEach(product => {
        const div = document.createElement("div");
        div.classList.add("product");
        div.innerHTML = `
            <img src="${product.image}" onclick="openModal(${product.id})">
            <h3>${product.name}</h3>
            <p>${product.price}€</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productContainer.appendChild(div);
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    saveCart();
    updateCart();
}

function updateCart() {
    cartList.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        const li = document.createElement("li");
        li.innerHTML = `${item.name} - ${item.price}€ 
            <button onclick="removeFromCart(${index})">X</button>`;
        cartList.appendChild(li);
    });

    totalDisplay.textContent = "Gesamt: " + total + "€";
    cartCount.textContent = cart.length;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCart();
}

function toggleCart() {
    cartSidebar.classList.toggle("active");
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function openModal(id) {
    const product = products.find(p => p.id === id);
    document.getElementById("productModal").style.display = "flex";
    document.getElementById("modalImage").src = product.image;
    document.getElementById("modalTitle").textContent = product.name;
    document.getElementById("modalPrice").textContent = product.price + "€";
    document.getElementById("modalButton").onclick = () => addToCart(product.id);
}

function closeModal() {
    document.getElementById("productModal").style.display = "none";
}

displayProducts();
updateCart();