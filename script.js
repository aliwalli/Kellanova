let cart = [];

function displayCereals() {
    const cereals = [
        { name: 'Churros 610g', price: 67.50, image: './images/Churros.png' },
        { name: 'Rollos 610g', price: 67.50, image: './images/Rollos.png' },
        { name: 'Pan de muerto 610g', price: 67.50, image: './images/Pan de.png' },
        { name: 'Crumbl cookies 610g', price: 67.50, image: './images/CrumblCereal.jpg' },
        { name: 'Concha 610g', price: 67.50, image: './images/Concha.png' },
        { name: '3 chocolates 610g', price: 67.50, image: './images/3chocolates.jpg' },
        { name: 'Corn Flakes 610g', price: 67.50, image: './images/CornFlakes.jpg' },
        { name: 'Froot Loops 19.4 oz', price: 349, image: './images/Frootloops.jpg' },
        { name: 'Zucaritas 840 gr', price: 68.25, image: './images/Zucaritas.jpg' },
        { name: 'Choco Krispis 730 gr', price: 67.79, image: './images/ChocoKrispis.jpg' },
        { name: 'All Bran 465 gr', price: 67.79, image: './images/AllBran.jpg' },
        { name: 'Special K 550g', price: 120.00, image: './images/SpecialK.jpg' },
    ];

    const cerealList = document.getElementById('productos');
    cerealList.innerHTML = ''; 
    cereals.forEach(cereal => {
        const cerealItem = document.createElement('div');
        cerealItem.classList.add('cereal-item');

        cerealItem.innerHTML = `
            <img src="${cereal.image}" alt="${cereal.name}" class="cereal-image">
            <h4 class="cereal-name">${cereal.name}</h4>
            <p class="cereal-price">$${cereal.price.toFixed(2)}</p>
            <button class="add-to-cart">Añadir al carrito</button>
        `;

        cerealItem.querySelector('.add-to-cart').addEventListener('click', () => {
            addToCart(cereal);
        });

        cerealList.appendChild(cerealItem);
    });
}

function addToCart(cereal) {
    cart.push(cereal);
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const totalPrice = document.getElementById('total-price');
    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} - $${item.price.toFixed(2)}`;
        cartItems.appendChild(li);
        total += item.price;
    });

    totalPrice.textContent = `Total: $${total.toFixed(2)}`;
}

function toggleCart() {
    const cartModal = document.getElementById('cart-modal');
    cartModal.style.display = cartModal.style.display === 'flex' ? 'none' : 'flex';
}

function initCarousel() {
    let currentIndex = 0;
    const items = document.querySelectorAll('.carousel-item');

    function showSlide(index) {
        items.forEach(item => item.classList.remove('active'));
        items[index].classList.add('active');
    }

    document.querySelector('.carousel-prev').addEventListener('click', () => {
        currentIndex = (currentIndex === 0) ? items.length - 1 : currentIndex - 1;
        showSlide(currentIndex);
    });

    document.querySelector('.carousel-next').addEventListener('click', () => {
        currentIndex = (currentIndex === items.length - 1) ? 0 : currentIndex + 1;
        showSlide(currentIndex);
    });

    showSlide(currentIndex);
}

document.addEventListener('DOMContentLoaded', () => {
    displayCereals();
    initCarousel();
    document.getElementById('toggle-cart').addEventListener('click', toggleCart);
    document.getElementById('close-cart').addEventListener('click', toggleCart);
    
    // LOGICA DE CHECKOUT AÑADIDA
    document.getElementById('checkout').addEventListener('click', () => {
        if (cart.length === 0) {
            alert("Tu carrito está vacío.");
            return;
        }
        alert(`¡Gracias por tu compra! Total a pagar: $${document.getElementById('total-price').textContent.split('$')[1]}`);
        cart = []; // Vaciar carrito
        updateCart(); // Refrescar vista
        toggleCart(); // Cerrar modal
    });
});