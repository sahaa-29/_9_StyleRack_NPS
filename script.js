const CART_STORAGE_KEY = "nira-cart-v3";
const WISHLIST_STORAGE_KEY = "nira-wishlist-v1";
const SHIPPING_FEE = 99;
const FREE_SHIPPING_THRESHOLD = 2999;

const products = [
  {
    id: 1,
    name: "The Heirloom Silk Saree",
    category: "Women",
    type: "Sarees",
    price: 8499,
    description: "A fluid silk-blend drape with a hand-finished border, made for celebrations and keepsake moments.",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=82",
    sizes: ["Free size", "S", "M", "L"],
    colors: ["Rose", "Ivory", "Sage"],
    badge: "NIRA EDIT",
  },
  {
    id: 2,
    name: "Meera Cotton Kurti",
    category: "Women",
    type: "Kurtis",
    price: 1899,
    description: "Soft breathable cotton, an easy straight cut, and delicate print for everyday elegance.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=82",
    sizes: ["XXS", "XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"],
    colors: ["Indigo", "Ivory", "Terracotta"],
  },
  {
    id: 3,
    name: "Sculpted City Dress",
    category: "Women",
    type: "Western wear",
    price: 3299,
    description: "A modern, softly structured silhouette with a flattering waist and effortless movement.",
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=82",
    sizes: ["XXS", "XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"],
    colors: ["Black", "Rose", "Sage"],
    badge: "BESTSELLER",
  },
  {
    id: 4,
    name: "Afterglow Midi Dress",
    category: "Women",
    type: "Dresses",
    price: 3799,
    description: "A softly draped occasion dress designed to feel as beautiful at dinner as it does on the dance floor.",
    image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=82",
    sizes: ["XXS", "XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"],
    colors: ["Blush", "Midnight", "Champagne"],
  },
  {
    id: 5,
    name: "Gulabi Embroidered Set",
    category: "Women",
    type: "Ethnic wear",
    price: 5299,
    description: "An easy three-piece festive set with fine embroidery and a soft, lightweight lining.",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=82",
    sizes: ["XXS", "XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"],
    colors: ["Rose", "Ivory", "Deep wine"],
  },
  {
    id: 6,
    name: "Saanjh Woven Saree",
    category: "Women",
    type: "Sarees",
    price: 6999,
    description: "A timeless woven saree with a modern, understated finish and an elegant fall.",
    image: "https://images.unsplash.com/photo-1739429942851-9083ee185d3d?auto=format&fit=crop&w=900&q=82",
    sizes: ["Free size", "S", "M", "L"],
    colors: ["Sage", "Plum", "Sand"],
  },
  {
    id: 7,
    name: "Everyday Linen Kurta",
    category: "Women",
    type: "Kurtis",
    price: 2199,
    description: "A relaxed linen-cotton layer with clean lines and thoughtful pockets for your everyday rhythm.",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=82",
    sizes: ["XXS", "XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"],
    colors: ["Ivory", "Olive", "Clay"],
  },
  {
    id: 8,
    name: "The Everyday Oxford",
    category: "Men",
    type: "Shirts",
    price: 2199,
    description: "A crisp cotton oxford that moves easily from weekday plans to unhurried weekends.",
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=82",
    sizes: ["XXS", "XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"],
    colors: ["White", "Blue", "Sand"],
  },
  {
    id: 9,
    name: "Relaxed Linen Shirt",
    category: "Men",
    type: "Shirts",
    price: 2499,
    description: "Lightweight linen with a relaxed shoulder and an easy drape for warmer days.",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=82",
    sizes: ["XXS", "XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"],
    colors: ["Ivory", "Olive", "Blue"],
    badge: "NEW",
  },
  {
    id: 10,
    name: "Essential Cotton Tee",
    category: "Men",
    type: "T-shirts",
    price: 999,
    description: "A soft, substantial cotton tee with a clean neckline and a dependable everyday fit.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=82",
    sizes: ["XXS", "XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"],
    colors: ["White", "Black", "Taupe"],
  },
  {
    id: 11,
    name: "Weekend Polo",
    category: "Men",
    type: "T-shirts",
    price: 1499,
    description: "A refined cotton polo with a soft collar and understated details.",
    image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=82",
    sizes: ["XXS", "XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"],
    colors: ["Navy", "Cream", "Forest"],
  },
  {
    id: 12,
    name: "Tailored Cotton Trousers",
    category: "Men",
    type: "Trousers",
    price: 2799,
    description: "A versatile straight-leg trouser with a clean front and comfortable all-day structure.",
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=82",
    sizes: ["XXS", "XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"],
    colors: ["Charcoal", "Sand", "Navy"],
  },
  {
    id: 13,
    name: "Evening Tailored Suit",
    category: "Men",
    type: "Suits",
    price: 11999,
    description: "A clean-lined, occasion-ready suit with a considered fit and a quietly confident finish.",
    image: "https://images.unsplash.com/photo-1603189343302-e603f7add05a?auto=format&fit=crop&w=900&q=82",
    sizes: ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"],
    colors: ["Black", "Midnight", "Stone"],
    badge: "ATELIER",
  },
  {
    id: 14,
    name: "Aarav Occasion Kurta",
    category: "Men",
    type: "Traditional wear",
    price: 4999,
    description: "A refined traditional kurta with a subtle texture, designed for gatherings and celebrations.",
    image: "https://images.unsplash.com/photo-1729347917808-e3e35a462fec?auto=format&fit=crop&w=900&q=82",
    sizes: ["XXS", "XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"],
    colors: ["Ivory", "Sage", "Maroon"],
  },
  {
    id: 15,
    name: "Little Explorer Set",
    category: "Kids",
    type: "Boys' clothing",
    price: 1299,
    description: "A breathable tee and easy pull-on shorts made for little plans that turn into big adventures.",
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=82",
    sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y", "6-7Y", "7-8Y", "8-9Y"],
    colors: ["Blue", "Sage", "Rust"],
  },
  {
    id: 16,
    name: "Petal Party Dress",
    category: "Kids",
    type: "Girls' clothing",
    price: 1799,
    description: "A soft party dress with a floaty skirt, comfortable lining, and sweet little details.",
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=82",
    sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y", "6-7Y", "7-8Y", "8-9Y"],
    colors: ["Blush", "Ivory", "Lilac"],
  },
  {
    id: 17,
    name: "Sunday Playwear",
    category: "Kids",
    type: "Casual wear",
    price: 1099,
    description: "Soft jersey separates with room to run, play, and make the afternoon their own.",
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=82",
    sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y", "6-7Y", "7-8Y", "8-9Y"],
    colors: ["Butter", "Sky", "Rose"],
  },
  {
    id: 18,
    name: "Little Celebration Set",
    category: "Kids",
    type: "Party wear",
    price: 2299,
    description: "A celebration-ready set with soft structure, gentle details, and comfort built in.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=82",
    sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y", "6-7Y", "7-8Y", "8-9Y"],
    colors: ["Ivory", "Rose", "Sage"],
  },
  {
    id: 19,
    name: "First Days Cotton Romper",
    category: "Infants",
    type: "Newborn clothing",
    price: 899,
    description: "A gentle cotton romper with easy openings for soft, comfortable first days.",
    image: "https://images.unsplash.com/photo-1622290291720-ac961c43ee30?auto=format&fit=crop&w=900&q=82",
    sizes: ["Newborn", "0-3M", "3-6M", "6-12M", "12-18M"],
    colors: ["Cloud", "Blush", "Sage"],
  },
  {
    id: 20,
    name: "Little Bloom Baby Dress",
    category: "Infants",
    type: "Baby dresses",
    price: 1199,
    description: "An airy baby dress in a soft-touch fabric, with room for wiggles and naps.",
    image: "https://images.unsplash.com/photo-1572005658511-783ef941af3b?auto=format&fit=crop&w=900&q=82",
    sizes: ["0-3M", "3-6M", "6-12M", "12-18M", "18-24M"],
    colors: ["Petal", "Ivory", "Butter"],
  },
  {
    id: 21,
    name: "Cloud-Soft Cotton Set",
    category: "Infants",
    type: "Cotton outfits",
    price: 1399,
    description: "A gentle two-piece cotton set designed for naps, cuddles, and the first little outings.",
    image: "https://images.unsplash.com/photo-1622290291165-d341f1938b8a?auto=format&fit=crop&w=900&q=82",
    sizes: ["Newborn", "0-3M", "3-6M", "6-12M", "12-18M", "18-24M"],
    colors: ["Cloud", "Oat", "Soft blue"],
  },
  {
    id: 22,
    name: "Tiny Day-Out Outfit",
    category: "Infants",
    type: "Under 3 years",
    price: 1599,
    description: "A comfortable, easy-care outfit for little ones from newborn through their third year.",
    image: "https://images.unsplash.com/photo-1758513422399-68a0aff34c8d?auto=format&fit=crop&w=900&q=82",
    sizes: ["0-3M", "3-6M", "6-12M", "12-18M", "18-24M", "2-3Y"],
    colors: ["Blue", "Cream", "Sage"],
  },
];

