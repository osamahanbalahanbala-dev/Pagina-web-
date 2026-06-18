/* ============================================
   IONE — Script principal
============================================ */

// --- PRODUCT DATABASE (imatges Bershka CDN reals) ---
const PRODUCTS = {

    /* ===== DONA ===== */
    'dona-1': {
        nom: 'Vestit Fluïd', preu: 35.99, categoria: 'Dona', badge: 'Nou',
        desc: 'Vestit de màniga llarga amb escot en V i obertura al pit. Teixit satinada fluïd que s\'adapta al cos. Perfecte per a una nit especial o una cita informal.',
        specs: ['100% Poliéster', 'Escot en V', 'Màniga llarga', 'Rentat a mà'],
        img: 'https://static.bershka.net/4/photos2/2025/I/0/1/p/2776/023/800/2776023800_2_1_8.jpg'
    },
    'dona-2': {
        nom: 'Jaqueta Denim', preu: 45.99, categoria: 'Dona', badge: 'Bestseller',
        desc: 'Jaqueta de denim oversize amb botons metàl·lics i butxaques frontals. Un clàssic reinventat per a la temporada, ideal per a looks casuals i urbans.',
        specs: ['100% Cotó', 'Tall oversize', 'Botons metàl·lics', 'Rentat 30°'],
        img: 'https://static.bershka.net/4/photos2/2025/I/0/1/p/2776/504/427/2776504427_2_1_8.jpg'
    },
    'dona-3': {
        nom: 'Abric Estructurat', preu: 79.99, categoria: 'Dona', badge: 'Premium',
        desc: 'Abric de tall estructurat amb solapes amples i cinturó al voltant. Confeccionat amb teixit de qualitat superior que aguanta el vent i el fred de tardor-hivern.',
        specs: ['60% Polièster', '40% Viscosa', 'Cinturó inclòs', 'Tall regular'],
        img: 'https://static.bershka.net/4/photos2/2024/I/0/1/p/2727/558/712/2727558712_2_1_8.jpg'
    },
    'dona-4': {
        nom: 'Pantalons Wide Leg', preu: 29.99, categoria: 'Dona', badge: '',
        desc: 'Pantalons d\'estil wide leg amb cintura alta i caiguda fluïda. La seva silueta ampla els fa còmodes i tendència alhora. Combina amb qualsevol top.',
        specs: ['95% Cotó', '5% Elastà', 'Cintura alta', 'Tall wide leg'],
        img: 'https://static.bershka.net/4/photos2/2025/I/0/1/p/2776/558/251/2776558251_2_1_8.jpg'
    },
    'dona-5': {
        nom: 'Samarreta Crop', preu: 12.99, categoria: 'Dona', badge: '',
        desc: 'Samarreta de cotó de tall crop amb escot rodó. Bàsic imprescindible que combina amb faldilles, pantalons i jaquetes de tota mena.',
        specs: ['100% Cotó', 'Tall crop', 'Escot rodó', 'Rentat 40°'],
        img: 'https://static.bershka.net/4/photos2/2025/I/0/1/p/2776/665/251/2776665251_2_1_8.jpg'
    },
    'dona-6': {
        nom: 'Faldilla Satin', preu: 25.99, categoria: 'Dona', badge: 'Nou',
        desc: 'Faldilla midi de teixit satinat amb cremallera lateral i lleuger vol. Un toc glamurós per al dia a dia, perfecta per combinar amb sneakers o talons.',
        specs: ['100% Poliéster', 'Llargada midi', 'Cremallera lateral', 'Rentat suau'],
        img: 'https://static.bershka.net/4/photos2/2025/I/0/1/p/2776/811/251/2776811251_2_1_8.jpg'
    },
    'dona-7': {
        nom: 'Sudadera Oversized', preu: 22.99, categoria: 'Dona', badge: '',
        desc: 'Sudadera de felpa oversize amb capucha i cangur frontal. Suavitat extrema i calor màxima per als dies de descans o les sortides informals.',
        specs: ['80% Cotó', '20% Polièster', 'Tall oversize', 'Capucha'],
        img: 'https://static.bershka.net/4/photos2/2025/I/0/1/p/2704/617/800/2704617800_2_1_8.jpg'
    },
    'dona-8': {
        nom: 'Top Bustier', preu: 19.99, categoria: 'Dona', badge: 'Nou',
        desc: 'Top bustier amb varetes interiors i tancament trasero. Disseny elegant i atrevit per a ocasions especials o nits de festa.',
        specs: ['95% Polièster', '5% Elastà', 'Varetes interiors', 'Rentat a mà'],
        img: 'https://static.bershka.net/4/photos2/2025/I/0/1/p/2776/060/251/2776060251_2_1_8.jpg'
    },

    /* ===== HOME ===== */
    'home-1': {
        nom: 'Jaqueta Bomber', preu: 59.99, categoria: 'Home', badge: 'Bestseller',
        desc: 'Jaqueta bomber de nylon amb folre polar i butxaques laterals. Disseny urbà i funcional per a dies d\'entretemps. La peça clau del street style masculí.',
        specs: ['100% Nylon', 'Folre polar', 'Cremallera YKK', 'Regular fit'],
        img: 'https://static.bershka.net/4/photos2/2025/I/0/1/p/2775/504/040/2775504040_2_1_8.jpg'
    },
    'home-2': {
        nom: 'Camisa Oversize', preu: 25.99, categoria: 'Home', badge: '',
        desc: 'Camisa de cotó de tall oversize amb coll clàssic. El seu patró lleugerament ample dona un toc relaxat i modern. Ideal portada oberta sobre una samarreta.',
        specs: ['100% Cotó', 'Tall oversize', 'Coll clàssic', 'Rentat 30°'],
        img: 'https://static.bershka.net/4/photos2/2025/I/0/1/p/2775/811/040/2775811040_2_1_8.jpg'
    },
    'home-3': {
        nom: 'Pantalons Cargo', preu: 39.99, categoria: 'Home', badge: 'Nou',
        desc: 'Pantalons cargo de cotó amb múltiples butxaques laterals. Estètica utilitària i funcional que s\'ha convertit en un dels dissenys més demandats de la temporada.',
        specs: ['98% Cotó', '2% Elastà', '6 butxaques', 'Tall regular'],
        img: 'https://static.bershka.net/4/photos2/2025/I/0/1/p/2775/558/800/2775558800_2_1_8.jpg'
    },
    'home-4': {
        nom: 'Samarreta Gràfica', preu: 15.99, categoria: 'Home', badge: '',
        desc: 'Samarreta de cotó amb estampat gràfic frontal de grans dimensions. Tall regular i coll rodó reforçat. Peça d\'expressió artística per al dia a dia.',
        specs: ['100% Cotó', 'Tall regular', 'Estampat frontal', 'Rentat 40°'],
        img: 'https://static.bershka.net/4/photos2/2025/I/0/1/p/2775/665/800/2775665800_2_1_8.jpg'
    },
    'home-5': {
        nom: 'Suèter Textura', preu: 35.99, categoria: 'Home', badge: 'Nou',
        desc: 'Suèter de punt gruixut amb textura en relleu i coll rodó. La seva calidesa i el seu tacte suau el converteixen en la peça perfecta per a les nits fredes.',
        specs: ['60% Acrílic', '40% Llana', 'Coll rodó', 'Rentat a mà'],
        img: 'https://static.bershka.net/4/photos2/2025/I/0/1/p/2775/060/800/2775060800_2_1_8.jpg'
    },
    'home-6': {
        nom: 'Jeans Straight', preu: 35.99, categoria: 'Home', badge: '',
        desc: 'Jeans de tall straight fit amb acabat slight wash. Cintura mitja i caiguda recta que afavoreix tots els tipus de cos. Un clàssic que mai passa de moda.',
        specs: ['99% Cotó', '1% Elastà', 'Tall straight', 'Cintura mitja'],
        img: 'https://static.bershka.net/4/photos2/2025/I/0/1/p/2775/821/800/2775821800_2_1_8.jpg'
    },
    'home-7': {
        nom: 'Hoodie Bàsic', preu: 29.99, categoria: 'Home', badge: '',
        desc: 'Hoodie de cotó brushed amb capucha doble i cangur frontal. El bàsic definitiu per a qualsevol armari masculí, disponible en múltiples colors de temporada.',
        specs: ['80% Cotó', '20% Polièster', 'Capucha doble', 'Tall regular'],
        img: 'https://static.bershka.net/4/photos2/2025/I/0/1/p/2775/617/040/2775617040_2_1_8.jpg'
    },
    'home-8': {
        nom: 'Americana Casual', preu: 65.99, categoria: 'Home', badge: 'Premium',
        desc: 'Americana de tall casual en teixit texturitzat. La seva construcció descontruïda la fa còmoda i lleugera, perfecta per a un look smart casual sense esforç.',
        specs: ['55% Polièster', '45% Viscosa', 'Sense folre', 'Tall casual'],
        img: 'https://static.bershka.net/4/photos2/2025/I/0/1/p/2775/504/800/2775504800_2_1_8.jpg'
    },

    /* ===== NENS ===== */
    'nens-1': {
        nom: 'Samarreta Print', preu: 12.99, categoria: 'Nens', badge: '',
        desc: 'Samarreta de cotó amb estampat frontal de personatge animat. Tints no tòxics i teixit suau certificat per a pells infantils. Disponible en talls 4-14 anys.',
        specs: ['100% Cotó orgànic', 'Certificat OEKO-TEX', 'Talls 4-14A', 'Rentat 40°'],
        img: 'https://static.bershka.net/4/photos2/2025/I/0/1/p/2700/665/330/2700665330_2_1_8.jpg'
    },
    'nens-2': {
        nom: 'Jaqueta Bomber Nens', preu: 35.99, categoria: 'Nens', badge: 'Nou',
        desc: 'Versió mini de la bomber més popular de la temporada. Lleugera, resistent i amb butxaques pràctiques per a les aventures quotidianes dels més petits.',
        specs: ['Teixit tècnic', 'Resistent al vent', 'Talls 6-14A', 'Màquina 30°'],
        img: 'https://static.bershka.net/4/photos2/2025/I/0/1/p/2700/504/040/2700504040_2_1_8.jpg'
    },
    'nens-3': {
        nom: 'Pantalons Jogger', preu: 19.99, categoria: 'Nens', badge: '',
        desc: 'Pantalons jogger de felpa suau amb cintura elàstica i butxaques laterals. Còmodes per al joc i per a l\'escola, disponibles en diversos colors.',
        specs: ['80% Cotó', '20% Polièster', 'Cintura elàstica', 'Talls 4-14A'],
        img: 'https://static.bershka.net/4/photos2/2025/I/0/1/p/2700/558/040/2700558040_2_1_8.jpg'
    },

    /* ===== NENES ===== */
    'nenes-1': {
        nom: 'Vestit Floral', preu: 22.99, categoria: 'Nenes', badge: '',
        desc: 'Vestit de cotó amb estampat floral i falda amb vol. Tancament de cremallera al dors i brodats decoratius al pit. Ideal per a celebracions i events especials.',
        specs: ['100% Cotó', 'Estampat floral', 'Talls 4-12A', 'Rentat suau'],
        img: 'https://static.bershka.net/4/photos2/2025/I/0/1/p/2701/811/091/2701811091_2_1_8.jpg'
    },
    'nenes-2': {
        nom: 'Set Sudadera+Legging', preu: 28.99, categoria: 'Nenes', badge: 'Nou',
        desc: 'Conjunt coordinat de sudadera i legging a joc. Colors pastel de temporada, teixits suaus i elàstics que permeten total llibertat de moviment.',
        specs: ['80% Cotó', '20% Polièster', 'Set 2 peces', 'Talls 4-12A'],
        img: 'https://static.bershka.net/4/photos2/2025/I/0/1/p/2701/617/091/2701617091_2_1_8.jpg'
    },
    'nenes-3': {
        nom: 'Jaqueta Teddy', preu: 39.99, categoria: 'Nenes', badge: 'Bestseller',
        desc: 'Jaqueta de peluix teddy suavíssima amb coll alt i butxaques. Una de les peces més desitjades de la col·lecció infantil, tan calenta com un abraçada.',
        specs: ['100% Polièster', 'Efecte teddy', 'Coll alt', 'Talls 4-12A'],
        img: 'https://static.bershka.net/4/photos2/2025/I/0/1/p/2701/504/091/2701504091_2_1_8.jpg'
    },
};

