const products = [
    { name: "Denim Jacket", price: 899, cat: "Men", icon: "🧥" },
    { name: "Formal Shirt", price: 549, cat: "Men", icon: "👔" },
    { name: "Silk Saree", price: 1499, cat: "Women", icon: "🥻" },
    { name: "Summer Dress", price: 799, cat: "Women", icon: "👗" },
    { name: "Graphic Tee", price: 349, cat: "Kids", icon: "👕" },
    { name: "Kids Shorts", price: 299, cat: "Kids", icon: "🩳" }
];

let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (!Array.isArray(cart)) cart = [];
} catch (e) {
    cart = [];
}

const productBox = document.getElementById("products");
const cartList = document.getElementById("cart");
const totalText = document.getElementById("total");

// Display products
function showProducts(category) {
    productBox.innerHTML = "";

    products
        .filter(p => category === "All" || p.cat === category)
        .forEach(p => {

            const figure = document.createElement("figure");

            figure.innerHTML = `
                <div class="picture">${p.icon}</div>

                <figcaption>
                    <strong>${p.name}</strong><br>
                    ₹${p.price}
                </figcaption>

                <select aria-label="Select size">
                    <option>S</option>
                    <option selected>M</option>
                    <option>L</option>
                    <option>XL</option>
                </select>

                <button>Add to Cart</button>
            `;

            figure.querySelector("button")
                .addEventListener("click", () => {

                    const size =
                        figure.querySelector("select").value;

                    cart.push({
                        name: p.name,
                        price: p.price,
                        size: size
                    });

                    updateCart();
                });

            productBox.appendChild(figure);
        });
}

// Update shopping cart
function updateCart() {
    cartList.innerHTML = "";

    cart.forEach((item, index) => {

        const li = document.createElement("li");

        li.textContent =
            `${item.name} (${item.size}) - ₹${item.price}`;

        const remove = document.createElement("button");

        remove.textContent = "X";

        remove.addEventListener("click", () => {
            cart.splice(index, 1);
            updateCart();
        });

        li.appendChild(remove);
        cartList.appendChild(li);
    });

    if (cart.length === 0) {
        cartList.innerHTML = "<li>Cart is empty</li>";
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price, 0
    );

    totalText.textContent = total;

    localStorage.setItem("cart", JSON.stringify(cart));
}

// Category filters
document.querySelectorAll("#filters button")
    .forEach(btn => {

        btn.addEventListener("click", () => {

            document.querySelector("#filters .active")
                .classList.remove("active");

            btn.classList.add("active");

            showProducts(btn.dataset.cat);
        });
    });

// Clear cart
document.getElementById("clear")
    .addEventListener("click", () => {

        cart = [];
        updateCart();
    });

// Initial display
showProducts("All");
updateCart();