const adultSizes = ["XXS", "XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"];
const kidSizes = ["2-3Y", "3-4Y", "4-5Y", "5-6Y", "6-7Y", "7-8Y", "8-9Y"];
const infantSizes = ["Newborn", "0-3M", "3-6M", "6-12M", "12-18M", "18-24M", "2-3Y"];
const studioColors = ["Ivory", "Sand", "Rose", "Sage", "Navy", "Black", "Terracotta"];
const studioOutfits = [
  "Saree or ethnic set",
  "Kurti or everyday set",
  "Western dress",
  "Shirt and trousers",
  "Suit or occasionwear",
  "Kids' coordinated outfit",
  "Infant cotton outfit",
];

let cart = [];
let wishlist = new Set();
let activeProduct = null;

function formatPrice(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

function readStoredArray(key) {
  const savedValue = localStorage.getItem(key);

  if (!savedValue) {
    return [];
  }

  try {
    const parsedValue = JSON.parse(savedValue);

    if (!Array.isArray(parsedValue)) {
      throw new TypeError("Saved shopping data must be an array.");
    }

    return parsedValue;
  } catch (error) {
    console.error(`Could not load ${key}.`, error);
    return [];
  }
}

function saveCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function saveWishlist() {
  localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify([...wishlist]));
}

