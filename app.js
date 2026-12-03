var store = {
  info: {
    name: "Nested Store",
    tagline: "Everyday things, neatly organised",
    currency: "$",
    contact: { email: "hello@nestedstore.com", phone: "0300-1234567" }
  },
  categories: {
    electronics: {
      label: "Electronics",
      products: {
        e1: {
          name: "Wireless Earbuds", emoji: "🎧",
          price: { amount: 59, discount: 20 },
          details: { brand: "SoundPop", color: "White", specs: { battery: "24 hours", bluetooth: "5.3" } },
          stock: { available: 12, warehouse: "Karachi" },
          rating: { score: 4.5, reviews: 210 }
        },
        e2: {
          name: "Smart Watch", emoji: "⌚",
          price: { amount: 120, discount: 10 },
          details: { brand: "TickTock", color: "Black", specs: { battery: "7 days", screen: "1.4 inch" } },
          stock: { available: 5, warehouse: "Lahore" },
          rating: { score: 4.2, reviews: 98 }
        },
        e3: {
          name: "Power Bank", emoji: "🔋",
          price: { amount: 35, discount: 0 },
          details: { brand: "VoltBox", color: "Grey", specs: { capacity: "10000 mAh", ports: "2 USB" } },
          stock: { available: 0, warehouse: "Karachi" },
          rating: { score: 4.0, reviews: 64 }
        }
      }
    },
    fashion: {
      label: "Fashion",
      products: {
        f1: {
          name: "Denim Jacket", emoji: "🧥",
          price: { amount: 80, discount: 15 },
          details: { brand: "BlueLane", color: "Blue", specs: { material: "Cotton denim", fit: "Regular" } },
          stock: { available: 8, warehouse: "Islamabad" },
          rating: { score: 4.6, reviews: 143 }
        },
        f2: {
          name: "Running Shoes", emoji: "👟",
          price: { amount: 95, discount: 5 },
          details: { brand: "SwiftStep", color: "Red", specs: { sole: "Foam", weight: "280 g" } },
          stock: { available: 20, warehouse: "Karachi" },
          rating: { score: 4.4, reviews: 321 }
        },
        f3: {
          name: "Cotton T-Shirt", emoji: "👕",
          price: { amount: 18, discount: 0 },
          details: { brand: "BasicWear", color: "Green", specs: { material: "100% cotton", fit: "Slim" } },
          stock: { available: 40, warehouse: "Lahore" },
          rating: { score: 4.1, reviews: 77 }
        }
      }
    },
    accessories: {
      label: "Accessories",
      products: {
        a1: {
          name: "Sunglasses", emoji: "🕶️",
          price: { amount: 30, discount: 25 },
          details: { brand: "ShadeCo", color: "Black", specs: { lens: "Polarized", uv: "UV400" } },
          stock: { available: 15, warehouse: "Karachi" },
          rating: { score: 4.3, reviews: 52 }
        },
        a2: {
          name: "Leather Wallet", emoji: "👛",
          price: { amount: 25, discount: 0 },
          details: { brand: "FoldIt", color: "Brown", specs: { material: "Leather", slots: "6 cards" } },
          stock: { available: 9, warehouse: "Lahore" },
          rating: { score: 4.7, reviews: 188 }
        },
        a3: {
          name: "Backpack", emoji: "🎒",
          price: { amount: 45, discount: 10 },
          details: { brand: "TrailPack", color: "Navy", specs: { capacity: "25 litres", laptop: "Up to 15 inch" } },
          stock: { available: 6, warehouse: "Islamabad" },
          rating: { score: 4.5, reviews: 129 }
        }
      }
    }
  }
};

// Customer object with a nested address object.
var customer = {
  name: "Ayesha Khan",
  address: { street: "House 12, Street 5", city: "Karachi", country: "Pakistan" }
};

var cart = {
  items: {},

  addItem: function (id, product) {
    if (this.items[id]) {
      this.items[id].quantity = this.items[id].quantity + 1;
    } else {
      this.items[id] = {
        name: product.name,
        emoji: product.emoji,
        price: getFinalPrice(product),
        quantity: 1,
        stock: product.stock.available
      };
    }
  },

  removeItem: function (id) {
    delete this.items[id];
  },

  getTotal: function () {
    var total = 0;
    for (var id in this.items) {
      total = total + this.items[id].price * this.items[id].quantity;
    }
    return total;
  },

  getItemCount: function () {
    var count = 0;
    for (var id in this.items) {
      count = count + this.items[id].quantity;
    }
    return count;
  }
};

function getFinalPrice(product) {
  var amount = product.price.amount;
  var discount = product.price.discount;
  return parseFloat((amount - (amount * discount) / 100).toFixed(2));
}

function getBadge(discount) {
  if (discount >= 20) {
    return "Hot deal";
  } else if (discount > 0) {
    return "Sale";
  } else {
    return "";
  }
}

function findProduct(id) {
  for (var key in store.categories) {
    var products = store.categories[key].products;
    for (var pid in products) {
      if (pid === id) {
        return products[pid];
      }
    }
  }
}

function money(number) {
  return store.info.currency + number.toFixed(2);
}

function showStoreInfo() {
  document.getElementById("storeName").innerHTML = store.info.name;
  document.getElementById("heroTitle").innerHTML = store.info.name;
  document.getElementById("heroTagline").innerHTML = store.info.tagline;
  document.getElementById("heroContact").innerHTML =
    store.info.contact.email + " | " + store.info.contact.phone;
}