// Fallback per si la imatge de Bershka no carrega (Unsplash per categoria)
const FALLBACKS = {
    'Dona':  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600',
    'Home':  'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=600',
    'Nens':  'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600',
    'Nenes': 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=600',
};

/* ============ RENDER PRODUCTES ============ */
function renderProduct(id) {
    const p = PRODUCTS[id];
    return `
    <div class="product fade-in" onclick="openModal('${id}')" tabindex="0" role="button" aria-label="Veure ${p.nom}">
        <div class="product-img-wrap">
            <img src="${p.img}" alt="${p.nom}" loading="lazy"
                 onerror="this.src='${FALLBACKS[p.categoria]}'">
            <div class="product-overlay"><span class="overlay-hint">Veure detalls</span></div>
            ${p.badge ? `<span class="grid-badge">${p.badge}</span>` : ''}
        </div>
        <div class="product-info">
            <h3>${p.nom}</h3>
            <p class="price">${p.preu.toFixed(2)} €</p>
        </div>
    </div>`;
}

function renderGrid(gridId, ids) {
    const el = document.getElementById(gridId);
    if (!el) return;
    el.innerHTML = ids.map(renderProduct).join('');
    el.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    el.querySelectorAll('.product').forEach(el => {
        el.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
        });
    });
}

