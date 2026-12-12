// =====================================
// 1. PRODUCT DETAILS
// =====================================

const products = [
    {
        id: 1,
        name: "Fresh Apples",
        category: "Fruits",
        price: 120,
        stock: 20,
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300"
    },
    {
        id: 2,
        name: "Bananas",
        category: "Fruits",
        price: 50,
        stock: 30,
        image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300"
    },
    {
        id: 3,
        name: "Fresh Tomatoes",
        category: "Vegetables",
        price: 40,
        stock: 25,
        image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=300"
    },
    {
        id: 4,
        name: "Carrots",
        category: "Vegetables",
        price: 60,
        stock: 20,
        image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=300"
    },
    {
        id: 5,
        name: "Milk",
        category: "Dairy",
        price: 30,
        stock: 40,
        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300"
    },
    {
        id: 6,
        name: "Bread",
        category: "Bakery",
        price: 45,
        stock: 15,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300"
    },
    {
        id: 7,
        name: "Orange Juice",
        category: "Beverages",
        price: 90,
        stock: 18,
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300"
    },
    {
        id: 8,
        name: "Rice",
        category: "Groceries",
        price: 65,
        stock: 35,
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300"
    }
];


// =====================================
// 2. LOAD SAVED INVENTORY
// =====================================

products.forEach(product => {

    const savedStock = localStorage.getItem("stock_" + product.id);

    if (savedStock !== null) {
        product.stock = Number(savedStock);
    }

});


// =====================================
// 3. DISPLAY PRODUCTS
// =====================================

function displayProducts(productList = products) {

    const productContainer = document.getElementById("productList");

    productContainer.innerHTML = "";

    productList.forEach(product => {

        productContainer.innerHTML += `
            <div class="product-card">

                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p>Category: ${product.category}</p>

                <p>Price: ₹${product.price}</p>

                <p>Available Stock: ${product.stock}</p>

                <button
                    onclick="addToCart(${product.id})"
                    ${product.stock === 0 ? "disabled" : ""}>
                    ${product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                </button>

            </div>
        `;

    });

}

displayProducts();

console.log("FreshCart products loaded successfully!");


// =====================================
// 4. SHOPPING CART
// =====================================

let cart = JSON.parse(localStorage.getItem("freshCart")) || [];

function addToCart(productId) {

    const product = products.find(p => p.id === productId);

    if (!product || product.stock <= 0) {
        alert("Product is out of stock!");
        return;
    }

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {

        if (existingItem.quantity >= product.stock) {
            alert("Sorry! Available stock limit reached.");
            return;
        }

        existingItem.quantity++;

    } else {

        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });

    }

    saveCart();

    alert(product.name + " added to cart!");

}

function saveCart() {

    localStorage.setItem("freshCart", JSON.stringify(cart));

    displayCart();

}

function displayCart() {

    const cartContainer = document.getElementById("cartItems");

    const totalElement = document.getElementById("cartTotal");

    cartContainer.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartContainer.innerHTML = "Your cart is empty.";

    }

    cart.forEach(item => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        cartContainer.innerHTML += `
            <div class="cart-item">

                <h3>${item.name}</h3>

                <p>Price: ₹${item.price}</p>

                <p>Quantity: ${item.quantity}</p>

                <p>Subtotal: ₹${itemTotal}</p>

                <button onclick="changeQuantity(${item.id}, -1)">-</button>

                <button onclick="changeQuantity(${item.id}, 1)">+</button>

                <button onclick="removeFromCart(${item.id})">Remove</button>

            </div>
            <hr>
        `;

    });

    totalElement.textContent = total;

}

function changeQuantity(productId, change) {

    const item = cart.find(p => p.id === productId);

    const product = products.find(p => p.id === productId);

    if (!item || !product) return;

    if (item.quantity + change <= 0) {

        removeFromCart(productId);
        return;

    }

    if (item.quantity + change > product.stock) {

        alert("Available stock limit reached.");
        return;

    }

    item.quantity += change;

    saveCart();

}

function removeFromCart(productId) {

    cart = cart.filter(item => item.id !== productId);

    saveCart();

}

displayCart();


// =====================================
// 5. CHECKOUT AND ORDER PLACEMENT
// =====================================

document.getElementById("checkoutBtn").addEventListener("click", function () {

    if (cart.length === 0) {

        alert("Your shopping cart is empty!");
        return;

    }

    document.getElementById("checkout").scrollIntoView({
        behavior: "smooth"
    });

});


