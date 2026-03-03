// 1. تعريف السلة
// 1. جلب البيانات من localStorage
let cart = JSON.parse(localStorage.getItem('myCart')) || [];

// 2. تعريف المنتجات
let products = [
    {
        id: 1,
        title: "Asus VivoBook 15 Laptop",
        price: 20999,
        imageUrl: "img/pc b.webp", 
        specs: { "CPU": "i5-1335U", "RAM": "8GB", "SSD": "512GB", "Screen": "15.6 Full HD" }
    },
    {
        id: 2,
        title: "SilverStone FARA 514X Case",
        price: 3500,
        imageUrl: "img/pc1.webp", 
        specs: { "Brand": "SilverStone", "ATX": "12\"×11\"", "USB": "Type-C + USB 3.0" }
    },
    {
        id: 3,
        title: "Honor X9A Pad",
        price: 5500,
        imageUrl: "img/pad1.webp",
        specs: { "Storage": "128GB", "RAM": "8GB", "Screen": "11.5 inch", "OS": "MagicOS 9.0" }
    },
    {
        id: 4,
        title: "iPhone 17 Pro Max",
        price: 135000,
        imageUrl: "img/iphone-2.webp",
        specs: { "Brand": "Apple", "Screen": "6.9\" XDR", "Hz": "120Hz", "Nits": "3000 nits" }
    },
    {
        id: 5,
        title: "AMD Ryzen 5 7600X",
        price: 10400,
        imageUrl: "img/pc2.webp",
        specs: { "Cores": "6", "Threads": "12", "Base": "4.7 GHz", "Boost": "5.3 GHz" }
    },
    {
        id: 6,
        title: "Lenovo Reaper Tablet",
        price: 19799,
        imageUrl: "img/pad2.webp",
        specs: { "CPU": "Dimensity 8300", "Screen": "12.7\" 3K", "Hz": "144Hz", "RAM": "8GB" }
    },
    {
        id: 7,
        title: "Oraimo Smart Watch OSW-830",
        price: 1850,
        imageUrl: "img/watch.webp",
        specs: { "Battery": "7 Days", "Waterproof": "IP68", "Bluetooth": "5.3", "Material": "Zinc Alloy" }
    },
    {
        id: 8,
        title: "iPhone 17 Pro Max",
        price: 135000,
        imageUrl: "img/iphone-1.webp",
        specs: { "Brand": "Apple", "Screen": "6.9\" XDR", "Hz": "120Hz", "Nits": "3000 nits" }
    }
];

// 3. دالة رسم المنتجات (تم تعديل الأزرار لترسل الصورة وتستخدم buyNow)
function drawItems() {
    let container = document.querySelector(".products");
    if (!container) return;

    let productsHTML = products.map((item) => {
        let specsHTML = Object.entries(item.specs)
            .map(([key, value]) => `${key}: ${value}`)
            .join("<hr>");

        return `
        <div class="card">
            <div class="fornt" style="background-image: url('${item.imageUrl}')"></div>
            <div class="back">
                <b>Price: EGP ${item.price.toLocaleString()}</b>
                <hr>
                Product: ${item.title}
                <hr>
                <div class="specs-box" style="font-size:12px; height:150px; overflow-y:auto;">
                    ${specsHTML}
                </div>
                <hr>
                <button class="button" onclick="buyNow('${item.title}', ${item.price}, '${item.imageUrl}')">buy now</button>
                <button class="cart button" style="background:#fff" onclick="addProduct('${item.title}', ${item.price}, '${item.imageUrl}')">add to cart</button>
                <i class="fa-regular fa-heart fff"></i>
            </div>
        </div>`;
    }).join("");
    
    container.innerHTML = productsHTML;
}

// 4. دالة الإضافة للسلة (تأكد أن المتغير محلي لتجنب التداخل)
function addProduct(name, price, imageUrl) {
    let currentCart = JSON.parse(localStorage.getItem('myCart')) || [];
    currentCart.push({ name, price, image: imageUrl });
    localStorage.setItem('myCart', JSON.stringify(currentCart));
    
    // تحديث المتغير العام cart لمزامنة الواجهة
    cart = currentCart;
    updateCartUI();
}

// 5. دالة "اشترِ الآن" (تضيف وتنتقل فوراً)
function buyNow(name, price, imageUrl) {
    addProduct(name, price, imageUrl);
    window.location.href = "cartproducts.html";
}

// 6. تحديث واجهة السلة (Badge والبريفيو)
function updateCartUI() {
    const badge = document.getElementById('cart_badge');
    const previewList = document.getElementById('cart-items-preview');

    if (badge) {
        badge.textContent = cart.length;
        badge.style.display = cart.length > 0 ? "block" : "none";
    }

    if (previewList) {
        previewList.innerHTML = cart.length === 0 ? "Cart is empty" : 
            cart.map(item => `<p style="border-bottom: 1px solid #444; padding: 5px; font-size:12px;">${item.name}</p>`).join("");
    }
}

// 7. التشغيل عند التحميل
document.addEventListener("DOMContentLoaded", () => {
    drawItems();
    updateCartUI();

    const userInfo = document.querySelector("#user-info");
    const storedUser = localStorage.getItem("Username");
    if (storedUser && userInfo) {
        userInfo.innerHTML = `
            <span style="color:white; margin-right:10px;">Welcome, ${storedUser}</span> 
            <button onclick="logout()" style="background:#00d4ff; color:black; border:none; padding:5px 10px; cursor:pointer; border-radius:4px; font-weight:bold;">Logout</button>
        `;
    }
});

function logout() {
    localStorage.removeItem("Username");
    window.location.reload();
}

function clearCart() {
    if (confirm("Clear all items from cart?")) {
        localStorage.removeItem('myCart');
        cart = [];
        updateCartUI();
    }
}
function showPrice() {
    // 1. جلب أحدث بيانات للسلة من localStorage
    let currentCart = JSON.parse(localStorage.getItem('myCart')) || [];

    // 2. التحقق إذا كانت السلة فارغة
    if (currentCart.length === 0) {
        alert("Your cart is empty! Please add some products first.");
        return;
    }

    // 3. حساب المجموع الكلي باستخدام دالة reduce
    let totalValue = currentCart.reduce((acc, item) => acc + item.price, 0);

    // 4. عرض النتيجة بتنسيق مالي احترافي
    alert("Total Price for (" + currentCart.length + ") items is: EGP " + totalValue.toLocaleString());
}
