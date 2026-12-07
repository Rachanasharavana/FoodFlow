"use strict";

/* =====================================
   FOODFLOW - ONLINE FOOD ORDERING
   DATA STRUCTURES: QUEUE + LINKED LIST
   ===================================== */


/* 1. FOOD MENU */

const foods = [
    {id:1,name:"Margherita Pizza",category:"Pizza",price:249,image:"https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600"},
    {id:2,name:"Pepperoni Pizza",category:"Pizza",price:349,image:"https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600"},
    {id:3,name:"Farmhouse Pizza",category:"Pizza",price:299,image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"},
    {id:4,name:"Cheese Burger",category:"Burger",price:149,image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"},
    {id:5,name:"Double Chicken Burger",category:"Burger",price:229,image:"https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=600"},
    {id:6,name:"Veg Burger",category:"Burger",price:119,image:"https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600"},
    {id:7,name:"Paneer Butter Masala",category:"Indian",price:220,image:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600"},
    {id:8,name:"Masala Dosa",category:"Indian",price:90,image:"https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600"},
    {id:9,name:"Veg Biryani",category:"Indian",price:180,image:"https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600"},
    {id:10,name:"Chicken Biryani",category:"Indian",price:250,image:"https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600"},
    {id:11,name:"Butter Naan",category:"Indian",price:45,image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600"},
    {id:12,name:"Chocolate Cake",category:"Dessert",price:120,image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"},
    {id:13,name:"Ice Cream",category:"Dessert",price:80,image:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600"},
    {id:14,name:"Brownie",category:"Dessert",price:100,image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600"},
    {id:15,name:"Strawberry Cake",category:"Dessert",price:150,image:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600"},
    {id:16,name:"Cold Coffee",category:"Drinks",price:99,image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"},
    {id:17,name:"Fresh Orange Juice",category:"Drinks",price:80,image:"https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600"},
    {id:18,name:"Mango Shake",category:"Drinks",price:110,image:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600"},
    {id:19,name:"Lemon Soda",category:"Drinks",price:60,image:"https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=600"},
    {id:20,name:"French Fries",category:"Burger",price:99,image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600"}
];


/* =====================================
   2. QUEUE DATA STRUCTURE
   FIFO: FIRST IN, FIRST OUT
   ===================================== */

class Queue {

    constructor() {
        this.items = [];
    }

    // ENQUEUE: Insert order at REAR
    enqueue(order) {
        this.items.push(order);
    }

    // DEQUEUE: Remove order from FRONT
    dequeue() {
        if (this.isEmpty()) {
            return null;
        }

        return this.items.shift();
    }

    // View FRONT order
    peek() {
        return this.items.length ? this.items[0] : null;
    }

    isEmpty() {
        return this.items.length === 0;
    }

    getSize() {
        return this.items.length;
    }
}


/* =====================================
   3. LINKED LIST DATA STRUCTURE
   ===================================== */

class Node {

    constructor(data) {
        this.data = data;
        this.next = null;
    }

}

class LinkedList {

    constructor() {
        this.head = null;
    }

    // INSERT: Add new node at the end
    insert(data) {

        const newNode = new Node(data);

        if (this.head === null) {
            this.head = newNode;
            return;
        }

        let current = this.head;

        while (current.next !== null) {
            current = current.next;
        }

        current.next = newNode;
    }

    // SEARCH: Find order using Order ID
    search(id) {

        let current = this.head;

        while (current !== null) {

            if (String(current.data.id).toUpperCase() === String(id).toUpperCase()) {
                return current.data;
            }

            current = current.next;
        }

        return null;
    }

    // TRAVERSAL: Visit every node
    traverse() {

        const result = [];
        let current = this.head;

        while (current !== null) {

            result.push(current.data);
            current = current.next;

        }

        return result;
    }

}


/* =====================================
   4. APPLICATION VARIABLES
   ===================================== */

let cart = [];
let orders = [];

let orderQueue = new Queue();
let orderList = new LinkedList();

let activeCategory = "All";

function byId(id) {
    return document.getElementById(id);
}

function safe(value) {

    return String(value ?? "").replace(/[&<>"']/g, function(character) {

        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[character];

    });

}


/* =====================================
   5. NOTIFICATION
   ===================================== */

function notify(message) {

    const box = byId("notification");

    if (!box) {
        alert(message);
        return;
    }

    box.textContent = message;
    box.classList.add("show");

    clearTimeout(window.foodflowNotice);

    window.foodflowNotice = setTimeout(function() {
        box.classList.remove("show");
    }, 2600);

}


/* =====================================
   6. LOCAL STORAGE
   ===================================== */

function saveData() {

    try {

        localStorage.setItem(
            "foodflow_orders",
            JSON.stringify(orders)
        );

        localStorage.setItem(
            "foodflow_cart",
            JSON.stringify(cart)
        );

    } catch (error) {

        console.error(error);
        notify("Unable to save data.");

    }

}


function loadData() {

    try {

        const savedOrders = JSON.parse(
            localStorage.getItem("foodflow_orders") || "[]"
        );

        const savedCart = JSON.parse(
            localStorage.getItem("foodflow_cart") || "[]"
        );

        orders = Array.isArray(savedOrders) ? savedOrders : [];
        cart = Array.isArray(savedCart) ? savedCart : [];

    } catch (error) {

        orders = [];
        cart = [];

    }

    // Rebuild Queue and Linked List from saved records

    orderQueue = new Queue();
    orderList = new LinkedList();

    orders.forEach(function(order) {

        orderList.insert(order);

        if (order.status === "Pending") {
            orderQueue.enqueue(order);
        }

    });

}


/* =====================================
   7. FOOD DISPLAY
   ===================================== */

function displayFoods(list = foods) {

    const box = byId("food-container");

    if (!box) return;

    if (!list.length) {

        box.innerHTML = "<p>No matching food found.</p>";
        return;

    }

    box.innerHTML = list.map(function(food) {

        return `
        <article class="food-card">

            <img src="${safe(food.image)}"
                 alt="${safe(food.name)}"
                 loading="lazy">

            <div class="food-info">

                <span class="food-category">
                    ${safe(food.category)}
                </span>

                <h3>${safe(food.name)}</h3>

                <div class="food-bottom">

                    <h3>₹${food.price}</h3>

                    <button onclick="addToCart(${food.id})">
                        + Add
                    </button>

                </div>

            </div>

        </article>
        `;

    }).join("");

}


function filterFood(category, button) {

    activeCategory = category;

    document.querySelectorAll(".category").forEach(function(item) {
        item.classList.remove("active");
    });

    if (button) {
        button.classList.add("active");
    }

    searchFood();

}


function searchFood() {

    const term = (byId("food-search")?.value || "")
        .trim()
        .toLowerCase();

    const filtered = foods.filter(function(food) {

        return (
            (activeCategory === "All" || food.category === activeCategory) &&
            food.name.toLowerCase().includes(term)
        );

    });

    displayFoods(filtered);

}


/* =====================================
   8. SHOPPING CART
   ===================================== */

function addToCart(id) {

    const food = foods.find(function(item) {
        return item.id === id;
    });

    if (!food) return;

    const existing = cart.find(function(item) {
        return item.id === id;
    });

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...food, quantity: 1});
    }

    saveData();
    updateCart();

    notify(food.name + " added to cart!");

}


function changeQuantity(id, change) {

    const item = cart.find(function(food) {
        return food.id === id;
    });

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(function(food) {
            return food.id !== id;
        });
    }

    saveData();
    updateCart();

}


function removeFromCart(id) {

    cart = cart.filter(function(item) {
        return item.id !== id;
    });

    saveData();
    updateCart();

}


function updateCart() {

    const box = byId("cart-items");

    const count = byId("cart-count");
    const totalBox = byId("cart-total");

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    if (count) count.textContent = totalQuantity;

    if (totalBox) totalBox.textContent = total;

    if (!box) return;

    if (!cart.length) {

        box.innerHTML = "<p>Your cart is empty.</p>";
        return;

    }

    box.innerHTML = cart.map(function(item) {

        return `
        <div class="cart-item">

            <div>
                <h4>${safe(item.name)}</h4>
                <p>₹${item.price} × ${item.quantity}</p>
            </div>

            <div class="quantity-controls">

                <button onclick="changeQuantity(${item.id},-1)">−</button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${item.id},1)">+</button>

                <button onclick="removeFromCart(${item.id})">✕</button>

            </div>

        </div>
        `;

    }).join("");

}


function toggleCart() {
    byId("cart-overlay")?.classList.toggle("active");
}

function toggleCartIfOpen() {
    byId("cart-overlay")?.classList.remove("active");
}


/* =====================================
   9. PLACE NEW ORDER
   ENQUEUE OPERATION
   ===================================== */

function placeOrder() {

    if (!cart.length) {
        notify("Your cart is empty!");
        return;
    }

    const customer = prompt("Enter your full name:");

    if (!customer || !customer.trim()) return;

    const phone = prompt("Enter your 10-digit mobile number:");

    if (!phone || !/^[6-9]\d{9}$/.test(phone.trim())) {

        alert("Enter a valid 10-digit mobile number.");
        return;

    }

    const address = prompt("Enter your delivery address:");

    if (!address || address.trim().length < 10) {

        alert("Please enter a complete address.");
        return;

    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const id = "FF" + Date.now().toString().slice(-8);

    const order = {

        id: id,
        customer: customer.trim(),
        phone: phone.trim(),
        address: address.trim(),

        items: cart.map(function(item) {
            return {...item};
        }),

        total: total,
        status: "Pending",
        date: new Date().toLocaleString()

    };

    // Add to all order records
    orders.push(order);

    // QUEUE: ENQUEUE at REAR
    orderQueue.enqueue(order);

    // LINKED LIST: INSERT new node
    orderList.insert(order);

    cart = [];

    saveData();
    updateCart();
    refreshAdmin();

    toggleCartIfOpen();

    alert(
        "Order placed successfully!\n" +
        "Order ID: " + id +
        "\nTotal: ₹" + total +
        "\nStatus: Pending"
    );

    notify("ENQUEUE: New order added at REAR!");

}


/* =====================================
   10. SEARCH ORDER
   LINKED LIST SEARCH
   ===================================== */

function trackOrder() {

    const id = (byId("tracking-id")?.value || "")
        .trim()
        .toUpperCase();

    const box = byId("tracking-result");

    if (!box) return;

    if (!id) {

        box.textContent = "Please enter your Order ID.";
        return;

    }

    // Searching through Linked List
    const order = orderList.search(id);

    if (!order) {

        box.textContent = "Order not found.";
        return;

    }

    box.innerHTML = `
    <div class="tracking-card">

        <h3>Order Found ✓</h3>

        <p><b>Order ID:</b> ${safe(order.id)}</p>

        <p><b>Customer:</b> ${safe(order.customer)}</p>

        <p><b>Total:</b> ₹${order.total}</p>

        <p><b>Status:</b> ${safe(order.status)}</p>

    </div>
    `;

}


/* =====================================
   11. CANCEL ORDER
   ===================================== */

function cancelOrder(id) {

    const order = orderList.search(id);

    if (!order) {
        notify("Order not found.");
        return;
    }

    if (order.status !== "Pending") {

        notify("Only pending orders can be cancelled.");
        return;

    }

    if (!confirm("Cancel order " + id + "?")) return;

    order.status = "Cancelled";

    // Remove cancelled order from Queue
    orderQueue.items = orderQueue.items.filter(function(item) {
        return item.id !== id;
    });

    // Record remains in Linked List

    saveData();
    refreshAdmin();

    notify("Order cancelled and removed from Queue.");

}


/* =====================================
   12. PROCESS NEXT ORDER
   DEQUEUE OPERATION
   ===================================== */

function processNextOrder() {

    // Remove FRONT order
    const order = orderQueue.dequeue();

    if (!order) {

        notify("Queue is empty. No pending orders.");
        return;

    }

    // Update its status
    order.status = "Preparing";

    // It remains in Linked List
    saveData();

    refreshAdmin();

    notify("DEQUEUE: " + order.id + " is now Preparing!");

}


/* =====================================
   13. COMPLETE ORDER
   ===================================== */

function completeOrder(id) {

    const order = orderList.search(id);

    if (!order || order.status !== "Preparing") return;

    order.status = "Completed";

    saveData();
    refreshAdmin();

    notify("Order marked as Completed!");

}


/* =====================================
   14. ADMIN DASHBOARD
   ===================================== */

function openAdmin() {

    const panel = byId("admin-section");

    if (!panel) return;

    panel.classList.add("active");

    refreshAdmin();

    panel.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


function closeAdmin() {

    byId("admin-section")?.classList.remove("active");

}


function updateDashboard() {

    const pending = orders.filter(
        order => order.status === "Pending"
    ).length;

    const preparing = orders.filter(
        order => order.status === "Preparing"
    ).length;

    const revenue = orders.filter(
        order => order.status === "Completed"
    ).reduce(
        (sum, order) => sum + Number(order.total || 0), 0
    );

    if (byId("total-orders")) {
        byId("total-orders").textContent = orders.length;
    }

    if (byId("pending-orders")) {
        byId("pending-orders").textContent = pending;
    }

    if (byId("preparing-orders")) {
        byId("preparing-orders").textContent = preparing;
    }

    if (byId("revenue")) {
        byId("revenue").textContent = revenue;
    }

}


/* =====================================
   15. DISPLAY ALL ORDERS
   ===================================== */

function displayOrders(list = orders) {

    const box = byId("admin-order-list");

    if (!box) return;

    if (!list.length) {

        box.innerHTML = "<p>No orders available.</p>";
        return;

    }

    box.innerHTML = [...list].reverse().map(function(order) {

        return `
        <article class="admin-order-card">

            <h3>Order: ${safe(order.id)}</h3>

            <p><b>Customer:</b> ${safe(order.customer)}</p>

            <p><b>Phone:</b> ${safe(order.phone)}</p>

            <p><b>Address:</b> ${safe(order.address)}</p>

            <p><b>Items:</b>
                ${(order.items || []).map(function(item) {
                    return safe(item.name) + " × " + item.quantity;
                }).join(", ")}
            </p>

            <p><b>Total:</b> ₹${Number(order.total || 0)}</p>

            <p><b>Status:</b> ${safe(order.status)}</p>

            <p><b>Date:</b> ${safe(order.date || "")}</p>

            ${
                order.status === "Pending"
                ? `<button onclick="cancelOrder('${safe(order.id)}')">Cancel Order</button>`
                : ""
            }

            ${
                order.status === "Preparing"
                ? `<button onclick="completeOrder('${safe(order.id)}')">Complete Order</button>`
                : ""
            }

        </article>
        `;

    }).join("");

}


function adminSearchOrder() {

    const term = (byId("admin-search")?.value || "")
        .trim()
        .toUpperCase();

    if (!term) {

        displayOrders();
        return;

    }

    const results = orders.filter(function(order) {

        return (
            order.id.toUpperCase().includes(term) ||
            String(order.customer).toUpperCase().includes(term)
        );

    });

    displayOrders(results);

}


/* =====================================
   16. QUEUE VISUALIZATION
   FRONT → REAR
   ===================================== */

function displayQueue() {

    const box = byId("queue-display");

    if (!box) return;

    const items = orderQueue.items;

    const size = orderQueue.getSize();

    const front = orderQueue.peek();

    const rear = size ? items[size - 1] : null;

    // Update Queue information cards

    if (byId("queue-size")) {
        byId("queue-size").textContent = size;
    }

    if (byId("queue-front")) {
        byId("queue-front").textContent = front ? front.id : "Empty";
    }

    if (byId("queue-rear")) {
        byId("queue-rear").textContent = rear ? rear.id : "Empty";
    }

    if (!size) {

        box.innerHTML = `
        <div class="empty-dsa">

            <h3>Queue is Empty</h3>

            <p>Place a new order to perform ENQUEUE.</p>

            <p>There are currently no pending orders.</p>

        </div>
        `;

        return;

    }

    let html = `
    <div class="queue-direction">

        <span class="front-label">⬅ FRONT</span>

        <span class="rear-label">REAR ➡</span>

    </div>

    <div class="queue-items">
    `;

    items.forEach(function(order, index) {

        html += `

        <div class="queue-node">

            <div class="queue-node-header">

                ${index === 0 ? "FRONT NODE" : "QUEUE NODE"}

                <br>

                POSITION ${index + 1}

            </div>

            <div class="queue-node-body">

                <strong>${safe(order.id)}</strong>

                <small>${safe(order.customer)}</small>

                <small>${safe(order.status)}</small>

            </div>

        </div>

        `;

        if (index < items.length - 1) {

            html += `<span class="queue-arrow">→</span>`;

        }

    });

    html += `</div>`;

    box.innerHTML = html;

}


/* =====================================
   17. LINKED LIST VISUALIZATION
   HEAD → NODE → NODE → NULL
   ===================================== */

function displayLinkedList() {

    const box = byId("linked-list-display");

    if (!box) return;

    // Traverse every Linked List node
    const nodes = orderList.traverse();

    if (!nodes.length) {

        box.innerHTML = `
        <div class="empty-dsa">

            <h3>Linked List is Empty</h3>

            <p>Place an order to create the first node.</p>

        </div>
        `;

        return;

    }

    let html = `
    <div style="margin-bottom:12px">

        <span class="front-label">HEAD → FIRST NODE</span>

    </div>

    <div class="linked-list-items">
    `;

    nodes.forEach(function(order, index) {

        html += `

        <div class="linked-node">

            <div class="linked-node-head">

                ${index === 0 ? "HEAD NODE" : "DATA NODE"}

                <br>

                NODE ${index + 1}

            </div>

            <div class="linked-node-data">

                <strong>${safe(order.id)}</strong>

                <small>${safe(order.customer)}</small>

                <small>₹${Number(order.total || 0)}</small>

                <small>Status: ${safe(order.status)}</small>

            </div>

            <div class="linked-node-next">

                NEXT → ${index === nodes.length - 1 ? "NULL" : "NODE " + (index + 2)}

            </div>

        </div>

        `;

        if (index < nodes.length - 1) {

            html += `<span class="link-arrow">→</span>`;

        } else {

            html += `<span class="link-arrow">→</span>`;

            html += `<div class="null-node">NULL</div>`;

        }

    });

    html += `</div>`;

    box.innerHTML = html;

}


/* =====================================
   18. REFRESH ALL DSA VISUALIZATIONS
   ===================================== */

function refreshAdmin() {

    updateDashboard();

    displayOrders();

    displayQueue();

    displayLinkedList();

}


/* =====================================
   19. INITIALIZE FOODFLOW
   ===================================== */

function initFoodFlow() {

    loadData();

    displayFoods();

    updateCart();

    refreshAdmin();

    console.log("FOODFLOW successfully loaded.");

    console.log("Queue:", orderQueue.items);

    console.log("Linked List:", orderList.traverse());

}


if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", initFoodFlow);

} else {

    initFoodFlow();

}
