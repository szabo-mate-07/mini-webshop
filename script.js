const productsGrid = document.getElementById("productsGrid");
let products = []
const navbar = document.querySelector("header")

window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
});

fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(data => {
        console.log(data)
        products = data;
        displayProducts(products)
    });


function displayProducts(data) {
    data.forEach(element => {
        let card = document.createElement("div")

        card.classList.add(
            "bg-white/10",
            "backdrop-blur-md",
            "rounded-xl",
            "p-4",
            "text-white",
            "shadow-lg",
            "flex",
            "flex-col",
            "gap-4"
        )

        let title = document.createElement("h3")
        let img = document.createElement("img")
        let desc = document.createElement("p")

        title.classList.add("poppins")
        title.textContent = element.title

        img.src = element.image
        img.classList.add("w-full", "h-64", "object-contain")

        desc.textContent = element.description
        desc.classList.add("raleway")



        card.appendChild(img)
        card.appendChild(title)
        card.appendChild(desc)

        productsGrid.appendChild(card)

    });
}