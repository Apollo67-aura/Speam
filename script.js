const games = [
    {
        id: 1,
        title: "Cyber Future",
        category: "FPS",
        price: 199,
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070",
        description: "Um jogo futurista extremamente imersivo.",
        requirements: "RTX 3060 / 16GB RAM"
    },
    {
        id: 2,
        title: "Dark Racer",
        category: "Corrida",
        price: 149,
        image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2071",
        description: "Corridas ilegais em cidades neon.",
        requirements: "GTX 1660 / 8GB RAM"
    },
    {
        id: 3,
        title: "Night Survival",
        category: "Terror",
        price: 99,
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070",
        description: "Sobreviva ao terror psicológico.",
        requirements: "RTX 2060 / 12GB RAM"
    }
];

const gamesContainer = document.getElementById('gamesContainer');
const libraryContainer = document.getElementById('libraryGames');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let library = JSON.parse(localStorage.getItem('library')) || [];

window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loading-screen').style.display = 'none';
    }, 2000);

    renderGames();
    renderLibrary();
    updateCart();
});

function renderGames(){

    gamesContainer.innerHTML = '';

    games.forEach(game => {

        gamesContainer.innerHTML += `
            <div class="game-card">
                <img src="${game.image}">

                <div class="game-info">
                    <h3>${game.title}</h3>
                    <p>${game.category}</p>
                    <div class="price">R$ ${game.price}</div>

                    <div class="game-buttons">
                        <button class="buy-btn" onclick="addToCart(${game.id})">Comprar</button>
                        <button class="library-btn" onclick="addToLibrary(${game.id})">Biblioteca</button>
                    </div>

                    <div class="game-buttons">
                