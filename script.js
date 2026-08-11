function login() {
    let username = document.getElementById("username").value;

    localStorage.setItem("username", username);

    alert("Login Successful!");

    window.location.href = "dashboard.html";
}