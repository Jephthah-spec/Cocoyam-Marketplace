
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

document.getElementById("login-btn").addEventListener("click", ()=>{
    const email = document.querySelector("#email").value.trim().toLowerCase();
    let role = document.querySelector("#role").value;
    const password = document.querySelector("#password").value.trim().toLowerCase();

    if (!email || !password ) {
        alert("Please Fill Details")
        return false;
    }

    if (role === "Admin") {
        let admin = JSON.parse(localStorage.getItem("cocoyam_admin") || "[]")
        const match = admin.find(a => a.email === email && a.password === password)
        if (match) {
            localStorage.setItem("Admin_logged", JSON.stringify([{email: match.email, role: "Admin", name: match.name, password: match.password}]))
            alert("Login succesful, Welcome "+ match.name)
            window.location.href = "adminDashboard.html"
        }else{
            alert("Invalid Admin Details")
            return false;
        }
    } 

    if (role === "Farmer") {
        let farmer =  JSON.parse(localStorage.getItem("cocoyam_farmers") || "[]")
        let matc = farmer.find(f => f.email === email || f.password === password)
        if (matc) {
            localStorage.setItem("farmer_logged", JSON.stringify({email: matc.email, role: "Farmer", password: matc.password, name: matc.name}))
            alert("Login succesful, Welcome " + matc.name)
            window.location.href = "adminDashboard.html"
        }else{
            alert("Farmer not found or invalid password. If new register first")
            return false;
        }
    }
})

