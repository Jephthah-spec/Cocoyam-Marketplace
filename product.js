const productDIv = document.querySelector(".productHome");
let product = JSON.parse(localStorage.getItem("displayed_products") || "[]")
const searchBtn = document.getElementById("search-img");
const searchInput = document.querySelector(".search");
const closeSearch = document.querySelector(".close-search");
const searchCont = document.querySelector(".search-cont"); 
const toggleDiv = document.querySelector(".mobile-nav");
let saved = JSON.parse(localStorage.getItem("displayed_products") || "[]")


// Function to open search bar for mobile devices 
searchBtn.addEventListener("click", () =>{
    if (searchInput.classList.contains("hidden")) {
        searchCont.style.position = "absolute";
        searchCont.style.top = "10px";
        searchCont.style.left = "5px";
        searchCont.style.right = "7px";
        searchCont.style.width = "97%"
        searchInput.classList.remove("hidden")
        searchCont.style.transition = "transition: all 0.3s linear;"
        closeSearch.style.display = "block";
        searchBtn.style.display = "none"
    }
})
closeSearch.addEventListener("click", () =>{
    if (!searchInput.classList.contains("hidden")) {
        searchCont.style.position = "relative";
        searchCont.style.top = "0";
        searchCont.style.right = "0";
        searchCont.style.width = "fit-content";
        searchInput.classList.add("hidden");
        closeSearch.style.display = "none";
        searchInput.value = ""
        searchBtn.style.display = "block";
    }
});
// Function to toggle navbar
function toggleNav() {
    toggleDiv.classList.toggle("hide");
}
function displayProducts(product) {
    productDIv.innerHTML = ""
    product.forEach(product => {
        let prodDiv = document.createElement("div");
        prodDiv.className = "products";
        prodDiv.innerHTML = 
        `<img src = ${product.img} alt= "${product.productName}" class= "product-img"/> 
        <div class = "product-info">
            <span class="product-name">${product.productName.toUpperCase()}</span>
            <span class="product-price">₦${product.productPrice}</span>
            <button class="addCart toggleDetail" onclick='showDetails(${product.id})'>SHOW MORE DETAILS</button>

        </div>`
        productDIv.appendChild(prodDiv)
    });
    
}
displayProducts(product)

searchInput.addEventListener("input", ()=>{
    let inputValue = searchInput.value.trim().toLowerCase();

    let filterProd = saved.filter(f=> f.productName.includes(inputValue));
    displayProducts(filterProd);

    if (!inputValue == filterProd) {
        let error = document.createElement("div")
        error.className = "error";
        error.innerHTML = `
        <div class="errorContainer">
            <svg viewBox="0 0 501 313" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M344.25 125.167C378.768 125.167 406.75 97.1845 406.75 62.6667C406.75 28.149 378.768 0.166748 344.25 0.166748C309.732 0.166748 281.75 28.149 281.75 62.6667C281.75 97.1845 309.732 125.167 344.25 125.167Z" fill="#37474F"/>
<path d="M156.75 125.167C191.268 125.167 219.25 97.1845 219.25 62.6667C219.25 28.149 191.268 0.166748 156.75 0.166748C122.232 0.166748 94.25 28.149 94.25 62.6667C94.25 97.1845 122.232 125.167 156.75 125.167Z" fill="#37474F"/>
<path d="M486.957 156.417L327.582 187.667H174.457L15.082 156.417L59.8737 74.1252C71.332 54.3335 92.1654 41.8335 115.082 41.8335H387.999C410.915 41.8335 431.749 54.3335 443.207 74.1252L486.957 156.417Z" fill="#37474F"/>
<path d="M396.335 312.667C453.864 312.667 500.501 266.03 500.501 208.5C500.501 150.971 453.864 104.333 396.335 104.333C338.805 104.333 292.168 150.971 292.168 208.5C292.168 266.03 338.805 312.667 396.335 312.667Z" fill="#37474F"/>
<path d="M104.667 312.667C162.196 312.667 208.833 266.03 208.833 208.5C208.833 150.971 162.196 104.333 104.667 104.333C47.137 104.333 0.5 150.971 0.5 208.5C0.5 266.03 47.137 312.667 104.667 312.667Z" fill="#37474F"/>
<path d="M250.501 239.75C279.266 239.75 302.585 216.432 302.585 187.667C302.585 158.902 279.266 135.583 250.501 135.583C221.736 135.583 198.418 158.902 198.418 187.667C198.418 216.432 221.736 239.75 250.501 239.75Z" fill="#37474F"/>
</svg>
<svg  viewBox="0 0 147 147" fill="none" xmlns="http://www.w3.org/2000/svg" id="first">
<path d="M73.6667 146.417C113.937 146.417 146.583 113.771 146.583 73.4999C146.583 33.2292 113.937 0.583252 73.6667 0.583252C33.3959 0.583252 0.75 33.2292 0.75 73.4999C0.75 113.771 33.3959 146.417 73.6667 146.417Z" fill="#dadadaff"/>
</svg>
<svg  viewBox="0 0 147 147" fill="none" xmlns="http://www.w3.org/2000/svg" id="second">
<path d="M73.6667 146.417C113.937 146.417 146.583 113.771 146.583 73.4999C146.583 33.2292 113.937 0.583252 73.6667 0.583252C33.3959 0.583252 0.75 33.2292 0.75 73.4999C0.75 113.771 33.3959 146.417 73.6667 146.417Z" fill="#dadadaff"/>
</svg>

            <h2>No matching product found</h2>
        `
        productDIv.appendChild(error)
    }
})

