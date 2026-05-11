// Carrinho LocalStorage

let cart = JSON.parse(localStorage.getItem("speamCart")) || [];

const cartCount = document.getElementById("cart-count");

function updateCart(){
  cartCount.innerText = cart.length;

  localStorage.setItem("speamCart", JSON.stringify(cart));
}

updateCart();

// Botões comprar

const buyButtons = document.querySelectorAll(".buy-btn");

buyButtons.forEach(button => {

  button.addEventListener("click", () => {

    const game = {
      name: button.dataset.name,
      price: button.dataset.price
    };

    cart.push(game);

    updateCart();

    button.innerText = "Adicionado!";
    button.style.background = "#00cc66";

    setTimeout(() => {
      button.innerText = "Comprar";
      button.style.background = "#00aaff";
    }, 1500);

  });

});

// Pesquisa

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", () => {

  const value = searchInput.value.toLowerCase();

  const cards = document.querySelectorAll(".game-card");

  cards.forEach(card => {

    const title = card.querySelector("h3").innerText.toLowerCase();

    if(title.includes(value)){
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }

  });

});

// Scroll Animation

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }

  });

});

document.querySelectorAll(".game-card").forEach(card => {
  observer.observe(card);
});

// Hero Animation

const heroTitle = document.querySelector(".hero h1");

setInterval(() => {

  heroTitle.style.opacity = "0.7";

  setTimeout(() => {
    heroTitle.style.opacity = "1";
  }, 500);

}, 2000);