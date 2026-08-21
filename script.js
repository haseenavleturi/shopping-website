let cartCount = 0;

function addToCart(productName) {
    cartCount++;

    document.getElementById("cartCount").innerText = cartCount;

    alert(productName + " added to your cart!");
}

function showCart() {
    alert("You have " + cartCount + " item(s) in your cart.");
}

function login() {
    alert("Login page will be added next!");
}

function shopNow() {
    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}

function searchProduct() {
    let searchText = document
        .getElementById("searchInput")
        .value;

    if (searchText === "") {
        alert("Please enter a product name!");
    } else {
        alert("Searching for: " + searchText);
    }
}