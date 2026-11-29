
// AgroFarm Product Page JavaScript

const CART_KEY = "agroCart";

// GET CART FROM LOCAL STORAGE
function readCart() {
    try {
        const saved = JSON.parse(localStorage.getItem(CART_KEY));
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        console.error("Cart error:", error);
        return [];
    }
}

// SAVE CART
function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// FORMAT NAIRA
function money(value) {
    return "₦" + Number(value).toLocaleString("en-NG");
}

// GET TOTAL CART QUANTITY
function getTotalCartQuantity() {
    return readCart().reduce(
        (sum, item) => sum + Number(item.quantity || 0), 0
    );
}

// UPDATE CART COUNTER
function updateCartCount() {
    const count = getTotalCartQuantity();

    document.querySelectorAll(".cart-count").forEach(element => {
        element.textContent = count;
    });

    const modalCount = document.getElementById("modalCount");

    if (modalCount) {
        modalCount.textContent = count;
    }

    return count;
}

// CHANGE PRODUCT QUANTITY
function changeProductQuantity(button, change) {
    const card = button.closest(".product-card");

    if (!card) return;

    const quantityElement =
        card.querySelector(".product-quantity");

    const current = Number(quantityElement.textContent) || 1;

    quantityElement.textContent =
        Math.max(1, current + change);
}

// ADD PRODUCT TO CART
function addProductToCart(card) {

    const name = card.querySelector("h3").textContent.trim();

    const price = Number(card.dataset.price);

    const quantity = Math.max(
        1,
        Number(card.querySelector(".product-quantity").textContent) || 1
    );

    const image = card.querySelector("img").getAttribute("src");

    const cart = readCart();

    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity =
            Number(existing.quantity || 0) + quantity;
    } else {
        cart.push({
            name,
            price,
            quantity,
            image
        });
    }

    saveCart(cart);

    document.getElementById("modalProduct").textContent =
        `${name} × ${quantity} (${money(price * quantity)})`;

    updateCartCount();

    openCartModal();
}

// OPEN CART MODAL
function openCartModal() {

    const modal = document.getElementById("cartModal");

    modal.classList.add("active");

    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");
}

// CLOSE CART MODAL
function closeCartModal() {

    const modal = document.getElementById("cartModal");

    modal.classList.remove("active");

    modal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");
}

// PRODUCT DETAILS MODAL
function openDetailsModal(card) {

    const modal = document.getElementById("detailsModal");

    const image = card.querySelector("img");

    document.getElementById("detailsImage").src = image.src;

    document.getElementById("detailsImage").alt = image.alt;

    document.getElementById("detailsCategory").textContent =
        card.querySelector(".product-category").textContent;

    document.getElementById("detailsTitle").textContent =
        card.querySelector("h3").textContent;

    document.getElementById("detailsDescription").textContent =
        card.querySelector(".product-description").textContent;

    document.getElementById("detailsPrice").textContent =
        money(card.dataset.price);

    document.getElementById("detailsAddToCart").onclick = () => {
        addProductToCart(card);
        closeDetailsModal();
    };

    modal.classList.add("active");

    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");
}

// CLOSE DETAILS MODAL
function closeDetailsModal() {

    const modal = document.getElementById("detailsModal");

    modal.classList.remove("active");

    modal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");
}

// SEARCH, CATEGORY FILTER AND PRICE SORT
function filterAndSortProducts() {

    const searchTerm =
        document.getElementById("productSearch").value
        .trim().toLowerCase();

    const category =
        document.getElementById("categoryFilter").value;

    const sort =
        document.getElementById("priceSort").value;

    const grid = document.getElementById("productsGrid");

    const cards = Array.from(
        grid.querySelectorAll(".product-card")
    );

    cards.forEach(card => {

        const text = card.textContent.toLowerCase();

        const matchesSearch = text.includes(searchTerm);

        const matchesCategory =
            category === "all" ||
            card.dataset.category === category;

        card.hidden = !(matchesSearch && matchesCategory);
    });

    const sorted = [...cards].sort((a, b) => {

        if (sort === "low-high") {
            return Number(a.dataset.price) - Number(b.dataset.price);
        }

        if (sort === "high-low") {
            return Number(b.dataset.price) - Number(a.dataset.price);
        }

        if (sort === "name") {
            return a.querySelector("h3").textContent.localeCompare(
                b.querySelector("h3").textContent
            );
        }

        return cards.indexOf(a) - cards.indexOf(b);
    });

    sorted.forEach(card => grid.appendChild(card));

    const visibleCount =
        cards.filter(card => !card.hidden).length;

    document.getElementById("resultsCount").textContent =
        `Showing ${visibleCount} ${visibleCount === 1 ? "product" : "products"}`;

    document.getElementById("noProducts").hidden =
        visibleCount !== 0;
}

// INITIALIZE EVERYTHING
document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll(".product-card").forEach(card => {

        card.querySelector(".quantity-minus").addEventListener(
            "click",
            event => changeProductQuantity(event.currentTarget, -1)
        );

        card.querySelector(".quantity-plus").addEventListener(
            "click",
            event => changeProductQuantity(event.currentTarget, 1)
        );

        card.querySelector(".cart-btn").addEventListener(
            "click",
            () => addProductToCart(card)
        );

        card.querySelector(".details-btn").addEventListener(
            "click",
            () => openDetailsModal(card)
        );

    });

    document.getElementById("productSearch")
        .addEventListener("input", filterAndSortProducts);

    document.getElementById("categoryFilter")
        .addEventListener("change", filterAndSortProducts);

    document.getElementById("priceSort")
        .addEventListener("change", filterAndSortProducts);

    document.getElementById("closeCartModal")
        .addEventListener("click", closeCartModal);

    document.getElementById("continueShopping")
        .addEventListener("click", closeCartModal);

    document.getElementById("closeDetailsModal")
        .addEventListener("click", closeDetailsModal);

    document.getElementById("cartModal")
        .addEventListener("click", event => {
            if (event.target.id === "cartModal") {
                closeCartModal();
            }
        });

    document.getElementById("detailsModal")
        .addEventListener("click", event => {
            if (event.target.id === "detailsModal") {
                closeDetailsModal();
            }
        });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeCartModal();
            closeDetailsModal();
        }
    });

    updateCartCount();

    filterAndSortProducts();

});

// BACKWARD COMPATIBILITY
window.changeProductQuantity = changeProductQuantity;

window.addToCart = button => {
    const card = button.closest(".product-card");

    if (card) addProductToCart(card);
};

window.closeCartModal = closeCartModal;
