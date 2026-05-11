const games = [
    {
        id: 1,
        title: "Cyber Nexus 2077",
        category: "FPS",
        price: 249,
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070",
        description: "Entre em uma metrópole cyberpunk dominada por corporações e hackers.",
        requirements: "RTX 3060 / 16GB RAM / i7",
        rating: "9.5"
    },
    {
        id: 2,
        title: "Midnight Racers",
        category: "Corrida",
        price: 189,
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070",
        description: "Corridas ilegais em cidades iluminadas por neon durante a madrugada.",
        requirements: "GTX 1660 / 8GB RAM",
        rating: "9.0"
    },
    {
        id: 3,
        title: "Dark Infection",
        category: "Terror",
        price: 129,
        image: "https://images.unsplash.com/photo-1520034475321-cbe63696469a?q=80&w=1974",
        description: "Sobreviva a um hospital abandonado tomado por criaturas mutantes.",
        requirements: "RTX 2060 / 12GB RAM",
        rating: "8.8"
    },
    {
        id: 4,
        title: "Kingdom of Blades",
        category: "RPG",
        price: 299,
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?q=80&w=2025",
        description: "Explore um reino medieval gigantesco cheio de magia e guerras épicas.",
        requirements: "RTX 4070 / 32GB RAM",
        rating: "9.8"
    },
    {
        id: 5,
        title: "Operation Ghost",
        category: "Ação",
        price: 219,
        image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2071",
        description: "Missões táticas secretas em zonas militares ultra perigosas.",
        requirements: "RTX 3060 / 16GB RAM",
        rating: "9.2"
    },
    {
        id: 6,
        title: "Pixel Survivors",
        category: "Indie",
        price: 59,
        image: "https://images.unsplash.com/photo-1511882150382-421056c89033?q=80&w=2070",
        description: "Um indie viciante com sobrevivência, crafting e exploração infinita.",
        requirements: "GTX 1050 / 8GB RAM",
        rating: "8.9"
    }
];

const gamesContainer = document.getElementById('gamesContainer');
const libraryCont