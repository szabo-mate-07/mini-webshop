const productsGrid = document.getElementById("productsGrid");
const navbar = document.querySelector("header");
const categoryFilter = document.getElementById("categoryFilter");
const searchInput = document.getElementById("searchInput");


const cartToggle = document.getElementById("cartToggle");
const cartClose = document.getElementById("cartClose");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItemsEl = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartBadge = document.getElementById("cartBadge");
const cartTotalEl = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");


const backToTopBtn = document.getElementById("backToTop");

let products = [];

let cart = {};


window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
    backToTopBtn.classList.toggle("visible", window.scrollY > 300);
}, { passive: true });

backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});


const navLinks = document.querySelectorAll("#nav a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
    });
});

const sections = ["products", "contactUs"].map(id => document.getElementById(id));

window.addEventListener("scroll", () => {
    let current = null;
    sections.forEach(section => {
        if (section && window.scrollY >= section.offsetTop - 120) {
            current = section.id;
        }
    });
    navLinks.forEach(link => {
        const href = link.getAttribute("href").replace("#", "");
        link.classList.toggle("active", href === current);
    });
}, { passive: true });


function openCart() {
    cartDrawer.classList.add("open");
    cartOverlay.classList.add("visible");
    document.body.classList.add("cart-open");
}

function closeCart() {
    cartDrawer.classList.remove("open");
    cartOverlay.classList.remove("visible");
    document.body.classList.remove("cart-open");
}

cartToggle.addEventListener("click", () => {
    cartDrawer.classList.contains("open") ? closeCart() : openCart();
});
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);


function addToCart(product, btn) {
    if (cart[product.id]) {
        cart[product.id].qty += 1;
    } else {
        cart[product.id] = { product, qty: 1 };
    }
    renderCart();

    btn.textContent = "✓ Hozzáadva!";
    btn.classList.add("added");
    setTimeout(() => {
        btn.textContent = "🛒 Kosárba";
        btn.classList.remove("added");
    }, 1500);

    
    cartBadge.classList.remove("pop");
    void cartBadge.offsetWidth; // reflow
    cartBadge.classList.add("pop");
}

function removeFromCart(id) {
    delete cart[id];
    renderCart();
}

function changeQty(id, delta) {
    if (!cart[id]) return;
    cart[id].qty += delta;
    if (cart[id].qty <= 0) delete cart[id];
    renderCart();
}

function renderCart() {
    const entries = Object.values(cart);
    const totalQty = entries.reduce((s, e) => s + e.qty, 0);
    const totalPrice = entries.reduce((s, e) => s + e.product.price * e.qty, 0);

    
    if (totalQty > 0) {
        cartBadge.textContent = totalQty;
        cartBadge.classList.remove("hidden");
    } else {
        cartBadge.classList.add("hidden");
    }

    
    cartTotalEl.textContent = `$${totalPrice.toFixed(2)}`;

    
    checkoutBtn.disabled = entries.length === 0;

    
    cartItemsEl.innerHTML = "";

    if (entries.length === 0) {
        cartItemsEl.appendChild(cartEmpty);
        cartEmpty.style.display = "";
        return;
    }

    entries.forEach(({ product, qty }) => {
        const item = document.createElement("div");
        item.classList.add("cart-item");

        const img = document.createElement("img");
        img.src = product.image;
        img.alt = product.title;
        img.classList.add("cart-item-img");

        const info = document.createElement("div");
        info.classList.add("cart-item-info");

        const name = document.createElement("p");
        name.classList.add("cart-item-name", "poppins");
        name.textContent = product.title;

        const priceEl = document.createElement("p");
        priceEl.classList.add("cart-item-price", "raleway");
        priceEl.textContent = `$${(product.price * qty).toFixed(2)}`;

        const qtyRow = document.createElement("div");
        qtyRow.classList.add("cart-item-qty-row");

        const minusBtn = document.createElement("button");
        minusBtn.textContent = "−";
        minusBtn.classList.add("qty-btn");
        minusBtn.addEventListener("click", () => changeQty(product.id, -1));

        const qtyDisplay = document.createElement("span");
        qtyDisplay.textContent = qty;
        qtyDisplay.classList.add("qty-display");

        const plusBtn = document.createElement("button");
        plusBtn.textContent = "+";
        plusBtn.classList.add("qty-btn");
        plusBtn.addEventListener("click", () => changeQty(product.id, 1));

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "🗑";
        removeBtn.classList.add("remove-btn");
        removeBtn.addEventListener("click", () => removeFromCart(product.id));

        qtyRow.appendChild(minusBtn);
        qtyRow.appendChild(qtyDisplay);
        qtyRow.appendChild(plusBtn);
        qtyRow.appendChild(removeBtn);

        info.appendChild(name);
        info.appendChild(priceEl);
        info.appendChild(qtyRow);

        item.appendChild(img);
        item.appendChild(info);
        cartItemsEl.appendChild(item);
    });
}

