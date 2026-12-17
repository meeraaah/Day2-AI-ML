// Printify Shopping Cart

let cart = JSON.parse(localStorage.getItem("printifyCart")) || [];

const cartLink = document.querySelector("#cart-link");

// Update cart count
function updateCartCount() {
    if (cartLink) {
        cartLink.textContent = `🛒 Cart (${cart.length})`;
    }
}

// Add products to cart
const buttons = document.querySelectorAll(".product button");

buttons.forEach(button => {
    button.addEventListener("click", function () {

        const product = this.parentElement;
        const name = product.querySelector("h3").textContent;
        const priceText = product.querySelector("p").textContent;
        const price = Number(priceText.match(/\d+/)[0]);

        cart.push({
            name: name,
            price: price
        });

        localStorage.setItem("printifyCart", JSON.stringify(cart));

        updateCartCount();

        alert(name + " added to your cart!");
    });
});

// Display Shopping Cart Page

function displayCart() {

    const cartItems = document.getElementById("cart-items");
    const totalPrice = document.getElementById("total-price");

    if (!cartItems || !totalPrice) return;

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<h3>Your cart is empty!</h3>";
        totalPrice.textContent = "0";
        return;
    }

    cart.forEach((item, index) => {

        total += item.price;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <h3>${item.name}</h3>
                    <p>Price: ₹${item.price}</p>
                </div>

                <div>
                    <button onclick="removeItem(${index})" class="remove-btn">
                        Remove
                    </button>
                </div>
            </div>
        `;
    });

    totalPrice.textContent = total;
}

// Remove product
function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem("printifyCart", JSON.stringify(cart));

    updateCartCount();
    displayCart();
}

// Load cart page
displayCart();