function showFilters(activeKey) {
  var html = '<button class="filter-btn ' + (activeKey === "all" ? "active" : "") +
    '" onclick="showProducts(\'all\')">All</button>';
  for (var key in store.categories) {
    var cls = key === activeKey ? "active" : "";
    html += '<button class="filter-btn ' + cls + '" onclick="showProducts(\'' + key + '\')">' +
      store.categories[key].label + "</button>";
  }
  document.getElementById("filters").innerHTML = html;
}

function showProducts(selected) {
  var html = "";
  for (var key in store.categories) {
    if (selected !== "all" && selected !== key) {
      continue;
    }
    var products = store.categories[key].products;
    for (var id in products) {
      var p = products[id];
      var badge = getBadge(p.price.discount);
      var oldPrice = "";
      var button = '<button class="btn btn-primary btn-sm flex-fill" onclick="addToCart(\'' + id + '\')">Add to cart</button>';

      if (p.price.discount > 0) {
        oldPrice = '<span class="old-price ms-2">' + money(p.price.amount) + "</span>";
      }
      if (p.stock.available === 0) {
        button = '<button class="btn btn-secondary btn-sm flex-fill" disabled>Out of stock</button>';
      }

      html += '<div class="col-12 col-sm-6 col-lg-4"><div class="product-card d-flex flex-column">' +
        '<div class="d-flex justify-content-between"><span class="muted small">' + store.categories[key].label + "</span>" +
        (badge ? '<span class="badge-sale">' + badge + "</span>" : "") + "</div>" +
        '<div class="emoji my-3">' + p.emoji + "</div>" +
        '<h6 class="mb-1">' + p.name + "</h6>" +
        '<div class="mb-3"><span class="price">' + money(getFinalPrice(p)) + "</span>" + oldPrice + "</div>" +
        '<div class="d-flex gap-2 mt-auto">' + button +
        '<button class="btn btn-outline-light btn-sm" onclick="showDetails(\'' + id + '\')">Details</button></div>' +
        "</div></div>";
    }
  }
  document.getElementById("productList").innerHTML = html;
  showFilters(selected);
}

function showDetails(id) {
  var p = findProduct(id);
  var specs = "";
  for (var name in p.details.specs) {
    specs += "<tr><td>" + name + "</td><td>" + p.details.specs[name] + "</td></tr>";
  }
  document.getElementById("detailsTitle").innerHTML = p.emoji + " " + p.name;
  document.getElementById("detailsBody").innerHTML =
    '<table class="details-table w-100">' +
    "<tr><td>Brand</td><td>" + p.details.brand + "</td></tr>" +
    "<tr><td>Color</td><td>" + p.details.color + "</td></tr>" +
    specs +
    "<tr><td>Rating</td><td>" + p.rating.score + " / 5 (" + p.rating.reviews + " reviews)</td></tr>" +
    "<tr><td>In stock</td><td>" + p.stock.available + "</td></tr>" +
    "<tr><td>Ships from</td><td>" + p.stock.warehouse + "</td></tr>" +
    "</table>";
  new bootstrap.Modal(document.getElementById("detailsModal")).show();
}

function addToCart(id) {
  var p = findProduct(id);
  var inCart = cart.items[id] ? cart.items[id].quantity : 0;
  if (inCart >= p.stock.available) {
    alert("Sorry, only " + p.stock.available + " of " + p.name + " in stock.");
    return;
  }
  cart.addItem(id, p);
  showCart();
}

function removeFromCart(id) {
  cart.removeItem(id);
  showCart();
}

function showCart() {
  var html = "";
  for (var id in cart.items) {
    var item = cart.items[id];
    html += '<div class="cart-row d-flex align-items-center gap-3">' +
      '<span class="fs-3">' + item.emoji + "</span>" +
      '<div class="flex-grow-1"><div>' + item.name + '</div><div class="muted small">' +
      money(item.price) + " x " + item.quantity + "</div></div>" +
      '<span class="price">' + money(item.price * item.quantity) + "</span>" +
      '<button class="btn btn-outline-light btn-sm" onclick="removeFromCart(\'' + id + '\')">✕</button></div>';
  }
  if (html === "") {
    html = '<p class="muted">Your cart is empty. Add something you like.</p>';
  }
  document.getElementById("cartItems").innerHTML = html;
  document.getElementById("cartTotal").innerHTML = money(cart.getTotal());
  document.getElementById("cartCount").innerHTML = cart.getItemCount();
}

function showCheckout() {
  if (cart.getItemCount() === 0) {
    alert("Your cart is empty.");
    return;
  }
  var rows = "";
  for (var id in cart.items) {
    var item = cart.items[id];
    rows += '<div class="d-flex justify-content-between"><span>' + item.name + " x " + item.quantity +
      "</span><span>" + money(item.price * item.quantity) + "</span></div>";
  }
  document.getElementById("checkoutBody").innerHTML =
    rows +
    '<hr><div class="d-flex justify-content-between fw-semibold"><span>Total</span><span class="price">' +
    money(cart.getTotal()) + "</span></div>" +
    '<hr><p class="muted mb-1">Deliver to</p><p class="mb-0">' + customer.name + "<br>" +
    customer.address.street + "<br>" + customer.address.city + ", " + customer.address.country + "</p>";

  var panel = bootstrap.Offcanvas.getInstance(document.getElementById("cartPanel"));
  if (panel) {
    panel.hide();
  }
  new bootstrap.Modal(document.getElementById("checkoutModal")).show();
}

showStoreInfo();
showProducts("all");
showCart();