function showCartNum() {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]")
    const amt = cart.length
   document.querySelectorAll(".cart-num").forEach(li => {
        li.textContent = amt
    });
}
showCartNum()

function showDetails(productId) {
    let displayed = JSON.parse(localStorage.getItem("displayed_products") || "[]")
    let cart = JSON.parse(localStorage.getItem("cart") || "[]")

    let search = cart.find(f=> f.id === productId)

    if (search) {
        alert("Item added to cart already");
        return false;
    }

    let find = displayed.find(f=> f.id === productId);
    let biggerDiv = document.createElement("div")
    biggerDiv.className = "showMore"
    biggerDiv.innerHTML = `
    <img src = ${find.img} alt="${find.productName}" />
    <div class="showDesc">
    <span class= "showh2">${find.productName.toUpperCase()}</span>
    <span>₦${find.productPrice}</span>
    <span>From Farmer ${find.farmer}</span>
    <div class ="descrip">
        <span>About this product</span>
        <p>${find.productDesc}</p>
    </div>
    <div class="showbtns">
        <button class="addCart" onclick='addToCart(${find.id})'>ADD TO CART</button>
        <button class="addCart rem" onclick='removeBigDiv()'>BACK TO PRODUCT PAGE</button>
        </div>
    </div>
    `

    productDIv.appendChild(biggerDiv)
 
}
function disableShow(productId) {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]")

    let search = cart.find(f=> f.id === productId)

    if (search) {
        alert("Item added to cart already");
        document.getElementById("addcart").textContent = "ADDED TO CART"
        return false;
    }
}
disableShow()


function removeBigDiv() {
    document.querySelector(".showMore").style.display = "none"
    window.location.reload()
 }

 function addToCart(productId) {
    let displayed = JSON.parse(localStorage.getItem("displayed_products") || "[]")
    let cart = JSON.parse(localStorage.getItem("cart") || "[]")

    let find = displayed.find(f=> f.id === productId);
    cart.push(find);

    localStorage.setItem("cart", JSON.stringify(cart))
    alert(`${find.productName} has been successfully added to your cart`)
    window.location.reload()
}

    let displayed = JSON.parse(localStorage.getItem("displayed_products") || "[]")

    if (displayed.length < 1) {
        let error = document.createElement("div")
        error.className = "error";
        error.innerHTML = `
        <div class="errorContainer">
            <svg viewBox="0 0 501 313" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M344.25 125.167C378.768 125.167 406.75 97.1845 406.75 62.6667C406.75 28.149 378.768 0.166748 344.25 0.166748C309.732 0.166748 281.75 28.149 281.75 62.6667C281.75 97.1845 309.732 125.167 344.25 125.167Z" fill="#37474F"/>
<path d="M156.75 125.167C191.268 125.167 219.25 97.1845 219.25 62.6667C219.25 28.149 191.268 0.166748 156.75 0.166748C122.232 0.166748 94.25 28.149 94.25 62.6667C94.25 97.1845 122.232 125.167 156.75 125.167Z" fill="#37474F"/>
<path d="M486.957 156.417L327.582 187.667H174.457L15.082 156.417L59.8737 74.1252C71.332 54.3335 92.1654 41.8335 115.082 41.8335H387.999C410.915 41.8335 431.749 54.3335 443.207 74.1252L486.957 156.417Z" fill="#37474F"/>
<path d="M396.335 312.667C453.864 312.667 500.501 266.03 500.501 208.5C500.501 150.971 453.864 104.333 396.335 104.333C338.805 104.333 292.168 150.971 292.168 208.5C292.168 266.03 338.805 312.667 396.335 312.667Z" fill="#37474F"/>
<path d="M104.667 312.667C162.196 312.667 208.833 266.03 208.833 208.5C208.833 150.971 162.196 104.333 104.667 104.333C47.137 104.333 0.5 150.971 0.5 208.5C0.5 266.03 47.137 312.667 104.667 312.667Z" fill="#37474F"/>
<path d="M250.501 239.75C279.266 239.75 302.585 216.432 302.585 187.667C302.585 158.902 279.266 135.583 250.501 135.583C221.736 135.583 198.418 158.902 198.418 187.667C198.418 216.432 221.736 239.75 250.501 239.75Z" fill="#37474F"/>
</svg>
<svg  viewBox="0 0 147 147" fill="none" xmlns="http://www.w3.org/2000/svg" id="first">
<path d="M73.6667 146.417C113.937 146.417 146.583 113.771 146.583 73.4999C146.583 33.2292 113.937 0.583252 73.6667 0.583252C33.3959 0.583252 0.75 33.2292 0.75 73.4999C0.75 113.771 33.3959 146.417 73.6667 146.417Z" fill="#dadadaff"/>
</svg>
<svg  viewBox="0 0 147 147" fill="none" xmlns="http://www.w3.org/2000/svg" id="second">
<path d="M73.6667 146.417C113.937 146.417 146.583 113.771 146.583 73.4999C146.583 33.2292 113.937 0.583252 73.6667 0.583252C33.3959 0.583252 0.75 33.2292 0.75 73.4999C0.75 113.771 33.3959 146.417 73.6667 146.417Z" fill="#dadadaff"/>
</svg>

            <h2>No product available.</h2>
        `
        productDIv.appendChild(error)
    }