let userArry = JSON.parse(localStorage.getItem("userarry")) || [];

class User {
    constructor(name, email, password, lastName, phone) {
        this.name = name;
        this.email = email;
        this.password = password;
        this.lastName = lastName;
        this.phone = phone;
    }
}

let signup_form = document.getElementById("signup");

let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let phoneRegex = /^03\d{9}$/;
let nameRegex = /^[A-Za-z]{3,}$/;
let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
let lastNameRegex = /^[A-Za-z ]{3,}$/;

signup_form.addEventListener("submit", (e) => {
    e.preventDefault();

    let firstName = document.getElementById("firstName").value.trim();
    let lastName = document.getElementById("lastName").value.trim();
    let password = document.getElementById("password").value.trim();
    let confirmPassword = document.getElementById("confirmPassword").value.trim();
    let email = document.getElementById("email").value.trim();
    let phoneNumber = document.getElementById("number").value.trim();

    document.querySelectorAll(".error").forEach(el => el.innerText = "");

    try {

        if (!firstName) {
            showError("firstName", "firstNameErr", "First name required");
            return;
        }

        if (!nameRegex.test(firstName)) {
            showError("firstName", "firstNameErr", "Minimum 3 letters");
            return;
        }

        if (!lastName) {
            showError("lastName", "lastNameErr", "Last name required");
            return;
        }

        if (!lastNameRegex.test(lastName)) {
            showError("lastName", "lastNameErr", "Minimum 3 letters");
            return;
        }

        if (!email) {
            showError("email", "emailErr", "Email required");
            return;
        }

        if (!emailRegex.test(email)) {
            showError("email", "emailErr", "Invalid email");
            return;
        }

        if (userArry.find(item => item.email === email.toLowerCase())) {
            showError("email", "emailErr", "Email already exists");
            return;
        }

        if (!phoneNumber) {
            showError("number", "numberErr", "Phone required");
            return;
        }

        if (!phoneRegex.test(phoneNumber)) {
            showError("number", "numberErr", "Invalid phone");
            return;
        }

        if (userArry.find(item => item.phone === phoneNumber)) {
            showError("number", "numberErr", "Phone already exists");
            return;
        }

        if (!password) {
            showError("password", "PassErr", "Password required");
            return;
        }

        if (!passwordRegex.test(password)) {
            showError("password", "PassErr", "Weak password");
            return;
        }

        if (!confirmPassword) {
            showError("confirmPassword", "lastPassErr", "Confirm password required");
            return;
        }

        if (password !== confirmPassword) {
            showError("confirmPassword", "lastPassErr", "Passwords not match");
            return;
        }

        let user = new User(firstName, email.toLowerCase(), password, lastName, phoneNumber);

        userArry.push(user);

        localStorage.setItem("userarry", JSON.stringify(userArry));

        signup_form.reset();

        showPopup(`<i class="fa-solid fa-check"></i>  User registered successfully`)

        setTimeout(() => {

            window.location.replace("dashboard.html")  

        }, 2000);


    } catch (err) {
        console.log(err.message);
    }

});

let errorMap = {
    firstName: "firstNameErr",
    lastName: "lastNameErr",
    email: "emailErr",
    number: "numberErr",
    password: "PassErr",
    confirmPassword: "lastPassErr"
};

["firstName", "lastName", "email", "number", "password", "confirmPassword"].forEach((id) => {
    document.getElementById(id).addEventListener("input", () => {
        document.getElementById(errorMap[id]).innerText = "";
        removeError(id);
    });
});

function showError(inputId, errorId, message) {
    document.getElementById(errorId).innerText = message;
    let input = document.getElementById(inputId);
    input.classList.add("error-input");
    input.focus();
    let label = document.querySelector(`label[for="${inputId}"]`);
    label.classList.add("error-label");

}

function removeError(inputId) {
    document.getElementById(inputId).classList.remove("error-input");

    let label = document.querySelector(`label[for="${inputId}"]`);
    label.classList.remove("error-label");
}


// ================= POPUP =================
function showPopup(message) {
    let text = document.getElementById("changeText");
    let toast = document.getElementById("toast");

    text.innerHTML = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}


function togglePass(inputId, btn) {

    let input = document.getElementById(inputId);
    let btns = document.getElementById(btn);

    if (input.type === "password") {
        input.type = "text";
        btns.innerHTML = `<i class="fa-solid fa-eye"></i>`;
    } else {
        input.type = "password";
        btns.innerHTML = `<i class="fa-solid fa-eye-slash"></i>`
    }
}

