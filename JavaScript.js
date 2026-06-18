/* ============ CART ============ */

// Millora: guardar la cistella encara que es recarregui la pàgina
let cart = JSON.parse(localStorage.getItem('ione_cart')) || [];

function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');

    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');

    document.body.style.overflow =
        sidebar.classList.contains('active') ? 'hidden' : '';
}

function afegir(nom, preu) {

    cart.push({
        nom,
        preu,
        id: Date.now()
    });

    // Animació del comptador
    document.getElementById('cartBadge').animate(
        [
            { transform: 'scale(1)' },
            { transform: 'scale(1.4)' },
            { transform: 'scale(1)' }
        ],
        {
            duration: 300
        }
    );

    updateCart();

    showToast(`✓ ${nom} afegit a la cistella`);
}

function updateCart() {

    const badge = document.getElementById('cartBadge');
    const itemsEl = document.getElementById('cartItems');
    const footerEl = document.getElementById('cartFooter');
    const totalEl = document.getElementById('cartTotal');

    badge.textContent = cart.length;

    // Guardar automàticament
    localStorage.setItem('ione_cart', JSON.stringify(cart));

    if (cart.length === 0) {
        itemsEl.innerHTML =
            '<p class="cart-empty">La cistella és buida</p>';

        footerEl.style.display = 'none';
        return;
    }

    footerEl.style.display = 'block';

    const total =
        cart.reduce((sum, item) => sum + item.preu, 0);

    totalEl.textContent =
        total.toFixed(2) + ' €';

    itemsEl.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <div class="cart-item-name">${item.nom}</div>
                <div class="cart-item-price">${item.preu.toFixed(2)} €</div>
            </div>

            <button
                class="cart-item-remove"
                onclick="eliminarItem(${item.id})">
                Eliminar
            </button>
        </div>
    `).join('');
}

function eliminarItem(id) {

    cart = cart.filter(
        item => item.id !== id
    );

    updateCart();
}

function checkout() {

    showToast('✓ Compra realitzada correctament');

    cart = [];

    localStorage.removeItem('ione_cart');

    updateCart();

    toggleCart();
}

// Carregar la cistella quan s'obre la web
window.addEventListener('DOMContentLoaded', () => {
    updateCart();
});
