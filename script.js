// script.js المحدث لـ Omar Store
const productList = document.getElementById('product-list');

// جلب المنتجات من لوحة التحكم (localStorage)
let products = JSON.parse(localStorage.getItem('omar_products')) || [
    { id: 1, name: "منتج تجريبي", price: 10000, image: "https://via.placeholder.com/200" }
];

function renderStore() {
    productList.innerHTML = "";
    products.forEach(product => {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${product.image || 'https://via.placeholder.com/200'}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">${Number(product.price).toLocaleString()} د.ع</p>
                <button class="btn-order" onclick="orderViaWhatsApp('${product.name}')">طلب عبر واتساب</button>
            </div>
        `;
    });
}

function orderViaWhatsApp(productName) {
    const phoneNumber = "9647719645148"; // رقم الواتساب الخاص بك
    const message = `مرحباً عمر ستور، أود طلب المنتج التالي: ${productName}`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

renderStore();