
// ACCOUNT SYSTEM

function showRegister() {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "block";
}

function showLogin() {
    document.getElementById("registerForm").style.display = "none";
    document.getElementById("loginForm").style.display = "block";
}

function register() {
    let user = document.getElementById("regUser").value.trim();
    let pass = document.getElementById("regPass").value;

    if (!user || !pass) {
        alert("Please complete all fields!");
        return;
    }

    if (pass.length < 6) {
        alert("Password must be at least 6 characters.");
        return;
    }

    let accounts = JSON.parse(localStorage.getItem("accounts") || "{}");

    if (accounts[user]) {
        alert("Username already exists!");
        return;
    }

    accounts[user] = pass;
    localStorage.setItem("accounts", JSON.stringify(accounts));

    alert("Registration successful!");
    showLogin();
}

function login() {
    let user = document.getElementById("loginUser").value.trim();
    let pass = document.getElementById("loginPass").value;

    let accounts = JSON.parse(localStorage.getItem("accounts") || "{}");

    if (accounts[user] && accounts[user] === pass) {
        localStorage.setItem("currentUser", user);
        openWebsite();
    } else {
        alert("Incorrect username or password!");
    }
}

function logout() {
    localStorage.removeItem("currentUser");
    location.reload();
}

function openWebsite() {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("mainPage").style.display = "block";
    updateDashboard();
}

window.onload = function() {
    if (localStorage.getItem("currentUser")) {
        openWebsite();
    }
};


// PRODUCTS

const products = [
    // SCHOOL SUPPLIES
    {id:1, name:"Notebook", price:35, emoji:"📓", category:"supplies"},
    {id:2, name:"Ballpen", price:12, emoji:"🖊️", category:"supplies"},
    {id:3, name:"Pencil", price:10, emoji:"✏️", category:"supplies"},
    {id:4, name:"Eraser", price:8, emoji:"🧽", category:"supplies"},
    {id:5, name:"Ruler", price:15, emoji:"📏", category:"supplies"},
    {id:6, name:"Crayons", price:45, emoji:"🖍️", category:"supplies"},
    {id:7, name:"Scissors", price:30, emoji:"✂️", category:"supplies"},
    {id:8, name:"Yellow Pad", price:40, emoji:"📒", category:"supplies"},
    {id:9, name:"Folder", price:15, emoji:"📁", category:"supplies"},
    {id:10, name:"Glue", price:20, emoji:"🧴", category:"supplies"},
    {id:11, name:"Marker", price:25, emoji:"🖍️", category:"supplies"},
    {id:12, name:"Pencil Case", price:55, emoji:"🧰", category:"supplies"},

    // SNACKS
    {id:13, name:"Potato Chips", price:20, emoji:"🍟", category:"snacks"},
    {id:14, name:"Cookies", price:15, emoji:"🍪", category:"snacks"},
    {id:15, name:"Chocolate", price:25, emoji:"🍫", category:"snacks"},
    {id:16, name:"Biscuits", price:12, emoji:"🍘", category:"snacks"},
    {id:17, name:"Sandwich", price:35, emoji:"🥪", category:"snacks"},
    {id:18, name:"Cupcake", price:25, emoji:"🧁", category:"snacks"},
    {id:19, name:"Banana", price:10, emoji:"🍌", category:"snacks"},
    {id:20, name:"Bread", price:15, emoji:"🍞", category:"snacks"},

    // DRINKS
    {id:21, name:"Bottled Water", price:15, emoji:"💧", category:"drinks"},
    {id:22, name:"Orange Juice", price:25, emoji:"🧃", category:"drinks"},
    {id:23, name:"Milk", price:20, emoji:"🥛", category:"drinks"},
    {id:24, name:"Iced Tea", price:25, emoji:"🧋", category:"drinks"},
    {id:25, name:"Apple Juice", price:25, emoji:"🍎", category:"drinks"}
];

let cart = [];
let orders = JSON.parse(localStorage.getItem("orders") || "[]");


// DISPLAY PRODUCTS

function displayProducts() {
    ["supplies", "snacks", "drinks"].forEach(category => {
        let container = document.getElementById(category + "List");

        let items = products.filter(p => p.category === category);

        container.innerHTML = items.map(p => `
            <div class="product">
                <div class="emoji">${p.emoji}</div>
                <h3>${p.name}</h3>
                <p>₱${p.price.toFixed(2)}</p>
                <button onclick="addToCart(${p.id})">
                    Add to Cart
                </button>
            </div>
        `).join("");
    });

    updateDashboard();
}

function showSection(section) {
    document.querySelectorAll(".section").forEach(s => {
        s.style.display = "none";
    });

    document.getElementById(section).style.display = "block";

    if (section === "cart") {
        displayCart();
    }
}


// SHOPPING CART

function addToCart(id) {
    let product = products.find(p => p.id === id);
    let existing = cart.find(p => p.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity:1});
    }

    updateDashboard();
    alert(product.name + " added to cart!");
}

function displayCart() {
    let container = document.getElementById("cartItems");

    if (cart.length === 0) {
        container.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        container.innerHTML = cart.map(item => `
            <div class="cart-item">
                <span>${item.emoji} ${item.name}</span>
                <span>
                    ₱${item.price} × ${item.quantity}
                </span>
                <button onclick="changeQuantity(${item.id}, -1)">−</button>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
                <button class="clear" onclick="removeItem(${item.id})">Remove</button>
            </div>
        `).join("");
    }

    let total = cart.reduce((sum, item) =>
        sum + item.price * item.quantity, 0);

    document.getElementById("cartTotal").innerText =
        "Total: ₱" + total.toFixed(2);

    document.getElementById("cartCount").innerText =
        cart.reduce((sum, item) => sum + item.quantity, 0);
}

function changeQuantity(id, amount) {
    let item = cart.find(p => p.id === id);
    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        displayCart();
        updateDashboard();
    }
}

function removeItem(id) {
    cart = cart.filter(p => p.id !== id);
    displayCart();
    updateDashboard();
}

function clearCart() {
    if (cart.length === 0) return;

    if (confirm("Clear all cart items?")) {
        cart = [];
        displayCart();
        updateDashboard();
    }
}


// CHECKOUT

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let total = cart.reduce((sum, item) =>
        sum + item.price * item.quantity, 0);

    if (!confirm("Confirm your order of ₱" + total.toFixed(2) + "?")) {
        return;
    }

    let order = {
        orderNumber: Date.now(),
        customer: localStorage.getItem("currentUser"),
        items: cart.map(item => ({...item})),
        total: total,
        date: new Date().toLocaleString(),
        status: "Pending"
    };

    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));

    alert("Order placed successfully!");

    cart = [];
    displayCart();
    updateDashboard();
}


// DASHBOARD

function updateDashboard() {
    document.getElementById("totalProducts").innerText =
        products.length;

    let count = cart.reduce((sum, item) =>
        sum + item.quantity, 0);

    document.getElementById("totalCart").innerText = count;
    document.getElementById("cartCount").innerText = count;
    document.getElementById("totalOrders").innerText = orders.length;
}

// START WEBSITE

displayProducts();