function renderOptions(options, selectedValue = "") {
  return options
    .map(
      (option) =>
        `<option value="${option}"${option === selectedValue ? " selected" : ""}>${option}</option>`
    )
    .join("");
}

function renderProduct(product) {
  const isSaved = wishlist.has(product.id);

  return `
    <article class="product-card">
      <figure>
        <div class="product-image-wrap">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
          ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
          <button
            class="wishlist-toggle"
            type="button"
            data-product="${product.id}"
            aria-label="${isSaved ? "Remove from" : "Add to"} wishlist: ${product.name}"
            aria-pressed="${isSaved}"
          >${isSaved ? "♥" : "♡"}</button>
        </div>
        <figcaption>
          <p class="product-category">${product.type}</p>
          <h3 class="product-name">${product.name}</h3>
          <p class="product-price">${formatPrice(product.price)}</p>
          <p class="product-description">${product.description}</p>
          <div class="product-options">
            <label>
              <span class="sr-only">Size</span>
              <select class="product-size" aria-label="Size for ${product.name}">
                ${renderOptions(product.sizes)}
              </select>
            </label>
            <label>
              <span class="sr-only">Colour</span>
              <select class="product-color" aria-label="Colour for ${product.name}">
                ${renderOptions(product.colors)}
              </select>
            </label>
            <label>
              <span class="sr-only">Quantity</span>
              <input class="product-quantity" type="number" min="1" value="1" aria-label="Quantity for ${product.name}" />
            </label>
          </div>
          <div class="product-actions">
            <button class="product-action product-action-add" type="button" data-product-action="add" data-product="${product.id}">Add to bag</button>
            <button class="product-action" type="button" data-product-action="buy" data-product="${product.id}">Buy now</button>
          </div>
          <button class="product-details-button" type="button" data-product-action="details" data-product="${product.id}">View piece details ↗</button>
        </figcaption>
      </figure>
    </article>
  `;
}

