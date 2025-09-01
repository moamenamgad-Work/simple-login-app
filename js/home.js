    // <======= Check in localStorage ===========>
    let user = JSON.parse(localStorage.getItem("currentUser"));

    // <============Check done or No =======================>
    if (user) {
    document.getElementById("welcome").innerHTML = `<nav class="navbar navbar-expand-lg bg-body-tertiary d-flex justify-content-between align-items-center px-4 py-2">
        <div class="container">
            <div class="logo">
                <a href="#">SMART LOGIN</a>
            </div>
            <div class="btn">
                <button id="logout" class="btn">Logout</button>
            </div>
        </div>
    </nav>

    <main class="d-flex justify-content-center align-content-center m-auto">
        <section id="wlecome" class="p-4 w-50 m-auto d-flex justify-content-center align-content-center">
            <h1>welcome ${user.name}</h1>
        </section>
    </main>`;
	document.getElementById("logout").addEventListener("click", function () {
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
	});
    }
    else {
        window.location.href = "login.html";
    }


