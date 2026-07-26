// script.js
let currentRestaurant = "";
let selectedItem = {};
let cartItem = {};
let currentRestaurantOrderIndex = 0;
let currentDriverOrderIndex = 0;

const menus = {
    burger: {
        name: "Burger House",
        info: "⭐ 4.7 • Burgers • 20-30 min • From $9.99",
        items: [
            { name: "Classic Burger Combo", price: 12.99, emoji: "🍔", description: "Beef burger, fries, and drink." },
            { name: "Cheese Burger", price: 9.99, emoji: "🍔", description: "Beef patty, cheese, lettuce, tomato, and house sauce." },
            { name: "Chicken Burger", price: 10.49, emoji: "🍗", description: "Crispy chicken burger with garlic mayo." }
        ]
    },
    pizza: {
        name: "Pizza Corner",
        info: "⭐ 4.5 • Pizza • 25-35 min • From $10.99",
        items: [
            { name: "Pepperoni Pizza", price: 11.99, emoji: "🍕", description: "Classic pepperoni pizza with mozzarella cheese." },
            { name: "Veggie Pizza", price: 10.99, emoji: "🍕", description: "Mushrooms, peppers, onions, olives, and cheese." },
            { name: "Wings Combo", price: 14.99, emoji: "🍗", description: "Chicken wings with fries and dip." }
        ]
    },
    pasta: {
        name: "Pasta Palace",
        info: "⭐ 4.6 • Pasta • 25-35 min • From $11.99",
        items: [
            { name: "Chicken Alfredo Pasta", price: 13.99, emoji: "🍝", description: "Creamy alfredo pasta with grilled chicken." },
            { name: "Spaghetti Bolognese", price: 12.49, emoji: "🍝", description: "Spaghetti with beef tomato sauce." },
            { name: "Pesto Pasta", price: 11.99, emoji: "🍝", description: "Pasta with basil pesto and parmesan." }
        ]
    },
    sushi: {
        name: "Sushi Express",
        info: "⭐ 4.8 • Sushi • 30-40 min • From $10.99",
        items: [
            { name: "Salmon Roll Combo", price: 14.99, emoji: "🍣", description: "Salmon rolls with miso soup." },
            { name: "California Roll", price: 10.99, emoji: "🍣", description: "Crab, avocado, cucumber, and rice." },
            { name: "Tuna Sushi Set", price: 15.99, emoji: "🍣", description: "Fresh tuna sushi pieces with soy sauce." }
        ]
    },
    chicken: {
        name: "Crispy Chicken",
        info: "⭐ 4.6 • Chicken • 20-30 min • From $9.49",
        items: [
            { name: "Crispy Chicken Sandwich", price: 9.49, emoji: "🍗", description: "Crispy chicken sandwich with lettuce and mayo." },
            { name: "Chicken Wings", price: 12.99, emoji: "🍗", description: "Spicy wings with fries and dip." },
            { name: "Chicken Tender Box", price: 11.49, emoji: "🍗", description: "Chicken tenders with fries and sauce." }
        ]
    },
    indian: {
        name: "Spice Route",
        info: "⭐ 4.4 • Indian • 30-40 min • From $13.99",
        items: [
            { name: "Butter Chicken Bowl", price: 13.99, emoji: "🍛", description: "Butter chicken with rice and naan." },
            { name: "Veggie Curry Bowl", price: 12.99, emoji: "🍛", description: "Vegetable curry with rice." }
        ]
    },
    healthy: {
        name: "Green Bowl",
        info: "⭐ 4.5 • Healthy • 20-30 min • From $10.49",
        items: [
            { name: "Chicken Salad Bowl", price: 12.49, emoji: "🥗", description: "Grilled chicken, greens, rice, and dressing." },
            { name: "Vegetarian Power Bowl", price: 10.49, emoji: "🥗", description: "Quinoa, vegetables, chickpeas, and sauce." }
        ]
    }
};