function getProductById(id) {
  return products.find((product) => product.id === Number(id));
}

function renderCatalog() {
  const catalog = document.getElementById("product-catalog");

  if (!catalog) {
    return;
  }

  const searchTerm = document.getElementById("product-search").value.trim().toLowerCase();
  const selectedCategory = document.getElementById("category-filter").value;
  const sortBy = document.getElementById("sort-products").value;
  let visibleProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const searchableText = [
      product.name,
      product.category,
      product.type,
      product.description,
      ...product.colors,
    ]
      .join(" ")
      .toLowerCase();

    return matchesCategory && searchableText.includes(searchTerm);
  });

  if (sortBy === "price-low") {
    visibleProducts = visibleProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    visibleProducts = visibleProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === "name") {
    visibleProducts = visibleProducts.sort((a, b) => a.name.localeCompare(b.name));
  }

  catalog.innerHTML = visibleProducts.map(renderProduct).join("");
  document.getElementById("results-count").textContent =
    `${visibleProducts.length} ${visibleProducts.length === 1 ? "piece" : "pieces"} to explore`;
  document.getElementById("no-results").hidden = visibleProducts.length > 0;
}

function renderPreview(containerId, category, limit) {
  const container = document.getElementById(containerId);

  if (!container) {
    return;
  }

  container.innerHTML = products
    .filter((product) => product.category === category)
    .slice(0, limit)
    .map(renderProduct)
    .join("");
}

function renderWishlist() {
  const wishlistGrid = document.getElementById("wishlist-products");
  const emptyMessage = document.getElementById("wishlist-empty");
  const savedProducts = products.filter((product) => wishlist.has(product.id));

  if (!wishlistGrid || !emptyMessage) {
    return;
  }

  wishlistGrid.innerHTML = savedProducts.map(renderProduct).join("");
  emptyMessage.hidden = savedProducts.length > 0;
  document.getElementById("wishlist-count").textContent = savedProducts.length;
}

function addToCart(product, size, color, quantity) {
  const existingItem = cart.find(
    (item) => item.id === product.id && item.size === size && item.color === color
  );

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ id: product.id, size, color, quantity });
  }

  saveCart();
  renderCart();
  document.getElementById("checkout-feedback").textContent = "";
  document.getElementById("order-confirmation").hidden = true;
  document.getElementById("checkout-layout").hidden = false;
}

