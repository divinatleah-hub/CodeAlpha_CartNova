
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let products = [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
    const countElement = document.getElementById("cart-count");

    if (countElement) {
        countElement.textContent = cart.reduce(
            (total, item) => total + Number(item.quantity || 0),
            0
        );
    }
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

async function loadProducts() {
    const productList = document.getElementById("product-list");

    if (!productList) return;

    productList.innerHTML = "<p>Loading products...</p>";

    try {
        const response = await fetch("/api/products");

        if (!response.ok) {
            throw new Error("Unable to load products");
        }

        products = await response.json();

        const searchBox = document.getElementById("search-box");

        if (searchBox) {
            searchBox.addEventListener("keydown", function(event) {
                if (event.key === "Enter") {
                    event.preventDefault();
                    searchProducts(this.value, true);
                }
            });
        }

        searchProducts(searchBox ? searchBox.value : "");

    } catch (error) {
        productList.innerHTML =
            "<p>Products could not be loaded. Please try again.</p>";

        console.error("Product loading error:", error);
    }
}

function displayProducts(productData) {
    const productList = document.getElementById("product-list");

    if (!productList) return;

    if (!productData || productData.length === 0) {
        productList.innerHTML = `
            <div class="empty-results">
                <h3>No products found!</h3>
                <p>Try searching with another product name or category.</p>
            </div>
        `;
        return;
    }

    productList.innerHTML = productData.map(function(product) {
        return `
            <div class="product-card">
                <div class="product-image">
                    <img
                        src="${escapeHTML(product.imageUrl)}"
                        alt="${escapeHTML(product.name)}"
                        style="width:100%; height:150px; object-fit:contain;"
                        onerror="this.style.display='none';"
                    >
                </div>

                <h3>${escapeHTML(product.name)}</h3>
                <p>${escapeHTML(product.description || "")}</p>
                <div class="price">₹${Number(product.price)}</div>

                <button
                    class="add-btn"
                    onclick="addToCart(${Number(product.id)})">
                    Add to Cart
                </button>
            </div>
        `;
    }).join("");
}

function searchProducts(searchText, shouldScroll = false) {
    const searchValue = String(searchText || "")
        .toLowerCase()
        .trim();

    const filteredProducts = products.filter(function(product) {
        const name = String(product.name || "").toLowerCase();
        const category = String(product.category || "").toLowerCase();
        const description = String(product.description || "").toLowerCase();

        return name.includes(searchValue) ||
               category.includes(searchValue) ||
               description.includes(searchValue);
    });

    displayProducts(filteredProducts);

    if (shouldScroll && searchValue !== "") {
        const productSection = document.getElementById("products");
        const productList = document.getElementById("product-list");

        const target = productSection || productList;

        if (target) {
            setTimeout(function() {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }, 100);
        }
    }
}

function addToCart(productId) {
    const product = products.find(function(item) {
        return Number(item.id) === Number(productId);
    });

    if (!product) {
        alert("Product not found!");
        return;
    }

    const existingProduct = cart.find(function(item) {
        return Number(item.id) === Number(productId);
    });

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: Number(product.price),
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();

    alert(product.name + " added to your cart!");
}

function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const cartSummary = document.getElementById("cart-summary");

    if (!cartItems || !cartSummary) return;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty!</h2>
                <p>Add some products to get started.</p>
                <a href="/" class="continue-btn">Continue Shopping</a>
            </div>
        `;

        cartSummary.innerHTML = "";
        updateCartCount();
        return;
    }

    let total = 0;

    cartItems.innerHTML = cart.map(function(item, index) {
        const subtotal = Number(item.price) * Number(item.quantity);
        total += subtotal;

        return `
            <div class="cart-item">
                <div>
                    <h3>${escapeHTML(item.name)}</h3>
                    <p>Price: ₹${Number(item.price)}</p>
                    <p>Subtotal: ₹${subtotal}</p>
                </div>

                <div class="quantity-controls">
                    <button onclick="changeQuantity(${index}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                </div>

                <button
                    class="remove-btn"
                    onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
        `;
    }).join("");

    cartSummary.innerHTML = `
        <h2>Total: ₹${total}</h2>
        <a href="/" class="continue-btn">Continue Shopping</a>
    `;

    updateCartCount();
}

function changeQuantity(index, change) {
    if (!cart[index]) return;

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    updateCartCount();
    displayCart();
}

function removeItem(index) {
    if (index < 0 || index >= cart.length) return;

    cart.splice(index, 1);

    saveCart();
    updateCartCount();
    displayCart();
}

updateCartCount();
loadProducts();
displayCart();