let restaurantOrders = [
    {
        id: "#QB-1048",
        type: "Delivery order",
        status: "waiting",
        time: "2 min ago",
        customer: "Professor Andriy",
        note: "Leave the order at the front door.",
        items: [{ name: "Chicken Alfredo Pasta", detail: "Regular size • No onions", price: 13.99 }],
        subtotal: 13.99,
        tax: 1.82,
        total: 18.80
    },
    {
        id: "#QB-1049",
        type: "Delivery order",
        status: "waiting",
        time: "5 min ago",
        customer: "Alex Morgan",
        note: "Please include extra napkins.",
        items: [{ name: "Classic Burger Combo", detail: "Large size • Extra cheese", price: 14.99 }],
        subtotal: 14.99,
        tax: 1.95,
        total: 19.93
    },
    {
        id: "#QB-1050",
        type: "Delivery order",
        status: "waiting",
        time: "8 min ago",
        customer: "Sarah Lee",
        note: "Onion allergy. Please make sure there are no onions.",
        items: [{ name: "Pepperoni Pizza", detail: "Regular size • Allergy note attached", price: 11.99 }],
        subtotal: 11.99,
        tax: 1.56,
        total: 16.54
    }
];

let declinedOrders = [];

let driverOrders = [
    {
        id: "#QB-2001",
        restaurant: "Burger House",
        status: "available",
        time: "New",
        earnings: "$8.50",
        distance: "3.2 km",
        estimatedTime: "18 min",
        itemCount: "1 item",
        pickupAddress: "120 King Street West, Toronto",
        customer: "Professor Andriy",
        dropoffAddress: "4700 Keele St, Toronto, ON",
        note: "Leave the order at the front door."
    },
    {
        id: "#QB-2002",
        restaurant: "Pizza Corner",
        status: "available",
        time: "2 min ago",
        earnings: "$7.25",
        distance: "2.1 km",
        estimatedTime: "14 min",
        itemCount: "2 items",
        pickupAddress: "88 Queen Street West, Toronto",
        customer: "Alex Morgan",
        dropoffAddress: "22 College Street, Toronto",
        note: "Call when outside."
    },
    {
        id: "#QB-2003",
        restaurant: "Pasta Palace",
        status: "available",
        time: "4 min ago",
        earnings: "$9.10",
        distance: "4.4 km",
        estimatedTime: "22 min",
        itemCount: "1 item",
        pickupAddress: "55 Bloor Street West, Toronto",
        customer: "Sarah Lee",
        dropoffAddress: "100 York Boulevard, Toronto",
        note: "Meet in lobby."
    }
];

