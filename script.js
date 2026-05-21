// Data Menu lengkap berdasarkan foto kamu
const menuData = [
    { id:1, name:"Indomie Telor", price:10000 },
    { id:2, name:"Indomie Tante", price:7000 },
    { id:3, name:"Mie Dok Dok", price:11000 },
    { id:4, name:"Mie Tektek", price:13000 },
    { id:5, name:"Nasi Magelangan", price:11000 },
    { id:6, name:"Nasi Goreng", price:11000 },
    { id:7, name:"Nasi Goreng Jadul", price:13000 },
    { id:8, name:"Nasi Omlet", price:10000 },
    { id:9, name:"Nasi Oseng Ati Ampela", price:13000 },
    { id:10, name:"Nasi Orak Arik + Ati Ampela", price:10000 },
    { id:11, name:"Nasi Telor", price:9000 },
    { id:12, name:"Nasi Telor Sarden", price:13000 },
    { id:13, name:"Nasi Telor Crispy", price:10000 },
    { id:14, name:"Nasi Telor Balado", price:9000 },
    { id:15, name:"Nasi Telor Geprek", price:11000 },
    { id:16, name:"Nasi Ayam Goreng", price:12000 },
    { id:17, name:"Nasi Orak Arik Ayam", price:12000 },
    { id:18, name:"Nasi Ayam Penyet", price:13000 },
    // Tambah sesuai kebutuhan
];

let cart = [];

// Render Menu
function renderMenu() {
    const container = document.getElementById('menu-container');
    container.innerHTML = '';

    menuData.forEach(item => {
        const card = document.createElement('div');
        card.className = `menu-card bg-white rounded-3xl overflow-hidden shadow-lg`;
        card.innerHTML = `
            <div class="h-48 bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center text-6xl">
                🍜
            </div>
            <div class="p-6">
                <h3 class="font-semibold text-xl mb-1">${item.name}</h3>
                <p class="text-orange-600 font-bold text-2xl">Rp${item.price.toLocaleString('id-ID')}</p>
                <button onclick="addToCart(${item.id})" 
                        class="mt-6 w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-2xl font-medium">
                    Tambah ke Keranjang
                </button>
            </div>
        `;
        container.appendChild(card);
    });
}

// Tambah ke Keranjang
function addToCart(id) {
    const item = menuData.find(m => m.id === id);
    cart.push(item);
    updateCart();
    alert(`${item.name} ditambahkan ke keranjang!`);
}

// Update Keranjang
function updateCart() {
    const container = document.getElementById('cart-items');
    container.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        const div = document.createElement('div');
        div.className = "flex justify-between items-center bg-white p-5 rounded-2xl";
        div.innerHTML = `
            <span class="font-medium">${item.name}</span>
            <div class="flex items-center gap-4">
                <span class="font-bold text-orange-600">Rp${item.price.toLocaleString('id-ID')}</span>
                <button onclick="removeFromCart(${index})" class="text-red-500 hover:text-red-700">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        container.appendChild(div);
    });

    document.getElementById('total-price').textContent = `Rp${total.toLocaleString('id-ID')}`;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function submitOrder() {
    if (cart.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    alert(`✅ Pesanan berhasil!\nTotal: Rp${total.toLocaleString('id-ID')}\n\nKami akan hubungi via WhatsApp segera. Terima kasih!`);
    cart = [];
    updateCart();
}

// Bubble Effect
function createBubble() {
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    const size = Math.random() * 70 + 25;
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${Math.random() * 100}vw`;
    bubble.style.animationDuration = `${Math.random() * 15 + 12}s`;
    document.getElementById('bubbles').appendChild(bubble);
    setTimeout(() => bubble.remove(), 30000);
}

// Admin Login Sederhana
function showAdminLogin() {
    const password = prompt("Masukkan Password Admin:");
    if (password === "admin123") {
        window.location.href = "admin.html";
    } else {
        alert("Password salah!");
    }
}

// Initialize
window.onload = () => {
    renderMenu();
    for (let i = 0; i < 15; i++) {
        setTimeout(createBubble, i * 120);
    }
};