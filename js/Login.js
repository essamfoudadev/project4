// التأكد من جلب العناصر بشكل صحيح
const UsernameInput = document.querySelector("#Username");
const PasswordInput = document.querySelector("#Password"); 
const loginBtn = document.querySelector("#Sign-in");

if (loginBtn) {
    loginBtn.addEventListener("click", function(e) {
        e.preventDefault();

        // جلب البيانات المخزنة من localStorage
        const storedUser = localStorage.getItem("Username");
        const storedPass = localStorage.getItem("Password");

        // التحقق من المدخلات
        if (UsernameInput.value === "" || PasswordInput.value === "") {
            alert("Please fill in all fields.");
        } else {
            if (UsernameInput.value === storedUser && PasswordInput.value === storedPass) {
                alert("Login Successful!");
                window.location.href = "index.html";
            } else {
                alert("Username or Password incorrect!");
            }
        }
    });
}