/* ============ INIT ============ */
window.addEventListener('DOMContentLoaded', () => {
    renderGrid('grid-dona',  ['dona-1','dona-2','dona-3','dona-4','dona-5','dona-6','dona-7','dona-8']);
    renderGrid('grid-home',  ['home-1','home-2','home-3','home-4','home-5','home-6','home-7','home-8']);
    renderGrid('grid-nens',  ['nens-1','nens-2','nens-3']);
    renderGrid('grid-nenes', ['nenes-1','nenes-2','nenes-3']);
});

/* ============ SEARCH ============ */
let searchOpen = false;

function toggleSearch() {
    searchOpen = !searchOpen;
    const bar = document.getElementById('searchBar');
    bar.classList.toggle('open', searchOpen);
    if (searchOpen) {
        setTimeout(() => document.getElementById('searchInput').focus(), 300);
    } else {
        clearSearch();
    }
}

function handleSearch(val) {
    const clear = document.getElementById('searchClear');
    clear.classList.toggle('visible', val.length > 0);

    if (val.trim().length < 2) {
        document.getElementById('searchResults').innerHTML = '';
        return;
    }

    const q = val.toLowerCase();
    const matches = Object.entries(PRODUCTS).filter(([, p]) =>
        p.nom.toLowerCase().includes(q) ||
        p.categoria.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q)
    );

    renderSearchPills(matches, val);
}

