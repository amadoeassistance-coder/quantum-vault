function login() {

    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;

    // Admin Login
    if (username == "admin" && password == "admin123") {
        window.location.href = "controller.html";
        return;
    }

    // Customer Login
    var users = JSON.parse(localStorage.getItem("users")) || [];

    for (var i = 0; i < users.length; i++) {

        if (users[i].username == username && users[i].password == password) {

            if (users[i].status == "Disabled") {
                alert("This account has been disabled. Please contact the bank.");
                return;
            }

            localStorage.setItem("currentUser", JSON.stringify(users[i]));
            window.location.href = "dashboard.html";
            return;
        }
    }

    alert("Invalid Username or Password.");
}

function createUser() {

    var fullname = document.getElementById("fullname").value;
    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;
    var accountNumber = document.getElementById("accountNumber").value;
    var balance = document.getElementById("balance").value;
    var email = document.getElementById("email").value;
    var phone = document.getElementById("phone").value;

    var users = JSON.parse(localStorage.getItem("users")) || [];

    users.push({
        fullname: fullname,
        username: username,
        password: password,
        accountNumber: accountNumber,
        balance: balance,
        email: email,
        phone: phone,
        status: "Active"
    });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Customer created successfully!");

    document.getElementById("fullname").value = "";
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
    document.getElementById("accountNumber").value = "";
    document.getElementById("balance").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
}

function deleteUser(index) {

    var users = JSON.parse(localStorage.getItem("users")) || [];

    if (confirm("Delete this customer?")) {

        users.splice(index, 1);

        localStorage.setItem("users", JSON.stringify(users));

        alert("Customer deleted successfully.");

        location.reload();
    }
}

function editUser(index) {

    localStorage.setItem("editUserIndex", index);

    window.location.href = "edit-user.html";
}function disableUser(index) {

    var users = JSON.parse(localStorage.getItem("users")) || [];

    users[index].status = "Disabled";

    localStorage.setItem("users", JSON.stringify(users));

    alert("Customer disabled successfully.");

    location.reload();
}

function enableUser(index) {

    var users = JSON.parse(localStorage.getItem("users")) || [];

    users[index].status = "Active";

    localStorage.setItem("users", JSON.stringify(users));

    alert("Customer enabled successfully.");

    location.reload();
}

function logout() {

    localStorage.removeItem("currentUser");

    location.href = "login.html";
}

function saveEditedUser() {

    var users = JSON.parse(localStorage.getItem("users")) || [];

    var index = localStorage.getItem("editUserIndex");

    users[index].fullname = document.getElementById("fullname").value;
    users[index].username = document.getElementById("username").value;
    users[index].password = document.getElementById("password").value;
    users[index].accountNumber = document.getElementById("accountNumber").value;
    users[index].balance = document.getElementById("balance").value;
    users[index].email = document.getElementById("email").value;
    users[index].phone = document.getElementById("phone").value;

    localStorage.setItem("users", JSON.stringify(users));

    alert("Customer updated successfully!");

    localStorage.removeItem("editUserIndex");

    window.location.href = "view-users.html";
}