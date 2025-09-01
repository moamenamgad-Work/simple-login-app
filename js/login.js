let signinEmail = document.getElementById("signinEmail");
let signinPassword = document.getElementById("signinPassword");
let loginBtn = document.getElementById("loginBtn");

// <==========بيطابق ===========>
function getUsers() {
    let users = localStorage.getItem("user");
    return users ? JSON.parse(users) : [];
}
// <==========بيطابق ===========>
// ======================================================
loginBtn.addEventListener("click", function () {
    let email = signinEmail.value.trim();
    let password = signinPassword.value;

    let users = getUsers();

    let found = users.find(user => user.email === email && user.password === password);

    if (found) {
        localStorage.setItem("currentUser", JSON.stringify(found));

            window.location.href = "home.html";
    }else {
        Swal.fire({
            icon: "error",
            title: "Login failed",
            text: "The email or password is incorrect :)"
        });
    }
});
