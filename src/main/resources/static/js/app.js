// ==============================
// BASE CONFIG
// ==============================
const BASE_URL = "http://localhost:8081";


// ==============================
// LOAD PRODUCTS (FROM BACKEND)
// ==============================
async function loadProducts() {
    try {
        const response = await fetch(`${BASE_URL}/products`);
        const products = await response.json();

        const container = document.getElementById("productList");
        if (!container) return;

        container.innerHTML = "";

        products.forEach(product => {
            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML = `
                <h2>${product.name}</h2>

                <p>
                    ${product.description || "No description available"}
                </p>

                <p class="price">
                    ₹${product.price}
                </p>

                <p class="stock">
                    Stock: ${product.stock ?? "N/A"}
                </p>

                <button onclick='addToCart(${JSON.stringify(product)})'>
                    Add To Cart
                </button>
            `;

            container.appendChild(card);
        });

    } catch (error) {
        console.error("Error loading products:", error);
    }
}


// ==============================
// ADD TO CART (LOCALSTORAGE)
// ==============================
function addToCart(product) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // check if product already exists
    let existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(`${product.name} added to cart!`);
}


// ==============================
// LOAD CART (FOR cart.html)
// ==============================
function loadCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const container = document.getElementById("cartList");
    const totalBox = document.getElementById("cartTotal");

    if (!container) return;

    container.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price * (item.quantity || 1);

        const div = document.createElement("div");
        div.className = "card";

        div.innerHTML = `
            <h2>${item.name}</h2>
            <p>Price: ₹${item.price}</p>
            <p>Quantity: ${item.quantity || 1}</p>

            <button onclick="removeFromCart(${index})">
                Remove
            </button>
        `;

        container.appendChild(div);
    });

    if (totalBox) {
        totalBox.innerText = "Total: ₹" + total;
    }
}


// ==============================
// REMOVE FROM CART
// ==============================
function removeFromCart(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    loadCart();
}


// ==============================
// LOGOUT
// ==============================
function logout() {
    localStorage.removeItem("loggedInUser");

    alert("Logged Out Successfully!");

    window.location.href = "login.html";
}


// ==============================
// AUTO RUN PRODUCTS PAGE
// ==============================
if (document.getElementById("productList")) {
    loadProducts();
}