function renderCart() {
  const cartItems = document.getElementById("cart-items");

  if (!cartItems) {
    return;
  }

  cartItems.innerHTML = cart
    .map((item, index) => {
      const product = getProductById(item.id);

      if (!product) {
        return "";
      }

      return `
        <li class="cart-item">
          <img src="${product.image}" alt="" />
          <div class="cart-item-info">
            <h4>${product.name}</h4>
            <p class="cart-item-meta">${item.size} · ${item.color}</p>
            <div class="cart-line-actions">
              <div class="quantity-stepper" aria-label="Quantity">
                <button type="button" data-cart-action="decrease" data-index="${index}" aria-label="Decrease quantity">−</button>
                <span>${item.quantity}</span>
                <button type="button" data-cart-action="increase" data-index="${index}" aria-label="Increase quantity">+</button>
              </div>
              <strong class="cart-line-price">${formatPrice(product.price * item.quantity)}</strong>
            </div>
            <button class="remove-item" type="button" data-cart-action="remove" data-index="${index}">Remove</button>
          </div>
        </li>
      `;
    })
    .join("");

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => {
    const product = getProductById(item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const emptyMessage = document.getElementById("cart-empty");
  const checkoutButton = document.getElementById("place-order-button");

  document.getElementById("cart-count").textContent = itemCount;
  document.getElementById("cart-subtotal").textContent = formatPrice(subtotal);
  document.getElementById("shipping-fee").textContent =
    shipping === 0 && subtotal > 0 ? "Complimentary" : formatPrice(shipping);
  document.getElementById("cart-total").textContent = formatPrice(total);
  document.getElementById("checkout-total").textContent = formatPrice(total);
  document.getElementById("shipping-hint").textContent =
    subtotal > 0 && subtotal < FREE_SHIPPING_THRESHOLD
      ? `Add ${formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for complimentary shipping.`
      : subtotal >= FREE_SHIPPING_THRESHOLD
        ? "Complimentary shipping unlocked."
        : "";
  emptyMessage.hidden = cart.length > 0;
  checkoutButton.disabled = cart.length === 0;
}

function showProductDetails(product) {
  const dialog = document.getElementById("product-dialog");
  const content = document.getElementById("product-detail-content");

  if (!dialog || !content) {
    return;
  }

  activeProduct = product;
  content.innerHTML = `
    <div class="product-detail-layout">
      <img src="${product.image}" alt="${product.name}" />
      <div class="product-detail-copy">
        <p class="eyebrow">${product.category} · ${product.type}</p>
        <h2 id="product-dialog-title">${product.name}</h2>
        <p class="product-price">${formatPrice(product.price)}</p>
        <p>${product.description}</p>
        <p>Available colours: ${product.colors.join(", ")}</p>
        <div class="detail-option-row">
          <label>Size<select id="detail-size">${renderOptions(product.sizes)}</select></label>
          <label>Colour<select id="detail-color">${renderOptions(product.colors)}</select></label>
        </div>
        <label class="detail-quantity">Quantity<input id="detail-quantity" type="number" min="1" value="1" /></label>
        <button class="button button-dark detail-add-button" type="button" data-detail-add="${product.id}">Add to bag</button>
      </div>
    </div>
  `;

  dialog.showModal();
}

function openCheckout() {
  const dialog = document.getElementById("checkout-dialog");

  document.getElementById("checkout-layout").hidden = false;
  document.getElementById("order-confirmation").hidden = true;
  renderCart();
  dialog.showModal();
}

function toggleWishlist(productId) {
  if (wishlist.has(productId)) {
    wishlist.delete(productId);
  } else {
    wishlist.add(productId);
  }

  saveWishlist();
  renderWishlist();
  renderCatalog();
  renderPreview("women-preview", "Women", 3);
  renderPreview("men-preview", "Men", 3);
  renderPreview("kids-preview", "Kids", 4);
}

function renderFamilyMembers() {
  const container = document.getElementById("family-members");

  if (!container) {
    return;
  }

  const memberCount = Number(document.getElementById("family-member-count").value);
  const sizeOptions = ["Choose size", ...adultSizes, ...kidSizes, ...infantSizes];
  const roles = ["Adult woman", "Adult man", "Girl", "Boy", "Infant", "Other family member"];

  container.innerHTML = Array.from({ length: memberCount }, (_, index) => `
    <fieldset class="member-card">
      <legend>Member ${index + 1}</legend>
      <label>Who is this for?
        <select name="member-${index + 1}-role" required>
          <option value="">Choose</option>${renderOptions(roles)}
        </select>
      </label>
      <label>Outfit
        <select name="member-${index + 1}-outfit" required>
          <option value="">Choose</option>${renderOptions(studioOutfits)}
        </select>
      </label>
      <label>Size
        <select name="member-${index + 1}-size" required>
          <option value="">Choose</option>${renderOptions(sizeOptions.slice(1))}
        </select>
      </label>
      <label>Colour
        <select name="member-${index + 1}-color" required>
          <option value="">Choose</option>${renderOptions(studioColors)}
        </select>
      </label>
    </fieldset>
  `).join("");
}

function showFormFeedback(elementId, message) {
  const feedback = document.getElementById(elementId);

  if (feedback) {
    feedback.textContent = message;
  }
}

function initializeStorefront() {
  cart = readStoredArray(CART_STORAGE_KEY).filter(
    (item) =>
      getProductById(item.id) &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0 &&
      typeof item.size === "string" &&
      typeof item.color === "string"
  );
  wishlist = new Set(
    readStoredArray(WISHLIST_STORAGE_KEY).filter((id) => getProductById(id))
  );

  const categoryFilter = document.getElementById("category-filter");
  const initialCategory = new URLSearchParams(window.location.search).get("category");

  if (categoryFilter && ["Women", "Men", "Kids", "Infants"].includes(initialCategory)) {
    categoryFilter.value = initialCategory;
  }

  renderCatalog();
  renderPreview("women-preview", "Women", 3);
  renderPreview("men-preview", "Men", 3);
  renderPreview("kids-preview", "Kids", 4);
  renderWishlist();
  renderCart();
  renderFamilyMembers();

  document.getElementById("product-search").addEventListener("input", renderCatalog);
  document.getElementById("category-filter").addEventListener("change", renderCatalog);
  document.getElementById("sort-products").addEventListener("change", renderCatalog);
  document.getElementById("family-member-count").addEventListener("change", renderFamilyMembers);

  document.querySelectorAll(".product-grid").forEach((grid) => {
    grid.addEventListener("click", (event) => {
      const wishlistButton = event.target.closest(".wishlist-toggle");

      if (wishlistButton) {
        toggleWishlist(Number(wishlistButton.dataset.product));
        return;
      }

      const actionButton = event.target.closest("[data-product-action]");

      if (!actionButton) {
        return;
      }

      const product = getProductById(actionButton.dataset.product);

      if (actionButton.dataset.productAction === "details") {
        showProductDetails(product);
        return;
      }

      const card = actionButton.closest(".product-card");
      const quantityInput = card.querySelector(".product-quantity");

      if (!quantityInput.checkValidity()) {
        quantityInput.reportValidity();
        return;
      }

      addToCart(
        product,
        card.querySelector(".product-size").value,
        card.querySelector(".product-color").value,
        Number(quantityInput.value)
      );

      if (actionButton.dataset.productAction === "buy") {
        openCheckout();
      } else {
        const originalLabel = actionButton.textContent;
        actionButton.textContent = "Added";
        window.setTimeout(() => {
          actionButton.textContent = originalLabel;
        }, 850);
      }
    });
  });

  document.querySelectorAll("[data-category-jump]").forEach((button) => {
    button.addEventListener("click", () => {
      const filter = document.getElementById("category-filter");
      filter.value = button.dataset.categoryJump;
      renderCatalog();
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    });
  });

  document.getElementById("cart-items").addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-cart-action]");

    if (!actionButton) {
      return;
    }

    const index = Number(actionButton.dataset.index);

    if (actionButton.dataset.cartAction === "remove") {
      cart.splice(index, 1);
    } else if (actionButton.dataset.cartAction === "increase") {
      cart[index].quantity += 1;
    } else if (actionButton.dataset.cartAction === "decrease") {
      cart[index].quantity -= 1;

      if (cart[index].quantity < 1) {
        cart.splice(index, 1);
      }
    }

    saveCart();
    renderCart();
  });

  document.getElementById("open-checkout").addEventListener("click", openCheckout);
  document.getElementById("open-wishlist").addEventListener("click", () => {
    renderWishlist();
    document.getElementById("wishlist-dialog").showModal();
  });

  document.getElementById("product-dialog").addEventListener("click", (event) => {
    if (event.target === event.currentTarget) {
      event.currentTarget.close();
      return;
    }

    const addButton = event.target.closest("[data-detail-add]");

    if (!addButton || !activeProduct) {
      return;
    }

    const quantityInput = document.getElementById("detail-quantity");

    if (!quantityInput.checkValidity()) {
      quantityInput.reportValidity();
      return;
    }

    addToCart(
      activeProduct,
      document.getElementById("detail-size").value,
      document.getElementById("detail-color").value,
      Number(quantityInput.value)
    );
    event.currentTarget.close();
  });

  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  });

  document.querySelectorAll("[data-close-dialog]").forEach((button) => {
    button.addEventListener("click", () => button.closest("dialog").close());
  });

  document.getElementById("checkout-form").addEventListener("submit", (event) => {
    event.preventDefault();

    if (cart.length === 0) {
      showFormFeedback("checkout-feedback", "Add a piece to your bag before placing a demo order.");
      return;
    }

    const orderForm = new FormData(event.currentTarget);
    const customerName = orderForm.get("customer-name").trim();
    const paymentMethod = orderForm.get("payment-method");
    const orderTotal = document.getElementById("cart-total").textContent;

    document.getElementById("confirmation-copy").textContent =
      `Thanks, ${customerName}. Your demo order total is ${orderTotal}, with ${paymentMethod} selected. No order was submitted and no payment was processed.`;
    cart = [];
    saveCart();
    renderCart();
    event.currentTarget.reset();
    document.getElementById("checkout-layout").hidden = true;
    document.getElementById("order-confirmation").hidden = false;
  });

  document.getElementById("family-form").addEventListener("submit", (event) => {
    event.preventDefault();
    showFormFeedback(
      "family-feedback",
      "Your Family Studio request is ready in this demo. It has not been sent to a real styling team."
    );
    event.currentTarget.reset();
    renderFamilyMembers();
  });

  document.getElementById("wedding-request").addEventListener("submit", (event) => {
    event.preventDefault();
    showFormFeedback(
      "wedding-feedback",
      "Your Wedding Atelier brief is ready in this demo. It has not been sent to a real stylist."
    );
    event.currentTarget.reset();
  });

  document.getElementById("customization-form").addEventListener("submit", (event) => {
    event.preventDefault();
    showFormFeedback(
      "customization-feedback",
      "Your styling request is ready in this demo. It has not been sent."
    );
    event.currentTarget.reset();
  });

  document.getElementById("newsletter-form").addEventListener("submit", (event) => {
    event.preventDefault();
    showFormFeedback("newsletter-feedback", "Thank you for joining the NIRA list in this demo.");
    event.currentTarget.reset();
  });

  document.getElementById("contact-form").addEventListener("submit", (event) => {
    event.preventDefault();
    showFormFeedback("contact-feedback", "Your message is ready in this demo. It has not been sent.");
    event.currentTarget.reset();
  });

  document.querySelectorAll('a[href="#shipping-details"], a[href="#returns"]').forEach((link) => {
    link.addEventListener("click", () => {
      const details = document.querySelector(link.getAttribute("href"));
      details.open = true;
    });
  });

  const menuToggle = document.getElementById("mobile-menu-toggle");
  const mainNavigation = document.getElementById("main-nav");

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNavigation.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNavigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNavigation.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if (document.body.dataset.collectionRedirect === "true") {
  const requestedCategory = new URLSearchParams(window.location.search).get("category");
  const validCategory = ["Women", "Men", "Kids", "Infants"].includes(requestedCategory)
    ? requestedCategory
    : "Women";

  window.location.replace(`index.html?category=${encodeURIComponent(validCategory)}#shop`);
} else {
  initializeStorefront();
}
