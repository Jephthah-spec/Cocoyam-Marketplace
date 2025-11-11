const toggleDiv = document.querySelector(".mobile-nav");

function registeredAdmin() {
    let Admin = "cocoyam_admin"
    let saved = localStorage.getItem(Admin)

    if(!saved) {
        const setAdmin = [
            {
                email: "jephthahordu@gmail.com",
                name: "Jephthah",
                password: "122333321"
            }
        ]
        localStorage.setItem(Admin, JSON.stringify(setAdmin))
    }
}
registeredAdmin();
// Function to toggle navbar
function toggleNav() {
    toggleDiv.classList.toggle("hide");
}

function displayAdmin() {
    let adminName = document.querySelector(".user");
    let savedAdmin = JSON.parse(localStorage.getItem("cocoyam_admin") || "[]");

    savedAdmin.forEach(me =>{
        adminName.innerHTML = `<p>Admin ${me.name} </p><i class="fa fa-user"></i>`
    })
    
}
displayAdmin();
function displayFarmers() {
    let savedFarmers = JSON.parse(localStorage.getItem("cocoyam_farmers"))
    let savedProducts = JSON.parse(localStorage.getItem("cocoyam_upload") || "[]")
    let orders = JSON.parse(localStorage.getItem("orders") || "[]")
    let statusDiv = document.getElementById("status");
    let length = savedFarmers.length;
    let num = savedProducts.length;
    let order = orders.length;
    statusDiv.innerHTML = `
    <div class="num">
        <span class ="s1">${num}</span>
        <span class= "s2">Pending Products</span>
    </div>
    <div class="num">
        <span class ="s1">${length}</span>
        <span class= "s2">Total Farmers</span>
    </div>
    <div class="num">
        <span class ="s1">${order}</span>
        <span class= "s2">Orders</span>
    </div>
    `
    const Div = document.createElement("div")
    Div.className = "farmers-name"
    savedFarmers.forEach(farmers=>{
        let div = document.createElement("div")
        div.className = "farmers-names"
        div.innerHTML = `Farmer ${farmers.name}`
        Div.appendChild(div)
        statusDiv.appendChild(Div)
    })
    
}
displayFarmers();

let prodimg = document.getElementById("prod-img")
const preview = document.getElementById("preview");
let base64Img = "";

prodimg.addEventListener("change", function () {
    let file = this.files[0]
    let reader = new FileReader();
    reader.onload = () =>{
        base64Img = reader.result;
        preview.src = base64Img;
        preview.style.display = "block"
    }
    reader.readAsDataURL(file);
})

document.getElementById("upload-btn").addEventListener("click", ()=>{
    let farmerName = document.getElementById("farmer-name").value.trim();
    let title = document.getElementById("product-title").value.trim().toLowerCase();
    let price = parseFloat(document.getElementById("product-price").value);
    let desc = document.getElementById("product-desc").value.trim();


    if (!title || !price || !desc || !farmerName ) {
        alert("Fill in all details before uploading")
        return false;
    }

    let loggedFarmers = JSON.parse(localStorage.getItem("cocoyam_farmers"))
    let match = loggedFarmers.find(f=>f.name === farmerName)

    if (!match) {
        alert("Can't upload. Farmer not registered")
        return false;
    }

    let uploads = JSON.parse(localStorage.getItem("cocoyam_upload") || "[]");

    uploads.push({productName: title, productPrice: price, productDesc: desc, farmer: farmerName, img: base64Img, id: Date.now()})

    localStorage.setItem("cocoyam_upload", JSON.stringify(uploads))
    document.getElementById("farmer-name").value = ""
    document.getElementById("product-title").value = ""
    document.getElementById("product-price").value = ""
    document.getElementById("product-desc").value = ""

    window.location.href = "adminDashboard.html"
})
let table = document.querySelector("#displayTable")
let emptyTable = JSON.parse(localStorage.getItem("cocoyam_upload")|| "[]")

emptyTable.forEach(item => {
    let tb = document.createElement("div");
    tb.className = "table_tb"
    tb.innerHTML = 
    `<img src="${item.img}" alt= "${item.productDesc}" class="pimg" />
    <div class = "detail">
        <span class="pname">${item.productName.toUpperCase()}</span>
        <span class="pfarmer">Farmer ${item.farmer}</span>
        <span class="pprice">₦${item.productPrice}</span>
        <span class="pdesc">${item.productDesc}</span>
    </div>
      <button onclick = 'pushProducts(${item.id})' class='approveBtn'>Approve</button>
      <button onclick = 'discardProducts(${item.id})' class='discardBtn'>Discard</button>
    `
    table.appendChild(tb)
});

let orders = document.getElementById("orderTable");
let orderList = JSON.parse(localStorage.getItem("orders") || "[]");

orderList.forEach(item=>{
    let div = document.createElement("div")
    div.className = "order_div"
    div.innerHTML = 
    `
    <img src= ${item.prodImg} alt="${item.prodName}" />
    <div class = "order_detail">
        <span>Product Name: ${item.prodName.toUpperCase()}</span>
        <span>Quantity Ordered: ${item.quantityOrdered}</span>
        <span>Amount Paid: ₦${item.amountPaid}</span>
        <span>Customer Name: ${item.fullName}</span>
        <span>Delivery Address: ${item.address}</span>
        <span>Customers Phone Number: +234${item.phoneNumber}</span>
    </div>
    <button class="delOrder" onclick="delOrder(${item.id})">DELETE ORDER</button>
    `
    orders.appendChild(div)
})

function delOrder(productId) {
    let orderList = JSON.parse(localStorage.getItem("orders") || "[]");

    let agree = confirm("Are you sure you want to delete order")

    if (agree) {
        orderList = orderList.filter(f=> f.id !== productId)

        localStorage.setItem("orders", JSON.stringify(orderList))
        window.location.reload();
    }else{
        return false;
    }

}

function pushProducts(productId) {
    let pendingProducts = JSON.parse(localStorage.getItem("cocoyam_upload") || "[]");
    let approvedProducts = JSON.parse(localStorage.getItem("displayed_products") || "[]");
    let saved = JSON.parse(localStorage.getItem("homepage_products") || "[]")

    let uploadProduct = pendingProducts.find(f => f.id == productId);
    approvedProducts.push(uploadProduct);
    saved.push(uploadProduct);
    pendingProducts = pendingProducts.filter(f=> f.id !== productId)

    localStorage.setItem("displayed_products", JSON.stringify(approvedProducts));

    localStorage.setItem("cocoyam_upload", JSON.stringify(pendingProducts))
    localStorage.setItem("homepage_products", JSON.stringify(saved))
    window.location.reload()
}

function discardProducts(productId) {
    let pendingProducts = JSON.parse(localStorage.getItem("cocoyam_upload") || "[]");

   pendingProducts =  pendingProducts.filter(f=> f.id !== productId)

    localStorage.setItem("cocoyam_upload", JSON.stringify(pendingProducts));
    window.location.reload();
}