document.getElementById("checkoutForm").addEventListener("submit", function (event) {

    event.preventDefault();

    if (cart.length === 0) {

        alert("Please add products to your cart first!");
        return;

    }

    const customerName = document.getElementById("customerName").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const address = document.getElementById("address").value.trim();

    const deliveryDate = document.getElementById("deliveryDate").value;

    const deliveryTime = document.getElementById("deliveryTime").value;

    if (!customerName || !phone || !address || !deliveryDate || !deliveryTime) {

        alert("Please fill in all delivery details.");
        return;

    }

    if (!/^[0-9]{10}$/.test(phone)) {

        alert("Please enter a valid 10-digit phone number.");
        return;

    }

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(deliveryDate + "T00:00:00");

    if (selectedDate < today) {

        alert("Please select today or a future delivery date.");
        return;

    }

    // CHECK AVAILABLE STOCK

    for (const item of cart) {

        const product = products.find(p => p.id === item.id);

        if (!product || item.quantity > product.stock) {

            alert("Insufficient stock for " + item.name + ". Please update your cart.");

            return;

        }

    }

    const total = cart.reduce((sum, item) => {

        return sum + item.price * item.quantity;

    }, 0);


    // CREATE ORDER

    const order = {

        orderId: "FC" + Date.now(),

        customerName: customerName,

        phone: phone,

        address: address,

        deliveryDate: deliveryDate,

        deliveryTime: deliveryTime,

        products: [...cart],

        total: total,

        orderDate: new Date().toLocaleString()

    };


    // SAVE ORDER

    const orders = JSON.parse(localStorage.getItem("freshCartOrders")) || [];

    orders.push(order);

    localStorage.setItem("freshCartOrders", JSON.stringify(orders));
    displayOrderHistory();


    // UPDATE PRODUCT STOCK

    cart.forEach(item => {

        const product = products.find(p => p.id === item.id);

        if (product) {

            product.stock -= item.quantity;

            localStorage.setItem(
                "stock_" + product.id,
                product.stock
            );

        }

    });

    displayProducts();


    // ORDER CONFIRMATION

    alert(
        "Order placed successfully!\n\n" +
        "Order ID: " + order.orderId +
        "\nCustomer: " + customerName +
        "\nTotal: ₹" + total +
        "\nDelivery: " + deliveryDate +
        "\nTime: " + deliveryTime
    );


    // CLEAR CART

    cart = [];

    saveCart();

    document.getElementById("checkoutForm").reset();

});


// =====================================
// 6. SEARCH AND CATEGORY FILTER
// =====================================

let selectedCategory = "All";

function filterProducts() {

    const searchValue = document.getElementById("searchInput")
        .value.toLowerCase();

    const filteredProducts = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayProducts(filteredProducts);

}


// SEARCH PRODUCTS

document.getElementById("searchInput").addEventListener("input", filterProducts);


// CATEGORY FILTER

document.querySelectorAll(".category-list button").forEach(button => {

    button.addEventListener("click", function () {

        selectedCategory = this.textContent.trim();

        filterProducts();

        document.getElementById("products").scrollIntoView({
            behavior: "smooth"
        });

    });

});
// DISPLAY ORDER HISTORY
// DISPLAY ORDER HISTORY
function displayOrderHistory() {
    const orderHistoryList = document.getElementById("orderHistoryList");
    const orders = JSON.parse(localStorage.getItem("freshCartOrders")) || [];

    if (orders.length === 0) {
        orderHistoryList.innerHTML = "<p>No orders placed yet.</p>";
        return;
    }

    orderHistoryList.innerHTML = orders.map(order => `
        <div class="order-card">
            <h3>Order ID: ${order.orderId}</h3>
            <p>Name: ${order.customerName}</p>
            <p>Phone: ${order.phone}</p>
            <p>Address: ${order.address}</p>
            <p>Date: ${order.deliveryDate}</p>
            <p>Time: ${order.deliveryTime}</p>

            <h4>Ordered Products:</h4>
            <ul>
                ${(order.products || []).map(item => `
                    <li>${item.name} × ${item.quantity} — ₹${item.price * item.quantity}</li>
                `).join("")}
            </ul>

            <h4>Total Amount: ₹${order.total}</h4>
        </div>
    `).join("");
}

// LOAD ORDER HISTORY
displayOrderHistory();
// CLEAR CART BUTTON
document.getElementById("clearCartBtn").addEventListener("click", function () {

    if (cart.length === 0) {
        alert("Your cart is already empty!");
        return;
    }

    if (confirm("Are you sure you want to clear your cart?")) {
        cart = [];
        saveCart();
        displayCart();
        alert("Cart cleared successfully!");
    }

});
// CLEAR ORDER HISTORY
document.getElementById("clearOrderHistoryBtn")
.addEventListener("click", function () {

    const confirmClear = confirm(
        "Are you sure you want to delete all order history?"
    );

    if (confirmClear) {

        localStorage.removeItem("freshCartOrders");

        displayOrderHistory();

        alert("Order history cleared successfully!");
    }

});

// =====================================
// 7. DEALS, ORDER TRACKING AND ADMIN VIEW
// =====================================
let freshCartDealApplied = localStorage.getItem("freshCartDeal") === "FRESH10";

