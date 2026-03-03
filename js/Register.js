let Username = document.querySelector("#Username");
let Password = document.querySelector("#password"); // تأكد أن حرف p صغير كما في الـ HTML
let email = document.querySelector("#email");
let Sign = document.querySelector("#Sign-up");

Sign.addEventListener("click", function(e) {
    // 1. منع الفورم من تحديث الصفحة (ضروري جداً ليعمل الـ localStorage)
    e.preventDefault();

    // 2. التحقق من البيانات
    if (Username.value === "" || Password.value === "" || email.value === "") {
        alert("Please enter your information below.");
    } else {
        // 3. تخزين البيانات في المتصفح
        localStorage.setItem("Username", Username.value);
        localStorage.setItem("Password", Password.value);
        localStorage.setItem("email", email.value);

        alert("Registration Successful! Redirecting to Login...");

        // 4. توجيه المستخدم لصفحة تسجيل الدخول
        setTimeout(() => {
            window.location.href = "login.html";
        }, 1500);
    }
});