function renderSearchPills(matches, query) {
    const el = document.getElementById('searchResults');
    if (matches.length === 0) {
        el.innerHTML = `<span class="search-no-results">Cap resultat per a "${query}"</span>`;
        return;
    }

    el.innerHTML = matches.slice(0, 8).map(([id, p], i) => `
        <div class="search-pill" onclick="openModal('${id}'); toggleSearch();" style="animation-delay:${i*40}ms">
            <img src="${p.img}" alt="${p.nom}" onerror="this.src='${FALLBACKS[p.categoria]}'">
            <div class="search-pill-info">
                <span class="search-pill-name">${highlight(p.nom, query)}</span>
                <span class="search-pill-price">${p.preu.toFixed(2)} €</span>
            </div>
        </div>
    `).join('');

    // "Veure tots" si hi ha més de 8
    if (matches.length > 8) {
        el.innerHTML += `<div class="search-pill" onclick="showSearchSection('${query}')" style="animation-delay:320ms; border-style: dashed;">
            <div class="search-pill-info">
                <span class="search-pill-name">Veure tots (${matches.length})</span>
                <span class="search-pill-price">→</span>
            </div>
        </div>`;
    }
}

function highlight(text, query) {
    const re = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(re, '<mark>$1</mark>');
}

function clearSearch() {
    const input = document.getElementById('searchInput');
    input.value = '';
    document.getElementById('searchResults').innerHTML = '';
    document.getElementById('searchClear').classList.remove('visible');
}