function showScreen(screenId) {
    const screens = document.querySelectorAll(".screen");

    screens.forEach((screen) => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");

    if (screenId === "restaurantDashboard") {
        renderRestaurantDashboard();
    }

    if (screenId === "driverDashboard") {
        renderDriverDashboard();
    }
}

function formatMoney(amount) {
    return "$" + amount.toFixed(2);
}

function calculateTotal(price) {
    const delivery = 2.99;
    const tax = price * 0.13;
    const total = price + delivery + tax;

    return {
        subtotal: price,
        delivery: delivery,
        tax: tax,
        total: total
    };
}

function showCustomerNotification(message) {
    const box = document.getElementById("customerNotificationBox");
    const text = document.getElementById("customerNotificationText");

    if (box && text) {
        box.classList.remove("hidden");
        text.textContent = message;
    }
}

function toggleMoreCategories() {
    document.getElementById("moreCategories").classList.toggle("hidden");
}

function filterCategory(category) {
    const cards = document.querySelectorAll(".restaurant-card");
    const message = document.getElementById("filterMessage");

    cards.forEach((card) => {
        card.style.display = card.dataset.category === category ? "flex" : "none";
    });

    message.textContent = "Showing restaurants for: " + category;
}

function showAllRestaurants() {
    const cards = document.querySelectorAll(".restaurant-card");
    const message = document.getElementById("filterMessage");

    cards.forEach((card) => {
        card.style.display = "flex";
    });

    message.textContent = "";
}

function searchRestaurants() {
    const searchValue = document.getElementById("searchInput").value.toLowerCase();
    const cards = document.querySelectorAll(".restaurant-card");
    const message = document.getElementById("filterMessage");
    let found = 0;

    cards.forEach((card) => {
        const name = card.dataset.name.toLowerCase();

        if (name.includes(searchValue)) {
            card.style.display = "flex";
            found++;
        } else {
            card.style.display = "none";
        }
    });

    if (searchValue.trim() === "") {
        message.textContent = "";
    } else {
        message.textContent = found + " result(s) found for: " + searchValue;
    }
}

function openRestaurant(category) {
    currentRestaurant = category;
    const restaurant = menus[category];

    document.getElementById("restaurantName").textContent = restaurant.name;
    document.getElementById("restaurantInfo").textContent = restaurant.info;

    const menuItems = document.getElementById("menuItems");
    menuItems.innerHTML = "";

    restaurant.items.forEach((item, index) => {
        const foodCard = document.createElement("div");
        foodCard.className = "food-card";

        foodCard.innerHTML = `
      <div class="food-image">${item.emoji}</div>
      <div>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <p class="small-text">Estimated time: ${restaurant.info.split("•")[2].trim()}</p>
        <strong>${formatMoney(item.price)}</strong>
      </div>
      <button onclick="selectItem(${index})">Add</button>
    `;

        menuItems.appendChild(foodCard);
    });

    showScreen("menu");
}

function selectItem(index) {
    selectedItem = menus[currentRestaurant].items[index];

    document.getElementById("itemEmoji").textContent = selectedItem.emoji;
    document.getElementById("itemName").textContent = selectedItem.name;
    document.getElementById("itemDescription").textContent = selectedItem.description;
    document.getElementById("customizePrice").textContent = formatMoney(selectedItem.price);
    document.getElementById("addToCartButton").textContent =
        "Add to Cart - " + formatMoney(selectedItem.price);

    showScreen("customize");
}

function addToCart() {
    cartItem = {
        name: selectedItem.name,
        price: selectedItem.price,
        emoji: selectedItem.emoji,
        restaurant: menus[currentRestaurant].name
    };

    const totals = calculateTotal(cartItem.price);

    document.getElementById("cartItemName").textContent = cartItem.name;
    document.getElementById("cartItemPrice").textContent = formatMoney(cartItem.price);
    document.getElementById("subtotal").textContent = formatMoney(totals.subtotal);
    document.getElementById("tax").textContent = formatMoney(totals.tax);
    document.getElementById("total").textContent = formatMoney(totals.total);

    document.getElementById("checkoutItem").textContent = cartItem.name;
    document.getElementById("checkoutTotal").textContent = formatMoney(totals.total);

    showScreen("cart");
}

function placeCustomerOrder() {
    const totals = calculateTotal(cartItem.price);
    const newOrderId = "#QB-" + Math.floor(1100 + Math.random() * 900);
    const instructions = document.getElementById("specialInstructions")?.value || "Please call when you arrive.";

    const newRestaurantOrder = {
        id: newOrderId,
        type: "Delivery order",
        status: "waiting",
        time: "Just now",
        customer: "Professor Andriy",
        note: instructions || "Please call when you arrive.",
        items: [
            {
                name: cartItem.name,
                detail: "Regular size",
                price: cartItem.price
            }
        ],
        subtotal: totals.subtotal,
        tax: totals.tax,
        total: totals.total
    };

    const newDriverOrder = {
        id: newOrderId,
        restaurant: cartItem.restaurant,
        status: "available",
        time: "Just now",
        earnings: "$8.75",
        distance: "3.5 km",
        estimatedTime: "20 min",
        itemCount: "1 item",
        pickupAddress: cartItem.restaurant + " pickup location",
        customer: "Professor Andriy",
        dropoffAddress: "4700 Keele St, Toronto, ON",
        note: instructions || "Please call when you arrive."
    };

    restaurantOrders.unshift(newRestaurantOrder);
    driverOrders.unshift(newDriverOrder);

    currentRestaurantOrderIndex = 0;
    currentDriverOrderIndex = 0;

    document.getElementById("trackingText").textContent =
        "Your order from " + cartItem.restaurant + " was placed successfully. The restaurant and nearby drivers were notified.";

    document.getElementById("trackingRestaurantStep").className = "step";
    document.getElementById("trackingDriverStep").className = "step";
    document.getElementById("trackingArrivedStep").className = "step";
    document.getElementById("trackingReadyStep").className = "step";
    document.getElementById("trackingPickupStep").className = "step";
    document.getElementById("trackingDeliveredStep").className = "step";

    showCustomerNotification("Order placed. Restaurant and nearby drivers have been notified at the same time.");

    showScreen("tracking");
}

function generateSurprise() {
    const hunger = document.querySelector("input[name='hungerLevel']:checked").value;
    const speed = document.getElementById("speedChoice").value;
    const budget = document.getElementById("budgetChoice").value;
    const cuisine = document.getElementById("cuisineChoice").value;
    const diet = document.getElementById("dietChoice").value;

    let recommendation = {
        name: "Classic Burger Combo",
        restaurant: "Burger House",
        emoji: "🍔",
        price: 12.99,
        time: "20-25 min",
        reason: "Popular with hungry users who wanted fast food.",
        explanation: "This order was selected because it is popular, fast, and within a normal budget range."
    };

    if (diet === "vegetarian") {
        recommendation = {
            name: "Vegetarian Power Bowl",
            restaurant: "Green Bowl",
            emoji: "🥗",
            price: 10.49,
            time: "20-30 min",
            reason: "Vegetarian option with a lower price.",
            explanation: "This item matches the vegetarian preference and stays close to the lower budget range."
        };
    } else if (diet === "halal") {
        recommendation = {
            name: "Crispy Chicken Sandwich",
            restaurant: "Crispy Chicken",
            emoji: "🍗",
            price: 9.49,
            time: "20-30 min",
            reason: "A popular chicken option with a clear price.",
            explanation: "This item was selected because it is affordable, popular, and fits the halal-preferred option."
        };
    } else if (cuisine === "italian") {
        recommendation = {
            name: "Chicken Alfredo Pasta",
            restaurant: "Pasta Palace",
            emoji: "🍝",
            price: 13.99,
            time: "25-35 min",
            reason: "Popular Italian option.",
            explanation: "This item was selected because you chose Italian and it is one of the most popular pasta meals."
        };
    } else if (cuisine === "asian") {
        recommendation = {
            name: "California Roll",
            restaurant: "Sushi Express",
            emoji: "🍣",
            price: 10.99,
            time: "30-40 min",
            reason: "Popular Asian option.",
            explanation: "This item was selected because you chose Asian and it stays within a reasonable price range."
        };
    } else if (cuisine === "indian") {
        recommendation = {
            name: "Butter Chicken Bowl",
            restaurant: "Spice Route",
            emoji: "🍛",
            price: 13.99,
            time: "30-40 min",
            reason: "Popular Indian option.",
            explanation: "This item was selected because you chose Indian cuisine and it is a common popular choice."
        };
    }

    if (budget === "low") {
        recommendation = {
            name: "Crispy Chicken Sandwich",
            restaurant: "Crispy Chicken",
            emoji: "🍗",
            price: 9.49,
            time: "20-30 min",
            reason: "Best match under $12.",
            explanation: "This item was selected because it is affordable and still has a short delivery time."
        };
    }

    if (hunger === "very" && speed === "15") {
        recommendation.time = "15-20 min";
        recommendation.reason = "Fast and popular option for very hungry users.";
        recommendation.explanation =
            "Since you said you are very hungry and want food fast, the app prioritized speed and popularity over detailed comparison.";
    }

    if (budget === "any") {
        recommendation.explanation += " Since price was not a major concern, the app focused more on popularity and speed.";
    }

    selectedItem = {
        name: recommendation.name,
        price: recommendation.price,
        emoji: recommendation.emoji,
        description: recommendation.reason
    };

    cartItem = {
        name: recommendation.name,
        price: recommendation.price,
        emoji: recommendation.emoji,
        restaurant: recommendation.restaurant
    };

    document.getElementById("surpriseEmoji").textContent = recommendation.emoji;
    document.getElementById("surpriseItemName").textContent = recommendation.name;
    document.getElementById("surpriseRestaurant").textContent = recommendation.restaurant;
    document.getElementById("surpriseReason").textContent = recommendation.reason;
    document.getElementById("surprisePrice").textContent = formatMoney(recommendation.price);
    document.getElementById("surpriseTime").textContent = recommendation.time;
    document.getElementById("surpriseExplanation").textContent = recommendation.explanation;

    showScreen("surpriseResult");
}

function acceptSurpriseOrder() {
    const totals = calculateTotal(cartItem.price);

    document.getElementById("cartItemName").textContent = cartItem.name;
    document.getElementById("cartItemPrice").textContent = formatMoney(cartItem.price);
    document.getElementById("subtotal").textContent = formatMoney(totals.subtotal);
    document.getElementById("tax").textContent = formatMoney(totals.tax);
    document.getElementById("total").textContent = formatMoney(totals.total);

    document.getElementById("checkoutItem").textContent = cartItem.name;
    document.getElementById("checkoutTotal").textContent = formatMoney(totals.total);

    showScreen("cart");
}

function renderRestaurantDashboard() {
    if (restaurantOrders.length === 0) {
        document.getElementById("restaurantBannerTitle").textContent = "No active orders";
        document.getElementById("restaurantBannerText").textContent =
            "Declined or completed orders are not shown in the active workflow.";

        document.getElementById("restaurantOrderCard").innerHTML = `
      <h3>No active restaurant orders</h3>
      <p class="small-text">New orders will appear here when customers place orders.</p>
    `;

        document.getElementById("currentOrderNumber").textContent = 0;
        document.getElementById("totalOrderNumber").textContent = 0;

        renderRestaurantDots();
        renderDeclinedHistory();
        return;
    }

    if (currentRestaurantOrderIndex >= restaurantOrders.length) {
        currentRestaurantOrderIndex = 0;
    }

    const order = restaurantOrders[currentRestaurantOrderIndex];

    document.getElementById("restaurantBannerTitle").textContent = getRestaurantBannerTitle(order.status);
    document.getElementById("restaurantBannerText").textContent = getRestaurantBannerText(order.status);

    document.getElementById("currentOrderNumber").textContent = currentRestaurantOrderIndex + 1;
    document.getElementById("totalOrderNumber").textContent = restaurantOrders.length;

    document.getElementById("restaurantOrderId").textContent = "Order " + order.id;
    document.getElementById("restaurantOrderType").textContent = order.type;
    document.getElementById("restaurantStatus").textContent = getRestaurantStatusText(order.status);
    document.getElementById("restaurantStatus").className = "order-status " + getRestaurantStatusClass(order.status);
    document.getElementById("restaurantOrderTime").textContent = order.time;

    document.getElementById("restaurantCustomerName").textContent = order.customer;
    document.getElementById("restaurantCustomerNote").textContent = order.note;

    const itemContainer = document.getElementById("restaurantOrderItems");
    itemContainer.innerHTML = "";

    order.items.forEach((item) => {
        const itemDiv = document.createElement("div");
        itemDiv.className = "order-item";

        itemDiv.innerHTML = `
      <div class="item-details">
        <strong>${item.name}</strong>
        <span>${item.detail}</span>
      </div>
      <div class="item-price">${formatMoney(item.price)}</div>
    `;

        itemContainer.appendChild(itemDiv);
    });

    document.getElementById("restaurantSubtotal").textContent = formatMoney(order.subtotal);
    document.getElementById("restaurantTax").textContent = formatMoney(order.tax);
    document.getElementById("restaurantTotal").textContent = formatMoney(order.total);

    renderRestaurantActions(order);
    renderRestaurantDots();
    renderDeclinedHistory();
}

function getRestaurantBannerTitle(status) {
    if (status === "waiting") return "New order received!";
    if (status === "accepted") return "Order accepted";
    if (status === "preparing") return "Order is being prepared";
    if (status === "ready") return "Order ready for pickup";
    return "Restaurant Orders";
}

function getRestaurantBannerText(status) {
    if (status === "waiting") return "Review the order and accept or decline it.";
    if (status === "accepted") return "Customer has been notified. Drivers already received the request.";
    if (status === "preparing") return "Prepare the order and mark it ready when complete.";
    if (status === "ready") return "The driver can now pick up the order.";
    return "Manage incoming orders.";
}

function getRestaurantStatusText(status) {
    if (status === "waiting") return "Waiting for acceptance";
    if (status === "accepted") return "Accepted - customer notified";
    if (status === "preparing") return "Preparing";
    if (status === "ready") return "Ready for pickup";
    return "Unknown";
}

function getRestaurantStatusClass(status) {
    if (status === "preparing") return "status-preparing";
    if (status === "ready") return "status-ready";
    return "";
}

function renderRestaurantActions(order) {
    const actionArea = document.getElementById("restaurantActionArea");
    const successMessage = document.getElementById("restaurantSuccessMessage");

    successMessage.classList.add("hidden");
    successMessage.textContent = "";

    if (order.status === "waiting") {
        actionArea.innerHTML = `
      <div class="side-by-side-actions">
        <button class="accept-green-btn" onclick="acceptRestaurantOrder()">Accept</button>
        <button class="decline-red-btn" onclick="declineRestaurantOrder()">Decline</button>
      </div>
    `;
    } else if (order.status === "accepted") {
        actionArea.innerHTML = `
      <div class="action-row">
        <button class="primary-btn action-btn" onclick="startPreparingOrder()">Start Preparing Order</button>
      </div>
    `;
    } else if (order.status === "preparing") {
        actionArea.innerHTML = `
      <div class="action-row">
        <button class="primary-btn action-btn" onclick="markOrderReady()">Mark Ready for Pickup</button>
      </div>
    `;
    } else if (order.status === "ready") {
        actionArea.innerHTML = `
      <div class="action-row">
        <button class="secondary-wide-btn" onclick="showScreen('driverDashboard')">Go to Driver Dashboard</button>
      </div>
    `;
    }
}

function acceptRestaurantOrder() {
    const order = restaurantOrders[currentRestaurantOrderIndex];
    const prepTime = document.getElementById("prepTimeSelect").value;

    order.status = "accepted";
    order.prepTime = prepTime;

    document.getElementById("trackingRestaurantStep").className = "step completed";

    showCustomerNotification("The restaurant accepted your order. Preparation time is about " + prepTime + " minutes.");

    renderRestaurantDashboard();

    showRestaurantMessage(
        "Order accepted. The customer was notified. Drivers already received the delivery request when the customer placed the order."
    );
}

function declineRestaurantOrder() {
    const order = restaurantOrders[currentRestaurantOrderIndex];

    declinedOrders.unshift({
        id: order.id,
        customer: order.customer,
        total: order.total,
        reason: "Declined by restaurant",
        time: "Just now"
    });

    restaurantOrders.splice(currentRestaurantOrderIndex, 1);

    if (currentRestaurantOrderIndex >= restaurantOrders.length) {
        currentRestaurantOrderIndex = Math.max(0, restaurantOrders.length - 1);
    }

    showCustomerNotification("The restaurant declined the order. QuickBite will help the customer choose another option.");
    renderRestaurantDashboard();
}

function startPreparingOrder() {
    const order = restaurantOrders[currentRestaurantOrderIndex];

    order.status = "preparing";

    showCustomerNotification("The restaurant started preparing your order.");
    renderRestaurantDashboard();
    showRestaurantMessage("Order is now being prepared.");
}

function markOrderReady() {
    const order = restaurantOrders[currentRestaurantOrderIndex];

    order.status = "ready";

    document.getElementById("trackingReadyStep").className = "step completed";
    showCustomerNotification("Your order is ready for pickup. The driver can pick it up now.");

    renderRestaurantDashboard();
    showRestaurantMessage("Order is ready for pickup. Driver dashboard has been updated.");
}

function showRestaurantMessage(message) {
    const successMessage = document.getElementById("restaurantSuccessMessage");
    successMessage.textContent = message;
    successMessage.classList.remove("hidden");
}

function nextRestaurantOrder() {
    if (restaurantOrders.length === 0) return;

    currentRestaurantOrderIndex++;

    if (currentRestaurantOrderIndex >= restaurantOrders.length) {
        currentRestaurantOrderIndex = 0;
    }

    refreshRestaurantCard();
    renderRestaurantDashboard();
}

function previousRestaurantOrder() {
    if (restaurantOrders.length === 0) return;

    currentRestaurantOrderIndex--;

    if (currentRestaurantOrderIndex < 0) {
        currentRestaurantOrderIndex = restaurantOrders.length - 1;
    }

    refreshRestaurantCard();
    renderRestaurantDashboard();
}

function showRestaurantOrder(index) {
    if (index >= restaurantOrders.length) return;

    currentRestaurantOrderIndex = index;
    refreshRestaurantCard();
    renderRestaurantDashboard();
}

function refreshRestaurantCard() {
    const card = document.getElementById("restaurantOrderCard");
    card.classList.remove("card-refresh");

    setTimeout(() => {
        card.classList.add("card-refresh");
    }, 10);
}

function renderRestaurantDots() {
    const dotsContainer = document.getElementById("restaurantDots");
    if (!dotsContainer) return;

    dotsContainer.innerHTML = "";

    restaurantOrders.forEach((order, index) => {
        const dot = document.createElement("button");
        dot.className = "order-dot" + (index === currentRestaurantOrderIndex ? " active" : "");
        dot.onclick = function () {
            showRestaurantOrder(index);
        };
        dotsContainer.appendChild(dot);
    });
}

function renderDeclinedHistory() {
    const list = document.getElementById("declinedHistoryList");

    if (!list) return;

    list.innerHTML = "";

    if (declinedOrders.length === 0) {
        list.innerHTML = `<p class="small-text">No declined orders yet.</p>`;
        return;
    }

    declinedOrders.forEach((order) => {
        const historyItem = document.createElement("div");
        historyItem.className = "history-item";

        historyItem.innerHTML = `
      <strong>${order.id}</strong>
      <p class="small-text">${order.customer} • ${formatMoney(order.total)} • ${order.reason}</p>
    `;

        list.appendChild(historyItem);
    });
}

function renderDriverDashboard() {
    if (driverOrders.length === 0) {
        document.getElementById("driverBannerTitle").textContent = "No deliveries available";
        document.getElementById("driverBannerText").textContent =
            "New delivery requests will appear here when customers place orders.";

        document.getElementById("driverOrderCard").innerHTML = `
      <h3>No available deliveries</h3>
      <p class="small-text">New delivery requests will appear here.</p>
    `;

        document.getElementById("currentDriverOrderNumber").textContent = 0;
        document.getElementById("totalDriverOrderNumber").textContent = 0;

        renderDriverDots();
        return;
    }

    if (currentDriverOrderIndex >= driverOrders.length) {
        currentDriverOrderIndex = 0;
    }

    const order = driverOrders[currentDriverOrderIndex];

    document.getElementById("driverBannerTitle").textContent = getDriverBannerTitle(order.status);
    document.getElementById("driverBannerText").textContent = getDriverBannerText(order.status);

    document.getElementById("currentDriverOrderNumber").textContent = currentDriverOrderIndex + 1;
    document.getElementById("totalDriverOrderNumber").textContent = driverOrders.length;

    document.getElementById("driverRestaurantName").textContent = order.restaurant;
    document.getElementById("driverOrderId").textContent = "Order " + order.id;
    document.getElementById("driverStatus").textContent = getDriverStatusText(order.status);
    document.getElementById("driverStatus").className = "order-status " + getDriverStatusClass(order.status);
    document.getElementById("driverOrderTime").textContent = order.time;

    document.getElementById("driverEarnings").textContent = order.earnings;
    document.getElementById("driverDistance").textContent = order.distance;
    document.getElementById("driverEstimatedTime").textContent = order.estimatedTime;
    document.getElementById("driverItemCount").textContent = order.itemCount;

    document.getElementById("driverPickupRestaurant").textContent = order.restaurant;
    document.getElementById("driverPickupAddress").textContent = order.pickupAddress;
    document.getElementById("driverCustomerName").textContent = order.customer;
    document.getElementById("driverDropoffAddress").textContent = order.dropoffAddress;
    document.getElementById("driverDeliveryNote").textContent = order.note;

    renderDriverActions(order);
    renderDriverDots();
}

function getDriverBannerTitle(status) {
    if (status === "available") return "New delivery available!";
    if (status === "accepted") return "Delivery accepted";
    if (status === "arrived") return "Driver arrived at restaurant";
    if (status === "picked") return "Order picked up";
    if (status === "delivered") return "Delivery completed";
    return "Available Deliveries";
}

function getDriverBannerText(status) {
    if (status === "available") return "Review the delivery and accept or decline it.";
    if (status === "accepted") return "Slide to confirm arrival at the restaurant.";
    if (status === "arrived") return "Customer was notified. Confirm pickup when the order is handed to you.";
    if (status === "picked") return "Deliver the order to the customer.";
    if (status === "delivered") return "This order is complete.";
    return "Manage deliveries.";
}

function getDriverStatusText(status) {
    if (status === "available") return "Delivery available";
    if (status === "accepted") return "Accepted";
    if (status === "arrived") return "Arrived at restaurant";
    if (status === "picked") return "Picked up";
    if (status === "delivered") return "Delivered";
    return "Unknown";
}

function getDriverStatusClass(status) {
    if (status === "accepted" || status === "arrived" || status === "picked") {
        return "status-preparing";
    }

    if (status === "delivered") {
        return "status-ready";
    }

    return "";
}

function renderDriverActions(order) {
    const actionArea = document.getElementById("driverActionArea");
    const successMessage = document.getElementById("driverSuccessMessage");

    successMessage.classList.add("hidden");
    successMessage.textContent = "";

    if (order.status === "available") {
        actionArea.innerHTML = `
      <div class="side-by-side-actions">
        <button class="accept-green-btn" onclick="acceptDriverDelivery()">Accept</button>
        <button class="decline-red-btn" onclick="declineDriverDelivery()">Decline</button>
      </div>
    `;
    } else if (order.status === "accepted") {
        actionArea.innerHTML = `
      <div class="slider-confirm-box">
        <h3>Confirm arrival at restaurant</h3>
        <p class="small-text">Slide all the way to the right to confirm the driver has arrived. The customer will receive a notification.</p>
        <input id="arrivalSlider" class="arrival-slider" type="range" min="0" max="100" value="0" oninput="checkArrivalSlider(this.value)" />
        <div class="slider-labels">
          <span>Not arrived</span>
          <span>Arrived</span>
        </div>
      </div>
    `;
    } else if (order.status === "arrived") {
        actionArea.innerHTML = `
      <div class="action-row">
        <button class="primary-btn action-btn" onclick="confirmPickup()">Confirm Pickup</button>
      </div>
    `;
    } else if (order.status === "picked") {
        actionArea.innerHTML = `
      <div class="action-row">
        <button class="primary-btn action-btn" onclick="markDelivered()">Mark Delivered</button>
      </div>
    `;
    } else if (order.status === "delivered") {
        actionArea.innerHTML = `
      <div class="action-row">
        <button class="secondary-wide-btn" onclick="showScreen('home')">Back to Home</button>
      </div>
    `;
    }
}

function checkArrivalSlider(value) {
    if (Number(value) >= 95) {
        driverArrived();
    }
}

function acceptDriverDelivery() {
    const order = driverOrders[currentDriverOrderIndex];

    order.status = "accepted";

    document.getElementById("trackingDriverStep").className = "step completed";
    showCustomerNotification("A driver accepted your order and is heading to the restaurant.");

    renderDriverDashboard();
    showDriverMessage("Delivery accepted. Slide to confirm arrival at the restaurant.");
}

function declineDriverDelivery() {
    driverOrders.splice(currentDriverOrderIndex, 1);

    if (currentDriverOrderIndex >= driverOrders.length) {
        currentDriverOrderIndex = Math.max(0, driverOrders.length - 1);
    }

    showCustomerNotification("One driver declined the request. QuickBite is still showing the order to nearby drivers.");
    renderDriverDashboard();
}

function driverArrived() {
    const order = driverOrders[currentDriverOrderIndex];

    if (order.status === "arrived") return;

    order.status = "arrived";

    document.getElementById("trackingArrivedStep").className = "step completed";
    showCustomerNotification("Your driver has arrived at the restaurant and is waiting to pick up your order.");

    renderDriverDashboard();
    showDriverMessage("Arrival confirmed. Customer has been notified.");
}

function confirmPickup() {
    const order = driverOrders[currentDriverOrderIndex];

    order.status = "picked";

    document.getElementById("trackingPickupStep").className = "step completed";
    showCustomerNotification("Your driver picked up the order and is on the way.");

    renderDriverDashboard();
    showDriverMessage("Pickup confirmed. Now deliver the order to the customer.");
}

function markDelivered() {
    const order = driverOrders[currentDriverOrderIndex];

    order.status = "delivered";

    document.getElementById("trackingDeliveredStep").className = "step completed";
    document.getElementById("trackingText").textContent = "Your order has been delivered successfully.";
    showCustomerNotification("Your order has been delivered. Enjoy your food!");

    renderDriverDashboard();
    showDriverMessage("Delivery completed successfully.");
}

function showDriverMessage(message) {
    const successMessage = document.getElementById("driverSuccessMessage");
    successMessage.textContent = message;
    successMessage.classList.remove("hidden");
}

function nextDriverOrder() {
    if (driverOrders.length === 0) return;

    currentDriverOrderIndex++;

    if (currentDriverOrderIndex >= driverOrders.length) {
        currentDriverOrderIndex = 0;
    }

    refreshDriverCard();
    renderDriverDashboard();
}

function previousDriverOrder() {
    if (driverOrders.length === 0) return;

    currentDriverOrderIndex--;

    if (currentDriverOrderIndex < 0) {
        currentDriverOrderIndex = driverOrders.length - 1;
    }

    refreshDriverCard();
    renderDriverDashboard();
}

function showDriverOrder(index) {
    if (index >= driverOrders.length) return;

    currentDriverOrderIndex = index;
    refreshDriverCard();
    renderDriverDashboard();
}

function refreshDriverCard() {
    const card = document.getElementById("driverOrderCard");
    card.classList.remove("card-refresh");

    setTimeout(() => {
        card.classList.add("card-refresh");
    }, 10);
}

function renderDriverDots() {
    const dotsContainer = document.getElementById("driverDots");
    if (!dotsContainer) return;

    dotsContainer.innerHTML = "";

    driverOrders.forEach((order, index) => {
        const dot = document.createElement("button");
        dot.className = "order-dot" + (index === currentDriverOrderIndex ? " active" : "");
        dot.onclick = function () {
            showDriverOrder(index);
        };
        dotsContainer.appendChild(dot);
    });
}

document.addEventListener("DOMContentLoaded", function () {
    renderRestaurantDashboard();
    renderDriverDashboard();
});