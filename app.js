const instagramUrl = "https://www.instagram.com/mashahirgold/";

const products = [
  // عکس محصول دستبند ۱
  { name: "دستبند مدل ۱", category: "دستبند", image: "images/products/bracelet-01.jpg" },
  // عکس محصول دستبند ۲
  { name: "دستبند مدل ۲", category: "دستبند", image: "images/products/bracelet-02.jpg" },
  // عکس محصول دستبند ۳
  { name: "دستبند مدل ۳", category: "دستبند", image: "images/products/bracelet-03.jpg" },
  // عکس محصول دستبند ۴
  { name: "دستبند مدل ۴", category: "دستبند", image: "images/products/bracelet-04.jpg" },

  // عکس محصول زنجیر ۱
  { name: "زنجیر مدل ۱", category: "زنجیر", image: "images/products/chain-01.jpg" },
  // عکس محصول زنجیر ۲
  { name: "زنجیر مدل ۲", category: "زنجیر", image: "images/products/chain-02.jpg" },
  // عکس محصول زنجیر ۳
  { name: "زنجیر مدل ۳", category: "زنجیر", image: "images/products/chain-03.jpg" },
  // عکس محصول زنجیر ۴
  { name: "زنجیر مدل ۴", category: "زنجیر", image: "images/products/chain-04.jpg" },

  // عکس محصول انگشتر ۱
  { name: "انگشتر مدل ۱", category: "انگشتر", image: "images/products/RING (1).jpg" },
  // عکس محصول انگشتر ۲
  { name: "انگشتر مدل ۲", category: "انگشتر", image: "images/products/RING (2).jpg" },
  // عکس محصول انگشتر ۳
  { name: "انگشتر مدل ۳", category: "انگشتر", image: "images/products/RING (3).jpg" },
  // عکس محصول انگشتر ۴
  { name: "انگشتر مدل ۴", category: "انگشتر", image: "images/products/RING (4).jpg" },

  // عکس محصول گوشواره ۱
  { name: "گوشواره مدل ۱", category: "گوشواره", image: "images/products/earring-01.jpg" },
  // عکس محصول گوشواره ۲
  { name: "گوشواره مدل ۲", category: "گوشواره", image: "images/products/earring-02.jpg" },
  // عکس محصول گوشواره ۳
  { name: "گوشواره مدل ۳", category: "گوشواره", image: "images/products/earring-03.jpg" },
  // عکس محصول گوشواره ۴
  { name: "گوشواره مدل ۴", category: "گوشواره", image: "images/products/earring-04.jpg" },

  // عکس محصول سرویس ۱
  { name: "سرویس مدل ۱", category: "سرویس", image: "images/products/set-01.jpg" },
  // عکس محصول سرویس ۲
  { name: "سرویس مدل ۲", category: "سرویس", image: "images/products/set-02.jpg" },

  // عکس محصول پلاک ۱
  { name: "پلاک مدل ۱", category: "پلاک", image: "images/products/pendant-01.jpg" },
  // عکس محصول پلاک ۲
  { name: "پلاک مدل ۲", category: "پلاک", image: "images/products/pendant-02.jpg" }
];

const filtersElement = document.getElementById("filters");
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");

const categories = ["همه", ...new Set(products.map(product => product.category))];
let selectedCategory = "همه";

function renderFilters() {
  filtersElement.innerHTML = categories.map(category => `
    <button class="filter-button ${category === selectedCategory ? "active" : ""}"
            data-category="${category}">
      ${category}
    </button>
  `).join("");

  filtersElement.querySelectorAll("[data-category]").forEach(button => {
    button.addEventListener("click", () => {
      selectedCategory = button.dataset.category;
      renderFilters();
      renderProducts();
    });
  });
}

function renderProducts() {
  const query = searchInput.value.trim();

  const visibleProducts = products.filter(product => {
    const matchesCategory =
      selectedCategory === "همه" || product.category === selectedCategory;
    const matchesSearch = product.name.includes(query);
    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = visibleProducts.map((product, index) => `
    <article class="product-card">
      <div class="product-image">
        <span class="product-index">${String(index + 1).padStart(2, "0")}</span>
        <img src="${product.image}" alt="${product.name}" loading="lazy"
             onerror="this.style.display='none'">
      </div>
      <div class="product-info">
        <div class="product-meta">
          <span>${product.category}</span>
          <span>مشاهیرگلد</span>
        </div>
        <h3>${product.name}</h3>
        <a class="product-link" href="${instagramUrl}" target="_blank" rel="noopener">
          استعلام قیمت و موجودی ↗
        </a>
      </div>
    </article>
  `).join("") || "<p>مدلی با این جست‌وجو پیدا نشد.</p>";
}

document.querySelectorAll("[data-pick-category]").forEach(card => {
  card.addEventListener("click", () => {
    selectedCategory = card.dataset.pickCategory;
    renderFilters();
    renderProducts();
  });
});

searchInput.addEventListener("input", renderProducts);

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("open");
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => mainNav.classList.remove("open"));
});

function updateVisitClock() {
  const date = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    timeZone: "Asia/Tehran",
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(new Date());

  document.getElementById("visitClock").textContent = `امروز در اهواز · ${date}`;
}

renderFilters();
renderProducts();
updateVisitClock();
