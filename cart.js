let elementsel = document.querySelector(".elements");

const products = [
  { id: 1, name: "Haldiram's Sev Bhujiya", desc: "Snacks & Munchies", stock: 10, price: 18, qty: 0  },
  { id: 2, name: "NutriChoice Digestive", desc: "Bakery & Buiscuits", stock: 8, price: 24, qty: 0 },
  { id: 3, name: "Cadbury 5 Star Chocolate", desc: "Bakery & Buiscuits", stock: 9, price: 32, qty: 0 },
  { id: 4, name: "Onion Flavour Potato", desc: "Snacks & Munchies", stock: 10, price: 3, qty: 0 },
  { id: 5, name: "Salted instant popcorn", desc: "Instant food", stock: 5, price: 13, qty: 0 },
  { id: 6, name: "Blueberry Greek Yogurt", desc: "Dairy, Bread & Eggs", stock: 6, price: 18, qty: 0 },
  { id: 7, name: "Britannia Cheese Slices", desc: "Dairy, Bread & Eggs", stock: 7, price: 24, qty: 0 },
  { id: 8, name: "Kellog's original cereals", desc: "Instant Food", stock: 8, price: 32, qty: 0 },
  { id: 9, name: "Slurrp Millet Chocolate", desc: "Snacks & Munchies", stock: 9, price: 3, qty: 0 },
  { id: 10, name: "Amul Butter - 500g", desc: "Dairy, Bread & Eggs", stock: 10, price: 13, qty: 0 }
];

function display() {
  products.forEach(product => {
    elementsel.innerHTML += `
      <div class="col-md-2">
        <div class="card">
          <div class="card-body">
            <img src="images/${product.id}.jpg" class="mx-auto" height="140" width="140">
            <p class="card-text text-muted">${product.desc}</p>
            <a href="details.html"><p style="font-size:15px;">${product.name}</p></a>
            <div class="d-flex" style="font-size:15px;">
              <p>$${product.price}</p>
              <button type="button" class="btn btn-sm btn-success ms-auto" onclick="addtocart(${product.id})">+ Add</button>
            </div>
          </div>
        </div>
      </div>`;
  });
}
display();

// Cart
let cart = JSON.parse(localStorage.getItem("NewStore")) || [];
updateCart();

function addtocart(id) {
  console.log("Add to cart clicked for ID:", id);

  if (cart.some((item) => item.id === id)) {
    changeqty("plus", id);
  } else {
    const item = products.find((product) => product.id === id);
    cart.push({ ...item, qty: 1 });
    console.log(item.name + " added to cart ✅");
    updateCart();
  }
}


function updateCart() {
  rendercartitems();
  rendersubtotal();
  localStorage.setItem("NewStore", JSON.stringify(cart));
}

function rendercartitems() {
  const cartContainer = document.getElementById("cart-items");
  if (!cartContainer) return;

  cartContainer.innerHTML = "";

  cart.forEach(item => {
    cartContainer.innerHTML += `
      <div class="d-flex justify-content-between align-items-center border-bottom p-2" style="gap: 15px;">
        
        <!-- Image + Product Info -->
        <div class="d-flex align-items-center">
          <img src="images/${item.id}.jpg" 
               alt="${item.name}" 
               style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px; margin-right: 10px;">
          <div>
            <h6 class="mb-1">${item.name}</h6>
            <p class="text-muted small mb-0">Price: $${item.price}</p>
          </div>
        </div>

        <!-- Quantity buttons (fixed width for qty span) -->
        <div class="d-flex align-items-center flex-shrink-0">
          <button class="btn btn-sm btn-outline-secondary" onclick="changeqty('minus', ${item.id})">-</button>
          <span class="mx-2 d-inline-block text-center" style="width: 32px;">${item.qty}</span>
          <button class="btn btn-sm btn-outline-secondary" onclick="changeqty('plus', ${item.id})">+</button>
        </div>

        <!-- Subtotal + Remove (stacked vertically) -->
        <div class="d-flex flex-column align-items-end ms-2" style="min-width: 70px;">
          <p class="mb-1">$${item.price * item.qty}</p>
          <button class="btn btn-sm btn-outline-danger p-1" onclick="removeitem(${item.id})" title="Remove item">
            🗑
          </button>
        </div>
      </div>
    `;
  });
}




function changeqty(action, id) {
  cart = cart.map(item => {
    if (item.id === id) {
      if (action === "plus" && item.qty < item.stock) {
        item.qty++;
      } else if (action === "minus" && item.qty > 1) {
        item.qty--;
      }
    }
    return item;
  });
  updateCart();
}

function removeitem(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

function rendersubtotal() {
  const subtotalContainer = document.getElementById("cart-total");
  if (!subtotalContainer) return;

  let totalPrice = 0, totalItems = 0;
  cart.forEach(item => {
    totalPrice += item.price * item.qty;
    totalItems += item.qty;
  });

  subtotalContainer.innerHTML = `
    <h5>Total of all (${totalItems} items): $${totalPrice}</h5>
  `;
}