function getCartSubtotal() {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function getCartDiscount() {
    return freshCartDealApplied ? Math.round(getCartSubtotal() * 0.10) : 0;
}

function refreshDealMessage() {
    const message = document.getElementById("dealMessage");
    if (message) {
        message.textContent = freshCartDealApplied
            ? "FRESH10 applied — 10% discount will be deducted at checkout."
            : "No deal applied. Select Apply Deal to use FRESH10.";
    }
}

const applyDealButton = document.getElementById("applyDealBtn");
if (applyDealButton) {
    applyDealButton.addEventListener("click", function () {
        const couponInput = document.getElementById("couponCode");
        const enteredCode = couponInput ? couponInput.value.trim().toUpperCase() : "";
        const message = document.getElementById("dealMessage");

        if (enteredCode === "FRESH10") {
            freshCartDealApplied = true;
            localStorage.setItem("freshCartDeal", "FRESH10");
            if (message) message.textContent = "Success! FRESH10 applied — 10% discount will be deducted at checkout.";
            displayCart();
        } else {
            freshCartDealApplied = false;
            localStorage.removeItem("freshCartDeal");
            if (message) message.textContent = "Invalid coupon code. Please enter FRESH10.";
            displayCart();
        }
    });
}

// Update the cart total display to include any active discount.
const originalDisplayCart = displayCart;
displayCart = function () {
    originalDisplayCart();
    const totalElement = document.getElementById("cartTotal");
    if (totalElement) {
        const subtotal = getCartSubtotal();
        const discount = getCartDiscount();
        totalElement.textContent = subtotal - discount;
        let note = document.getElementById("cartDiscountNote");
        if (!note) {
            note = document.createElement("p");
            note.id = "cartDiscountNote";
            totalElement.parentElement.appendChild(note);
        }
        note.textContent = discount ? `Discount: -₹${discount} (FRESH10)` : "";
    }
};

// Save an initial status with every new order.
const originalCheckoutSubmit = document.getElementById("checkoutForm");
if (originalCheckoutSubmit) {
    originalCheckoutSubmit.addEventListener("submit", function () {
        // The existing submit handler creates the order synchronously. The newest saved
        // order is updated with its deal and a demo tracking status.
        setTimeout(() => {
            const savedOrders = JSON.parse(localStorage.getItem("freshCartOrders")) || [];
            if (savedOrders.length) {
                const newest = savedOrders[savedOrders.length - 1];
                newest.discount = freshCartDealApplied ? Math.round(newest.total * 0.10) : 0;
                newest.total = newest.total - newest.discount;
                newest.status = "Order Placed";
                localStorage.setItem("freshCartOrders", JSON.stringify(savedOrders));
                displayOrderHistory();
                renderAdminDashboard();
            }
            freshCartDealApplied = false;
            localStorage.removeItem("freshCartDeal");
            refreshDealMessage();
        }, 0);
    });
}

function trackOrder() {
    const id = (document.getElementById("trackingOrderId").value || "").trim();
    const result = document.getElementById("trackingResult");
    const orders = JSON.parse(localStorage.getItem("freshCartOrders")) || [];
    const order = orders.find(item => item.orderId.toLowerCase() === id.toLowerCase());
    if (!id) {
        result.textContent = "Please enter an Order ID.";
    } else if (!order) {
        result.textContent = "Order not found. Check the Order ID and try again.";
    } else {
        result.innerHTML = `<div class="status-card"><strong>Order: ${order.orderId}</strong><p>Status: ${order.status || "Order Placed"}</p><p>Delivery: ${order.deliveryDate} | ${order.deliveryTime}</p><p>Total: ₹${order.total}</p></div>`;
    }
}
const trackButton = document.getElementById("trackOrderBtn");
if (trackButton) trackButton.addEventListener("click", trackOrder);

function renderAdminDashboard() {
    const orders = JSON.parse(localStorage.getItem("freshCartOrders")) || [];
    const count = document.getElementById("adminOrderCount");
    const sales = document.getElementById("adminSales");
    const list = document.getElementById("adminOrders");
    if (!count || !sales || !list) return;
    count.textContent = orders.length;
    sales.textContent = "₹" + orders.reduce((sum, order) => sum + Number(order.total || 0), 0);
    list.innerHTML = orders.length ? orders.slice().reverse().map(order => `
        <div class="order-card">
            <h3>${order.orderId}</h3>
            <p>Customer: ${order.customerName}</p>
            <p>Delivery: ${order.deliveryDate} — ${order.deliveryTime}</p>
            <p>Total: ₹${order.total}</p>
            <label>Status: <select onchange="updateOrderStatus('${order.orderId}', this.value)">
                ${["Order Placed", "Packed", "Out for Delivery", "Delivered", "Cancelled"].map(status => `<option ${((order.status || "Order Placed") === status) ? "selected" : ""}>${status}</option>`).join("")}
            </select></label>
        </div>`).join("") : "<p>No orders available yet.</p>";
}

function updateOrderStatus(orderId, status) {
    const orders = JSON.parse(localStorage.getItem("freshCartOrders")) || [];
    const order = orders.find(item => item.orderId === orderId);
    if (order) {
        order.status = status;
        localStorage.setItem("freshCartOrders", JSON.stringify(orders));
        renderAdminDashboard();
        const trackingId = document.getElementById("trackingOrderId");
        if (trackingId && trackingId.value.trim().toLowerCase() === orderId.toLowerCase()) trackOrder();
    }
}

refreshDealMessage();
renderAdminDashboard();

renderAdminDashboard();