checkoutBtn.addEventListener("click", () => {
    alert("Köszönjük a rendelést! 🎉");
    cart = {};
    renderCart();
    closeCart();
});



fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(data => {
        products = data;
        displayProducts(products);
        populateCategories(products);
    });

function displayProducts(data) {
    productsGrid.innerHTML = "";

    data.forEach(element => {
        const card = document.createElement("div");
        const title = document.createElement("h3");
        const img = document.createElement("img");
        const desc = document.createElement("p");
        const price = document.createElement("p");
        const addToCartBtn = document.createElement("button");

        card.classList.add(
            "bg-black/40", "backdrop-blur-md", "rounded-2xl",
            "p-4", "text-white", "shadow-xl", "flex", "flex-col",
            "gap-4", "hover:scale-[1.02]", "transition"
        );

        title.classList.add("poppins", "text-lg", "font-semibold");
        title.textContent = element.title;

        img.src = element.image;
        img.classList.add("w-full", "h-64", "object-contain");

        desc.textContent = element.description;
        desc.classList.add("raleway", "text-sm", "text-gray-300", "flex-1");

        price.textContent = `$${element.price}`;
        price.classList.add("text-xl", "font-bold", "text-blue-300");

        addToCartBtn.textContent = "🛒 Kosárba";
        addToCartBtn.classList.add("add-to-cart-btn");
        addToCartBtn.addEventListener("click", () => addToCart(element, addToCartBtn));

        card.appendChild(img);
        card.appendChild(title);
        card.appendChild(desc);
        card.appendChild(price);
        card.appendChild(addToCartBtn);
        productsGrid.appendChild(card);
    });
    if (productsGrid.innerHTML == "") {
        const div = document.createElement("div")
        const h4 = document.createElement("h4")
        h4.textContent = "Nincs ilyen termék!"
        div.classList.add("text-center", "text-3xl", "col-span-3", "poppins")
        div.appendChild(h4)
        
        productsGrid.appendChild(div)
    }
}

function populateCategories(data) {
    const categories = [...new Set(data.map(p => p.category))];
    categories.forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
}

function filterProducts() {
    const selectedCategory = categoryFilter.value;
    const searchValue = searchInput.value.toLowerCase();
    const filtered = products.filter(p =>
        (selectedCategory === "all" || p.category === selectedCategory) &&
        p.title.toLowerCase().includes(searchValue)
    );
    displayProducts(filtered);
}

categoryFilter.addEventListener("change", filterProducts);
searchInput.addEventListener("input", filterProducts);


const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector("button[type='submit']");
        btn.textContent = "✓ Elküldve!";
        btn.disabled = true;
        btn.classList.add("sent");
        setTimeout(() => {
            contactForm.reset();
            btn.textContent = "Üzenet küldése";
            btn.disabled = false;
            btn.classList.remove("sent");
        }, 3000);
    });
}
