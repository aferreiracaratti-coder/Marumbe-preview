const products = [
  {
    name: "Conjunto upcycle camo",
    price: "R$ 289",
    tag: "one of one",
    image: "assets/images/producto-2-conjunto-upcycling.jpg",
    description: "Conjunto artesanal com recortes assimétricos, malha texturizada, argolas metálicas e saia em camuflado. Peça única de presença forte."
  },
  {
    name: "Top patchwork oncinha",
    price: "R$ 159",
    tag: "custom",
    image: "assets/images/producto-8-marumbe.jpg",
    description: "Top preto com painel animal print, costuras expostas, correntes e acabamento cru. Uma leitura feminina e alternativa do rework."
  },
  {
    name: "Mini saia renda areia",
    price: "R$ 219",
    tag: "upcycle",
    image: "assets/images/producto-3-minisaia.jpg",
    description: "Mini saia em tons terrosos com renda aplicada, ilhoses, correntes e pingentes. Volume leve com detalhes de atelier."
  },
  {
    name: "Saia tule bege",
    price: "R$ 229",
    tag: "feito à mão",
    image: "assets/images/producto-5-marumbe-saia.jpg",
    description: "Saia em camadas com tule, metais e laços delicados. Contraste entre textura suave e ferragens frias."
  },
  {
    name: "Camiseta metal reworked",
    price: "R$ 179",
    tag: "archive",
    image: "assets/images/producto-7-marumbe.jpg",
    description: "Camiseta preta reconstruída com costuras aparentes, ilhoses e alfinetes. Gráfico pesado com acabamento manual."
  },
  {
    name: "Colete marrom aberto",
    price: "R$ 169",
    tag: "custom",
    image: "assets/images/producto-6-marumbe.jpg",
    description: "Colete canelado com abertura orgânica, costura contrastante, metais e pingentes. Silhueta crua e artesanal."
  },
  {
    name: "Camisa azul gráfica",
    price: "R$ 189",
    tag: "pintura",
    image: "assets/images/producto-6b-marumbe.jpg",
    description: "Camisa azul com grafismo branco e corrente aplicada no bolso. Peça ampla, limpa e autoral."
  },
  {
    name: "Corset jornal vinho",
    price: "R$ 199",
    tag: "one of one",
    image: "assets/images/producto-4-marumbe.jpg",
    description: "Top corset com estampa gráfica, mangas soltas e detalhe de estrela. Vinho escuro, textura e acabamento de arquivo."
  }
];

const grid = document.querySelector("#productGrid");
const modal = document.querySelector("#productModal");
const modalImage = document.querySelector("#modalImage");
const modalTitle = document.querySelector("#modalTitle");
const modalPrice = document.querySelector("#modalPrice");
const modalTag = document.querySelector("#modalTag");
const modalDescription = document.querySelector("#modalDescription");

function renderProducts() {
  grid.innerHTML = products
    .map((product, index) => `
      <article class="product-card" style="animation-delay: ${index * 55}ms">
        <div class="product-media">
          <img src="${product.image}" alt="${product.name}" loading="${index < 4 ? "eager" : "lazy"}" />
        </div>
        <div class="product-info">
          <h3>${product.name}</h3>
          <div class="product-meta">
            <span>${product.tag}</span>
            <span class="product-price">${product.price}</span>
          </div>
          <button class="link-btn" type="button" data-product="${index}">ver más</button>
        </div>
      </article>
    `)
    .join("");
}

function openModal(product) {
  modalImage.src = product.image;
  modalImage.alt = product.name;
  modalTitle.textContent = product.name;
  modalPrice.textContent = product.price;
  modalTag.textContent = product.tag;
  modalDescription.textContent = product.description;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");
}

renderProducts();

grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-product]");
  if (!button) return;
  openModal(products[Number(button.dataset.product)]);
});

document.querySelectorAll("[data-close-modal]").forEach((control) => {
  control.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeModal();
  }
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".section-reveal").forEach((section) => {
  revealObserver.observe(section);
});
