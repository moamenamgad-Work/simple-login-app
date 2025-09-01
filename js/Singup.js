let signupName = document.getElementById("signupName");
let signupEmail = document.getElementById("signupEmail");
let signupPassword = document.getElementById("signupPassword");

let signupBtn = document.getElementById("signupBtn");

let userlist=[]
// <===========globalllll====================>

    // <=================تحقق ===============>
    if( localStorage.getItem( "user" ) !== null ){
        userlist = JSON.parse(localStorage.getItem( "user" ));
    }
    // <=================تحقق ===============>

// <================Add user name and gmail and password ================>

    signupBtn.addEventListener('click' , addUser)

function addUser(){

    let user = {
        name: signupName.value.trim(),
        email: signupEmail.value.trim(),
        password: signupPassword.value.trim(),
    };


    if (!user.name || !user.email || !user.password) {
        Swal.fire({
            icon: "error",
            title: "Incomplete data",
            text: "Please Enter All Data :)",
        });
        return;
    }

    if (!emailCorrect()) {
        Swal.fire({
            icon: "error",
            title: "Incomplete Gmail",
            text: "Please Enter Correct Gmail :)",
        });
        return;
    }


    let isDuplicate = userlist.some(u => u.email === user.email);
    if (isDuplicate) {
        Swal.fire({
            icon: "error",
            title: "The email is registered ",
            text: "Enter an email that is not registered :)",
        });
        return;
    }

    userlist.push(user);
    localStorage.setItem("user", JSON.stringify(userlist));
    
    Swal.fire({
        title: "Congratulations",
        text: "the email has been saved :)",
        icon: "success",
        draggable: true
    });
    
    clear();
    
}
// <================Add user name and gmail and password ================>


// <========clear Data =============>
function clear(){
    signupName.value = "";
    signupEmail.value = "";
    signupPassword.value = "";
    signupEmail.classList.remove("is-valid");
}
// <========clear Data =============>


// <===========correct Gmail ======================>

signupEmail.addEventListener('input' , emailCorrect)

function emailCorrect(){
    var value = signupEmail.value.trim();
    var emailregex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    if (emailregex.test(value)) {
        signupEmail.classList.add("is-valid");
        signupEmail.classList.remove("is-invalid");
        return true
    } 
    else {
        signupEmail.classList.add("is-invalid");
        signupEmail.classList.remove("is-valid");
        return false
    }
}

// <===========correct Gmail ======================>

