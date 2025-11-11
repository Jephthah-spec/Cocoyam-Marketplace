const searchBtn = document.getElementById("search-img");
const searchInput = document.querySelector(".search");
const closeSearch = document.querySelector(".close-search");
const searchCont = document.querySelector(".search-cont"); 
const toggleDiv = document.querySelector(".mobile-nav");
const cartBody = document.getElementById("cart-body");
let savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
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


let num = JSON.parse(localStorage.getItem("num")) || {};

function displayCart(prod) {
    cartBody.innerHTML = ""
    prod.forEach(good => {
        const qty = num[good.id] || 1;
        if (!num[good.id]) {
            num[good.id] = 1
            localStorage.setItem("num", JSON.stringify(num))
        }

        let div = document.createElement("div");
        div.className = "cart_item cart-butn";
        div.innerHTML = `<img src = "${good.img}" alt= "${good.productName}"/>
        <div class = "item-desc">
            <h3>${good.productName.toUpperCase()}</h3>
            <span>₦${good.productPrice}</span>
            <span id="good-desc">${good.productDesc}</span>
            <div class="increase">
                <button onclick="updateCart(${good.id}, -1)" class="cart-butn">-</button>
                <span id="qty-${good.id}">${qty}</span>
                <button onclick= "updateCart(${good.id}, 1)" class="cart-butn">+</button>
            </div>
                <div class="amt-${good.id} amt" >Total Amount: ₦${qty * good.productPrice}</div>
                <div class="ord-rem-btn">
                    <button id="pay" onclick="pay(${good.id})" class="cart-butn">ORDER NOW</button>
                    <button id="remCart" class= "cart-butn" onclick="remCart(${good.id})">REMOVE</button>
                </div>
        </div>`
        cartBody.appendChild(div);
    }); 
}

displayCart(savedCart)

function pay(productId) {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]")
    let find = cart.find(f=> f.id === productId);
       let div = document.createElement("div");
       div.className = "payment"
       div.innerHTML = 
       `<span id= 'remPay' onclick="remPay()"><i class="fas fa-times"></i></span>
       <div class="pay-cont">
            <label for="address">Delivery Address</label>
            <input type="text" id="address" required />

            <label for="custname">Full Name</label>
            <input type="text" id="full-name" required />

            <label for="phonenum">Phone number</label>
            <input type="number" id="phone-num" required />

            <span class="pay-h3">Pay With Your Card</span>

            <label for="cardnum">Card Number</label>
            <input type="number" id="card-num" required />

            <label for="cardname">Card Name</label>
            <input type="text" id="card-name" required />

            <label for="amount" class="amt-${find.id}">Total Amount: ₦${num[find.id] * find.productPrice}</label>
            <input type="number" id="amount" required />

            <button id="pay-btn" class="login-btn" onclick= "order(${find.id})">Place Order</button>
        </div>
       `
       cartBody.appendChild(div)
       const btns = document.querySelectorAll(".cart-butn");
       btns.forEach(btn=>{
        btn.disabled = true;
        btn.style.opacity = "0.4"
        btn.style.cursor = "not-allowed"
       })
}
function remPay() {
    document.querySelector(".payment").style.display = "none"
    window.location.reload()
}
function remCart(productId) {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]")
    const conf = confirm("Are you sure you want to remove item. Action can't be reversed")

    if (conf) {
        cart = cart.filter(f=> f.id !== productId)
        localStorage.setItem("cart", JSON.stringify(cart))
            window.location.reload()
    }else{
        return false;
    }
}


function updateCart(id, change) {

    if (num[id] < 1) {
        num[id] = 1
        return
    }
    num[id] += change


    const selec = savedCart.find(f=> f.id === id)
    localStorage.setItem("num", JSON.stringify(num))
    document.getElementById(`qty-${id}`).textContent = num[id];

    const totalAmt = document.querySelectorAll(`.amt-${id}`)

    totalAmt.forEach(f=>{
        f.textContent = `Total Amount: ₦${num[id] * selec.productPrice}`;
})
window.location.reload()
}

function order (productId){
    let ordered = JSON.parse(localStorage.getItem("orders") || "[]")
    let cart = JSON.parse(localStorage.getItem("cart") || "[]")
    const address = document.getElementById("address").value.trim();
    const FullName = document.getElementById("full-name").value.trim();
    const phoneNum = parseFloat(document.getElementById("phone-num").value);
    const cardNum = parseFloat(document.getElementById("card-num").value);
    const cardName = document.getElementById("card-name").value.trim();
    const amount = parseFloat(document.getElementById("amount").value);
    let quantityOrdered = num[productId]

    if (!address || !FullName || !phoneNum || !cardNum || !cardName || !amount ) {
        alert("Please fill in all details to get yout delivery.")
    }

    let find = cart.find(f=> f.id === productId)
    if (amount !== quantityOrdered * find.productPrice) {
        alert("You must pay for the quantity you ordered for")
        document.getElementById("amount").style.boxShadow = "0 0 7px red"
        document.getElementById("amount").style.border = "1px solid red"
        return false;
    }

    ordered.push({prodName: find.productName, prodImg: find.img, id: Date.now(), address: address, phoneNumber: phoneNum, fullName: FullName, cardNumber: cardNum, cardName: cardName, amountPaid: amount, quantityOrdered: quantityOrdered})
    
    let agree = confirm(`${FullName} are you sure you want to complete this purchase?`)

    if (agree) {
    cart = cart.filter(f=> f.id !== productId)

    localStorage.setItem("cart", JSON.stringify(cart))
    localStorage.setItem("orders", JSON.stringify(ordered))
    alert("Purchase Completed. Await Delivery")

    window.location.reload()
    document.getElementById("address").value = ""
    document.getElementById("full-name").value = ""
    document.getElementById("phone-num").value =""
    document.getElementById("card-num").value =""
    document.getElementById("card-name").value =""
    document.getElementById("amount").value =""
    }
    else{
        return false;
    }
}

searchInput.addEventListener("input", ()=>{
    let inputValue = searchInput.value.trim().toLowerCase();

    let filterProd = savedCart.filter(f=> f.productName.includes(inputValue));
    displayCart(filterProd);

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

            <h2>No item in your cart matches</h2>
        `
        cartBody.appendChild(error)
    }
})
if (savedCart.length < 1) {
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

        <h2>No item added yet to your cart</h2>
    `
    cartBody.appendChild(error)
}