function searchKeyNav(e) {
    if (e.key === 'Escape') { toggleSearch(); }
    if (e.key === 'Enter') {
        const val = document.getElementById('searchInput').value.trim();
        if (val.length >= 2) { showSearchSection(val); toggleSearch(); }
    }
}

function showSearchSection(query) {
    const q = query.toLowerCase();
    const matches = Object.entries(PRODUCTS).filter(([, p]) =>
        p.nom.toLowerCase().includes(q) ||
        p.categoria.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q)
    );

    document.getElementById('searchSectionTitle').textContent =
        `"${query}" — ${matches.length} resultat${matches.length !== 1 ? 's' : ''}`;

    const grid = document.getElementById('searchGrid');
    grid.innerHTML = matches.map(([id]) => renderProduct(id)).join('');
    grid.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    document.getElementById('searchSection').style.display = 'block';
    document.getElementById('searchSection').scrollIntoView({ behavior: 'smooth' });
}

function closeSearchSection() {
    document.getElementById('searchSection').style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ============ MODAL ============ */
let currentModalProduct = null;

function openModal(id) {
    const p = PRODUCTS[id];
    if (!p) return;
    currentModalProduct = p;

    document.getElementById('modalImg').src = p.img;
    document.getElementById('modalImg').onerror = function() {
        this.src = FALLBACKS[p.categoria];
    };
    document.getElementById('modalImg').alt = p.nom;
    document.getElementById('modalCategory').textContent = p.categoria;
    document.getElementById('modalTitle').textContent = p.nom;
    document.getElementById('modalPrice').textContent = p.preu.toFixed(2) + ' €';
    document.getElementById('modalDesc').textContent = p.desc;
    document.getElementById('modalBadge').textContent = p.badge;
    document.getElementById('modalBadge').style.display = p.badge ? 'block' : 'none';
    document.getElementById('modalSpecs').innerHTML = p.specs.map(s => `<span class="spec-tag">${s}</span>`).join('');

    document.getElementById('modalOverlay').classList.add('active');
    document.getElementById('productModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('active');
    document.getElementById('productModal').classList.remove('active');
    document.body.style.overflow = '';
    currentModalProduct = null;
}

function addFromModal() {
    if (!currentModalProduct) return;
    afegir(currentModalProduct.nom, currentModalProduct.preu);
    closeModal();
}

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
});

/* ============ CART ============ */
let cart = [];

// Millora: guardar la cistella encara que es recarregui la pàgina
let cart = JSON.parse(localStorage.getItem('ione_cart')) || [];

function toggleCart() {
const sidebar = document.getElementById('cartSidebar');
const overlay = document.getElementById('cartOverlay');

sidebar.classList.toggle('active');
overlay.classList.toggle('active');
    document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : '';

    document.body.style.overflow =
        sidebar.classList.contains('active') ? 'hidden' : '';
}

function afegir(nom, preu) {
    cart.push({ nom, preu, id: Date.now() });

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
    showToast(`${nom} afegit ·`);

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
        itemsEl.innerHTML = '<p class="cart-empty">La cistella és buida</p>';
        itemsEl.innerHTML =
            '<p class="cart-empty">La cistella és buida</p>';

footerEl.style.display = 'none';
return;
}

