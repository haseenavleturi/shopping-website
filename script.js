let cartCount = 0;

function addToCart(productName) {
    cartCount++;
    document.getElementById("cartCount").innerText = cartCount;
    showNotification(`${productName} added to your cart!`);
}

function showCart() {
    showNotification(`You have ${cartCount} item(s) in your cart.`);
}

function login() {
    showNotification("Login page will be added next!");
}

function shopNow() {
    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}

function searchProduct() {
    const searchText = document.getElementById("searchInput").value.trim();
    
    if (searchText === "") {
        showNotification("Please enter a product name!");
    } else {
        showNotification(`Searching for: ${searchText}`);
    }
}

function showNotification(message) {
    const notification = document.createElement("div");
    notification.className = "notification";
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}
