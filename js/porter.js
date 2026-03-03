// // 1. جلب المنتجات من localStorage باستخدام المفتاح الصحيح "myCart"
let ProductsInCart = localStorage.getItem("myCart");
let allProducts = document.querySelector(".products"); // تأكد أن هذا الكلاس موجود في صفحة السلة

if (ProductsInCart) {
    let items = JSON.parse(ProductsInCart);
    drawCartProducts(items);
}

// 2. دالة الرسم المعدلة لتطابق البرامترات الخاصة بك
function drawCartProducts(products) {
    // التحقق إذا كانت السلة فارغة
    if (products.length === 0) {
        allProducts.innerHTML = "<h3 style='color:white; text-align:center;'>Your Cart is Empty!</h3>";
        return;
    }

    let y = products.map((item, index) => {
        return `
        <div class="product_item" style="border: 1px solid #00d4ff; margin: 15px auto; padding: 20px; display: flex; align-items: center; gap: 30px; background: rgba(0,0,0,0.6); border-radius: 12px; max-width: 800px;">
            
            <img class="product_item_img" src="${item.image}" alt="${item.name}" style="width: 120px; height: 120px; object-fit: contain; border-radius: 8px; background: white; padding: 5px;">
            
            <div class="product_item_desc" style="color: white; flex-grow: 1;">
                <h2 style="color: #00d4ff; margin-bottom: 10px;">${item.name}</h2>
                <p style="font-size: 14px; color: #ccc; margin-bottom: 15px;">High-performance hardware from Electro-Tech store.</p>
                
                <div style="font-size: 18px; font-weight: bold;">
                    Price: <span style="color: #00d4ff;">EGP ${item.price.toLocaleString()}</span>
                </div>
            </div>

            <div class="product_item_action">
                <button class="add_to_cart" onclick="removeFromCart(${index})" 
                    style="background: #ff4d4d; color: white; border: none; padding: 10px 20px; cursor: pointer; border-radius: 6px; font-weight: bold; transition: 0.3s;">
                    Remove From Cart
                </button>
            </div>
        </div>
        `;
    }).join("");

    allProducts.innerHTML = y;
}

// 3. دالة حذف المنتج وتحديث الواجهة
function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem("myCart"));
    
    // حذف العنصر بناءً على مكانه في المصفوفة
    cart.splice(index, 1);
    
    // تحديث التخزين المحلي
    localStorage.setItem("myCart", JSON.stringify(cart));
    
    // إعادة رسم المنتجات المتبقية
    drawCartProducts(cart);
    
    // تحديث عداد السلة في الهيدر إذا كان موجوداً
    if(typeof updateCartUI === 'function') updateCartUI();
}