footerEl.style.display = 'block';
    const total = cart.reduce((sum, item) => sum + item.preu, 0);
    totalEl.textContent = total.toFixed(2) + ' €';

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
            <button class="cart-item-remove" onclick="eliminarItem(${item.id})">Eliminar</button>

            <button
                class="cart-item-remove"
                onclick="eliminarItem(${item.id})">
                Eliminar
            </button>
       </div>
   `).join('');
}

function eliminarItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function checkout() {
    showToast('Gràcies per la teva compra! ✓');
    cart = [];
    updateCart();
    toggleCart();
}

/* ============ LOGIN ============ */
function login() {
    const email = document.getElementById('emailInput').value;
    const pass = document.getElementById('passInput').value;
    if (!email || !pass) { showToast('Omple tots els camps'); return; }
    showToast('Sessió iniciada correctament ✓');
}

function idioma(lang) {
    const noms = { ca: 'Català', es: 'Español', en: 'English' };
    showToast('Idioma: ' + (noms[lang] || lang));
}

function scrollToProducts() {
    document.getElementById('dona').scrollIntoView({ behavior: 'smooth' });
}

/* ============ TOAST ============ */
let toastTimeout;
function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ============ SCROLL ANIMATIONS ============ */
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting)
            setTimeout(() => entry.target.classList.add('visible'), i * 80);
    });
}, { threshold: 0.08 });

/* ============ HEADER EFFECT ============ */
window.addEventListener('scroll', () => {
    document.querySelector('header').style.borderBottom = window.scrollY > 50
        ? '1px solid rgba(201,168,76,0.4)'
        : '1px solid rgba(201,168,76,0.2)';
});

/* ============ GRID BADGE CSS (injectat dinàmicament) ============ */
const style = document.createElement('style');
style.textContent = `.grid-badge {
    position: absolute; top: 14px; left: 14px;
    background: var(--gold); color: var(--charcoal);
    font-size: 9px; letter-spacing: 2px; font-weight: 700;
    text-transform: uppercase; padding: 4px 10px;
    font-family: var(--font-body); z-index: 1;
}`;
document.head.appendChild(style);

/* ============ VOICE SEARCH ============ */
let recognition = null;
let isListening = false;

function toggleVoice() {
    // Check browser support
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        showToast('El teu navegador no suporta la cerca per veu');
        return;
    }
    cart = cart.filter(
        item => item.id !== id
    );

    if (isListening) {
        stopVoice();
    } else {
        startVoice(SpeechRecognition);
    }
    updateCart();
}

function startVoice(SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.lang = 'ca-ES';  // Català primer
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.continuous = false;

    const micBtn   = document.getElementById('micBtn');
    const micWaves = document.getElementById('micWaves');
    const input    = document.getElementById('searchInput');
function checkout() {

    recognition.onstart = () => {
        isListening = true;
        micBtn.classList.add('listening');
        micWaves.classList.add('active');
        input.classList.add('listening');
        input.placeholder = 'Escoltant...';
        // Make sure search bar is open
        if (!searchOpen) toggleSearch();
    };
    showToast('✓ Compra realitzada correctament');

    recognition.onresult = (event) => {
        const transcript = Array.from(event.results)
            .map(r => r[0].transcript)
            .join('');
        input.value = transcript;
        handleSearch(transcript);
    };
    cart = [];

    recognition.onend = () => {
        stopVoice();
        // If there's text, run a full search
        const val = input.value.trim();
        if (val.length >= 2) {
            handleSearch(val);
        }
    };
    localStorage.removeItem('ione_cart');

    recognition.onerror = (e) => {
        stopVoice();
        if (e.error === 'not-allowed') {
            showToast('Necessites permetre l\'accés al micròfon');
        } else if (e.error === 'no-speech') {
            showToast('No s\'ha detectat cap veu, torna-ho a intentar');
        } else {
            showToast('Error de reconeixement: ' + e.error);
        }
    };
    updateCart();

    // Try catalan, fallback to spanish
    recognition.lang = 'ca-ES';
    try {
        recognition.start();
    } catch(err) {
        recognition.lang = 'es-ES';
        recognition.start();
    }
    toggleCart();
}

function stopVoice() {
    isListening = false;
    const micBtn   = document.getElementById('micBtn');
    const micWaves = document.getElementById('micWaves');
    const input    = document.getElementById('searchInput');

    micBtn.classList.remove('listening');
    micWaves.classList.remove('active');
    input.classList.remove('listening');
    input.placeholder = 'Cerca productes...';

    if (recognition) {
        try { recognition.stop(); } catch(e) {}
        recognition = null;
    }
}
// Carregar la cistella quan s'obre la web
window.addEventListener('DOMContentLoaded', () => {
    updateCart();
});
